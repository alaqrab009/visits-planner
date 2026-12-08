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
  const INIT_CODE = '123456';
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
  const INIT_CODE = '123456';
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
    async removeManager(emp) { await FS.deleteDoc(FS.doc(db, 'managers', emp)); }, async lookupName(n) { const s = await FS.getDoc(FS.doc(db, 'directory', nkey(n))); return s.exists() ? s.data().emp : null; }, async syncDirectory(l) { for (const x of l) { if (x && x.emp && x.name) { try { await FS.setDoc(FS.doc(db, 'directory', nkey(x.name)), { emp: x.emp }); } catch (e) {} } } }, async updateEmployee(old, nw, name) { const od = await FS.getDoc(FS.doc(db, 'emp', old)); if (!od.exists()) throw { code: 'الموظف غير موجود' }; const nk = nkey(name); const dk = await FS.getDoc(FS.doc(db, 'directory', nk)); if (dk.exists() && dk.data().emp !== old) throw { code: 'الاسم مستخدم لشخص آخر' }; if (nw === old) { await FS.setDoc(FS.doc(db, 'emp', old), { name }, { merge: true }); try { const pk = nkey(od.data().name); if (pk !== nk) { const pd = await FS.getDoc(FS.doc(db, 'directory', pk)); if (pd.exists() && pd.data().emp === old) await FS.deleteDoc(pd.ref); } } catch (e) {} await FS.setDoc(FS.doc(db, 'directory', nk), { emp: old }); return 'renamed'; } const nd = await FS.getDoc(FS.doc(db, 'emp', nw)); const nm = await FS.getDoc(FS.doc(db, 'managers', nw)); if (nd.exists() || nm.exists()) throw { code: 'الرقم مستخدم لشخص آخر' }; const sec = A.initializeApp(cfg, 'sec' + Date.now()); try { const a = AU.getAuth(sec); try { await AU.createUserWithEmailAndPassword(a, mail(nw), await derive(nw, INIT_CODE)); } catch (e) { if (e.code !== 'auth/email-already-in-use') throw e; } await AU.signOut(a); } finally { try { await A.deleteApp(sec); } catch (e) {} } await FS.setDoc(FS.doc(db, 'emp', nw), { name, emp: nw, mustChange: true }); const st = await FS.getDoc(FS.doc(db, 'emp', old, 'data', 'state')); if (st.exists()) await FS.setDoc(FS.doc(db, 'emp', nw, 'data', 'state'), st.data()); const ph = await FS.getDocs(FS.collection(db, 'emp', old, 'photos')); for (const d of ph.docs) await FS.setDoc(FS.doc(db, 'emp', nw, 'photos', d.id), d.data()); await this.deleteEmployee(old); await FS.setDoc(FS.doc(db, 'directory', nk), { emp: nw }); return 'moved'; }, async deleteEmployee(emp) { try { const dn = await FS.getDoc(FS.doc(db, 'emp', emp)); if (dn.exists()) { const dd = await FS.getDoc(FS.doc(db, 'directory', nkey(dn.data().name))); if (dd.exists() && dd.data().emp === emp) await FS.deleteDoc(dd.ref); } } catch (e) {} try { const p = await FS.getDocs(FS.collection(db, 'emp', emp, 'photos')); for (const d of p.docs) await FS.deleteDoc(d.ref); } catch (e) {} try { await FS.deleteDoc(FS.doc(db, 'emp', emp, 'data', 'state')); } catch (e) {} await FS.deleteDoc(FS.doc(db, 'emp', emp)); },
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
    async listEmployees() {
      const q = await FS.getDocs(FS.collection(db, 'emp'));
      const mg = new Set((await FS.getDocs(FS.collection(db, 'managers'))).docs.map((d) => d.id));
      return q.docs.map((d) => d.data()).filter((d) => d && d.emp && !mg.has(d.emp));
    },
    /* إنشاء حساب موظف: يستخدم نسخة ثانوية حتى لا يُسجَّل خروج المشرف */
    async createEmployee(emp, name, role) {
      const isMgr = role === 'mgr', pw = await derive(emp, INIT_CODE); { const dk = await FS.getDoc(FS.doc(db, 'directory', nkey(name))); if (dk.exists() && dk.data().emp !== emp) { const er = new Error('name'); er.code = 'الاسم مستخدم لشخص آخر'; throw er; } }
      const sec = A.initializeApp(cfg, 'sec' + Date.now());
      let existed = false;
      try {
        const a = AU.getAuth(sec);
        try { await AU.createUserWithEmailAndPassword(a, mail(emp), pw); }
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
