/* وحدة الحسابات والبيانات على الإنترنت (فايربيس).
   تعمل فقط إذا كانت إعدادات firebase-config.js معبّأة، وإلا يعمل التطبيق محلياً. */
const done = (v) => window.__cloudResolve && window.__cloudResolve(v);

(async function () {
  const cfg = window.FIREBASE_CONFIG;
  const enabled = !!(cfg && cfg.apiKey && !/PASTE|YOUR/i.test(cfg.apiKey));
  if (!enabled) { done({ enabled: false }); return; }

  let A, AU, FS;
  try {
    const v = '10.14.1', base = 'https://www.gstatic.com/firebasejs/' + v + '/';
    [A, AU, FS] = await Promise.all([
      import(base + 'firebase-app.js'),
      import(base + 'firebase-auth.js'),
      import(base + 'firebase-firestore.js')
    ]);
  } catch (e) { done({ enabled: true, error: true }); return; }

  const app = A.initializeApp(cfg);
  const auth = AU.getAuth(app);
  const db = FS.getFirestore(app);
  const DOMAIN = '@visits.app';
  const mail = (emp) => emp + DOMAIN;
  const initPass = (emp) => (emp.length >= 6 ? emp : emp.padStart(6, '0'));
  const INIT_CODE = '123456'; // الرمز القديم الموحد: يبقى فقط للتعرف على الحسابات القديمة
  /* رمز مؤقت عشوائي من 8 أرقام لكل حساب جديد */
  const tempCode = () => {
    const a = new Uint32Array(1);
    let c;
    do { crypto.getRandomValues(a); c = String(a[0] % 100000000).padStart(8, '0'); } while (/^(\d)\1+$/.test(c));
    return c;
  };
  /* الرمز السري لا يُرسل ولا يُحفظ كما كتبه الشخص أبداً: يتحوّل على جهازه إلى سلسلة رموز طويلة (اشتقاق أحادي الاتجاه) */
  const enc = new TextEncoder();
  const toHex = (buf) => Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
  const derive = async (emp, code) => {
    if (!(window.crypto && crypto.subtle)) return String(code);
    const key = await crypto.subtle.importKey('raw', enc.encode(String(code)), 'PBKDF2', false, ['deriveBits']);
    const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode('visits-planner|v1|' + emp), iterations: 120000 }, key, 256);
    return 'vp1' + toHex(bits);
  };
  const isBad = (e) => !!e && (e.code === 'auth/invalid-credential' || e.code === 'auth/wrong-password' || e.code === 'auth/invalid-login-credentials');

  const blobToDataUrl = (b) => new Promise((res) => { const r = new FileReader(); r.onload = () => res(r.result); r.readAsDataURL(b); });
  const dataUrlToBlob = (u) => { const p = u.split(','), m = /data:(.*?);/.exec(p[0]), bin = atob(p[1]), a = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) a[i] = bin.charCodeAt(i); return new Blob([a], { type: m ? m[1] : 'image/jpeg' }); };

  const nkey = (n) => String(n || '').replace(/[ً-ٰٟـ]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/\s+/g, '').toLowerCase(); const Cloud = {
    enabled: true,
    initPass,
    onAuth(cb) { AU.onAuthStateChanged(auth, cb); },
    async login(emp, pass) {
      const code = String(pass), dv = await derive(emp, code);
      try { return await AU.signInWithEmailAndPassword(auth, mail(emp), dv); }
      catch (e) {
        if (!isBad(e)) throw e;
        /* حسابات قديمة رمزها مخزّن بالشكل القديم: ندخلها ثم نحوّل رمزها تلقائياً إلى الشكل المبهم */
        const cands = [code]; if (code === emp || code === INIT_CODE) cands.push(initPass(emp));
        for (const c of Array.from(new Set(cands))) {
          try {
            const cred = await AU.signInWithEmailAndPassword(auth, mail(emp), c);
            try { await AU.updatePassword(cred.user, dv); } catch (e2) {}
            return cred;
          } catch (e3) { if (!isBad(e3)) throw e3; }
        }
        throw e;
      }
    },
    logout() { return AU.signOut(auth); },
    async changeCode(emp, newPass) {
      await AU.updatePassword(auth.currentUser, await derive(emp, newPass));
      await FS.setDoc(FS.doc(db, 'emp', emp), { mustChange: false }, { merge: true });
      try { const m = await FS.getDoc(FS.doc(db, 'managers', emp)); if (m.exists()) await FS.setDoc(FS.doc(db, 'managers', emp), { mustChange: false }, { merge: true }); } catch (e) {}
    },
    async getRole(emp) {
      try {
        const m = await FS.getDoc(FS.doc(db, 'managers', emp));
        if (m.exists()) { const d = m.data(); return { mgr: true, name: d.name, mustChange: d.mustChange }; }
      } catch (e) {}
      return { mgr: false };
    },
    async setName(emp, name, isMgr) {
      await FS.setDoc(FS.doc(db, 'emp', emp), { name, emp }, { merge: true }); try { await FS.setDoc(FS.doc(db, 'directory', nkey(name)), { emp }); } catch (e) {}
      if (isMgr) await FS.setDoc(FS.doc(db, 'managers', emp), { name }, { merge: true });
    },
    async listManagers() {
      const q = await FS.getDocs(FS.collection(db, 'managers'));
      return q.docs.map((d) => Object.assign({ emp: d.id }, d.data()));
    },
    async removeManager(emp) { await FS.deleteDoc(FS.doc(db, 'managers', emp)); }, async lookupName(n) { const s = await FS.getDoc(FS.doc(db, 'directory', nkey(n))); return s.exists() ? s.data().emp : null; }, async syncDirectory(l) { for (const x of l) { if (x && x.emp && x.name) { try { await FS.setDoc(FS.doc(db, 'directory', nkey(x.name)), { emp: x.emp }); } catch (e) {} } } }, async updateEmployee(old, nw, name, onCode) { const od = await FS.getDoc(FS.doc(db, 'emp', old)); if (!od.exists()) throw { code: 'الموظف غير موجود' }; const nk = nkey(name); const dk = await FS.getDoc(FS.doc(db, 'directory', nk)); if (dk.exists() && dk.data().emp !== old) throw { code: 'الاسم مستخدم لشخص آخر' }; if (nw === old) { await FS.setDoc(FS.doc(db, 'emp', old), { name }, { merge: true }); try { const pk = nkey(od.data().name); if (pk !== nk) { const pd = await FS.getDoc(FS.doc(db, 'directory', pk)); if (pd.exists() && pd.data().emp === old) await FS.deleteDoc(pd.ref); } } catch (e) {} await FS.setDoc(FS.doc(db, 'directory', nk), { emp: old }); return 'renamed'; } const nd = await FS.getDoc(FS.doc(db, 'emp', nw)); const nm = await FS.getDoc(FS.doc(db, 'managers', nw)); if (nd.exists() || nm.exists()) throw { code: 'الرقم مستخدم لشخص آخر' }; const sec = A.initializeApp(cfg, 'sec' + Date.now()); try { const a = AU.getAuth(sec); const code = tempCode(); try { await AU.createUserWithEmailAndPassword(a, mail(nw), await derive(nw, code)); if (onCode) onCode({ emp: nw, name, code }); } catch (e) { if (e.code !== 'auth/email-already-in-use') throw e; } await AU.signOut(a); } finally { try { await A.deleteApp(sec); } catch (e) {} } await FS.setDoc(FS.doc(db, 'emp', nw), { name, emp: nw, mustChange: true }); const st = await FS.getDoc(FS.doc(db, 'emp', old, 'data', 'state')); if (st.exists()) await FS.setDoc(FS.doc(db, 'emp', nw, 'data', 'state'), st.data()); const ph = await FS.getDocs(FS.collection(db, 'emp', old, 'photos')); for (const d of ph.docs) await FS.setDoc(FS.doc(db, 'emp', nw, 'photos', d.id), d.data()); await this.deleteEmployee(old); await FS.setDoc(FS.doc(db, 'directory', nk), { emp: nw }); return 'moved'; }, async deleteEmployee(emp) { try { const dn = await FS.getDoc(FS.doc(db, 'emp', emp)); if (dn.exists()) { const dd = await FS.getDoc(FS.doc(db, 'directory', nkey(dn.data().name))); if (dd.exists() && dd.data().emp === emp) await FS.deleteDoc(dd.ref); } } catch (e) {} try { const p = await FS.getDocs(FS.collection(db, 'emp', emp, 'photos')); for (const d of p.docs) await FS.deleteDoc(d.ref); } catch (e) {} try { await FS.deleteDoc(FS.doc(db, 'emp', emp, 'data', 'state')); } catch (e) {} await FS.deleteDoc(FS.doc(db, 'emp', emp)); },
    async getProfile(emp, fallbackName) {
      const ref = FS.doc(db, 'emp', emp), snap = await FS.getDoc(ref);
      if (snap.exists()) return snap.data(); { const mg = await FS.getDoc(FS.doc(db, 'managers', emp)); if (!mg.exists()) { const er = new Error('removed'); er.removed = true; throw er; } }
      const p = { name: fallbackName || emp, emp, mustChange: false };
      await FS.setDoc(ref, p, { merge: true });
      return p;
    },
    async loadState(emp) {
      const s = await FS.getDoc(FS.doc(db, 'emp', emp, 'data', 'state'));
      if (!s.exists()) return null;
      try { return JSON.parse(s.data().json); } catch (e) { return null; }
    },
    async saveState(emp, state) {
      await FS.setDoc(FS.doc(db, 'emp', emp, 'data', 'state'), { json: JSON.stringify(state), updated: Date.now() });
    },
    async putPhoto(emp, id, blob) {
      await FS.setDoc(FS.doc(db, 'emp', emp, 'photos', id), { d: await blobToDataUrl(blob) });
    },
    async getPhoto(emp, id) {
      const s = await FS.getDoc(FS.doc(db, 'emp', emp, 'photos', id));
      return s.exists() ? dataUrlToBlob(s.data().d) : null;
    },
    async delPhoto(emp, id) { await FS.deleteDoc(FS.doc(db, 'emp', emp, 'photos', id)); },
    async libList() { const q = await FS.getDocs(FS.collection(db, 'library')); return q.docs.map((d) => Object.assign({ id: d.id }, d.data())); },
    async libAdd(meta, dataUrl) {
      const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 7), CH = 700000, n = Math.ceil(dataUrl.length / CH);
      for (let i = 0; i < n; i++) await FS.setDoc(FS.doc(db, 'library', id, 'parts', String(i).padStart(3, '0')), { n: i, d: dataUrl.slice(i * CH, (i + 1) * CH) });
      await FS.setDoc(FS.doc(db, 'library', id), Object.assign({}, meta, { parts: n }));
      return id;
    },
    async libGet(id) { const q = await FS.getDocs(FS.collection(db, 'library', id, 'parts')); const ps = q.docs.map((d) => d.data()).sort((a, b) => a.n - b.n); return dataUrlToBlob(ps.map((p) => p.d).join('')); },
    async libDel(id) { const q = await FS.getDocs(FS.collection(db, 'library', id, 'parts')); for (const d of q.docs) await FS.deleteDoc(d.ref); await FS.deleteDoc(FS.doc(db, 'library', id)); },
    async usageStats() {
      const list = await this.listEmployees();
      let stateBytes = 0, photos = 0, sBytes = 0, sN = 0;
      for (const e of list) {
        try { const s = await FS.getDoc(FS.doc(db, 'emp', e.emp, 'data', 'state')); if (s.exists()) stateBytes += new Blob([s.data().json || '']).size; } catch (x) {}
        let n = 0;
        try { const c = await FS.getCountFromServer(FS.collection(db, 'emp', e.emp, 'photos')); n = c.data().count; photos += n; } catch (x) {}
        if (n && sN < 12) { try { const q = await FS.getDocs(FS.query(FS.collection(db, 'emp', e.emp, 'photos'), FS.limit(2))); q.docs.forEach((d) => { if (sN < 12) { sBytes += String((d.data() || {}).d || '').length; sN++; } }); } catch (x) {} }
      }
      const avg = sN ? sBytes / sN : 0;
      return { emps: list.length, photos, photoBytes: Math.round(avg * photos), stateBytes, avgPhoto: avg };
    },
    async listEmployees() {
      const q = await FS.getDocs(FS.collection(db, 'emp'));
      const mg = new Set((await FS.getDocs(FS.collection(db, 'managers'))).docs.map((d) => d.id));
      // الرقم الوظيفي يؤخذ من معرّف السجل نفسه، لا من حقل يستطيع الموظف تعديله
      return q.docs.filter((d) => d.data() && d.data().emp && !mg.has(d.id)).map((d) => Object.assign({}, d.data(), { emp: d.id }));
    },
    /* رمز جديد لموظف (يتم على الخادم، والخادم لا يرى الرمز نفسه) */
    async resetCode(emp) {
      const code = tempCode();
      const res = await fetch('/api/reset-code', {
        method: 'POST', headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ idToken: await auth.currentUser.getIdToken(), emp, password: await derive(emp, code) })
      });
      let out = {}; try { out = await res.json(); } catch (e) {}
      if (!res.ok || !out.ok) { const er = new Error('reset'); er.code = out.error || 'failed'; throw er; }
      return code;
    },
    /* الحسابات التي لم يغيّر أصحابها الرمز الأولي: نعطي كل واحد رمزاً عشوائياً */
    async secureDefaults(skipEmp, onCode) {
      const targets = new Map();
      const mg = (await FS.getDocs(FS.collection(db, 'managers'))).docs;
      const mgrIds = new Set(mg.map((d) => d.id));
      (await FS.getDocs(FS.collection(db, 'emp'))).docs.forEach((d) => { const x = d.data() || {}; if (!mgrIds.has(d.id) && x.mustChange !== false) targets.set(d.id, { name: x.name, mgr: false }); });
      mg.forEach((d) => { const x = d.data() || {}; if (x.mustChange !== false) targets.set(d.id, { name: x.name, mgr: true }); });
      targets.delete(skipEmp);
      const sec = A.initializeApp(cfg, 'sec' + Date.now());
      try {
        const a = AU.getAuth(sec);
        for (const [emp, t] of targets) {
          for (const old of Array.from(new Set([await derive(emp, INIT_CODE), INIT_CODE, initPass(emp), emp]))) {
            let cred;
            try { cred = await AU.signInWithEmailAndPassword(a, mail(emp), old); }
            catch (e) { if (isBad(e) || e.code === 'auth/user-not-found') continue; throw e; }
            const code = tempCode();
            await AU.updatePassword(cred.user, await derive(emp, code));
            onCode({ emp, name: t.name || emp, code });
            await FS.setDoc(FS.doc(db, t.mgr ? 'managers' : 'emp', emp), { mustChange: true }, { merge: true });
            await AU.signOut(a);
            break;
          }
        }
      } finally { try { await A.deleteApp(sec); } catch (e) {} }
    },
    /* إنشاء حساب موظف: يستخدم نسخة ثانوية حتى لا يُسجَّل خروج المشرف */
    async createEmployee(emp, name, role, onCode) {
      const isMgr = role === 'mgr', code = tempCode(), pw = await derive(emp, code); { const dk = await FS.getDoc(FS.doc(db, 'directory', nkey(name))); if (dk.exists() && dk.data().emp !== emp) { const er = new Error('name'); er.code = 'الاسم مستخدم لشخص آخر'; throw er; } }
      const sec = A.initializeApp(cfg, 'sec' + Date.now());
      let existed = false;
      try {
        const a = AU.getAuth(sec);
        try { await AU.createUserWithEmailAndPassword(a, mail(emp), pw); if (onCode) onCode({ emp, name, code }); }
        catch (e) { if (e.code === 'auth/email-already-in-use') existed = true; else throw e; }
        await AU.signOut(a);
      } finally { try { await A.deleteApp(sec); } catch (e) {} }
      if (existed) { const cu = await FS.getDoc(FS.doc(db, 'emp', emp)); if (cu.exists()) { if (isMgr) { const mm = await FS.getDoc(FS.doc(db, 'managers', emp)); if (!mm.exists()) await FS.setDoc(FS.doc(db, 'managers', emp), { name: cu.data().name || name }, { merge: true }); } return 'exists'; } } if (isMgr) await FS.setDoc(FS.doc(db, 'managers', emp), existed ? { name } : { name, mustChange: true }, { merge: true });
      await FS.setDoc(FS.doc(db, 'emp', emp), existed ? { name, emp } : { name, emp, mustChange: true }, { merge: true });
      await FS.setDoc(FS.doc(db, 'directory', nkey(name)), { emp }); return existed ? 'exists' : 'created';
    }
  };
  done(Cloud);
})();
