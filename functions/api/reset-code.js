/* إعادة تعيين رمز موظف. تعمل على خادم Cloudflare فقط.
   تحتاج متغيراً سرياً اسمه FIREBASE_SERVICE_ACCOUNT (محتوى ملف مفتاح الخدمة كاملاً). */
const API_KEY_HOST = 'https://identitytoolkit.googleapis.com/v1';
// مفتاح المشروع العام (نفسه في firebase-config.js). مثبّت هنا حتى لا تُقبل جلسة من مشروع آخر
const WEB_API_KEY = 'AIzaSyDpFegDxDi0bVzGX9HlJtux4kQloll2I4I';

const reply = (status, error) => new Response(JSON.stringify(error ? { error } : { ok: true }), {
  status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' }
});
const b64url = (data) => {
  const bytes = typeof data === 'string' ? new TextEncoder().encode(data) : new Uint8Array(data);
  let s = ''; bytes.forEach((b) => { s += String.fromCharCode(b); });
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};

async function accessToken(sa) {
  const now = Math.floor(Date.now() / 1000);
  const unsigned = b64url(JSON.stringify({ alg: 'RS256', typ: 'JWT' })) + '.' + b64url(JSON.stringify({
    iss: sa.client_email, aud: 'https://oauth2.googleapis.com/token', iat: now, exp: now + 3600,
    scope: 'https://www.googleapis.com/auth/identitytoolkit https://www.googleapis.com/auth/datastore'
  }));
  const der = Uint8Array.from(atob(sa.private_key.replace(/-----[^-]+-----|\s/g, '')), (c) => c.charCodeAt(0));
  const key = await crypto.subtle.importKey('pkcs8', der, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign('RSASSA-PKCS1-v1_5', key, new TextEncoder().encode(unsigned));
  const r = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: unsigned + '.' + b64url(sig) })
  });
  const j = await r.json();
  if (!j.access_token) throw new Error('token');
  return j.access_token;
}

export async function onRequestPost({ request, env }) {
  if (!env.FIREBASE_SERVICE_ACCOUNT) return reply(503, 'not-configured');
  let body, sa;
  try { body = await request.json(); } catch (e) { return reply(400, 'bad-request'); }
  const { idToken, emp, password } = body || {};
  if (typeof idToken !== 'string' || !/^\d{3,12}$/.test(emp) || !/^vp1[0-9a-f]{64}$/.test(password)) return reply(400, 'bad-request');
  try {
    try { sa = JSON.parse(env.FIREBASE_SERVICE_ACCOUNT); } catch (e) { return reply(503, 'not-configured'); }

    // 1) من هو الطالب؟ (فايربيس يتحقق من صحة جلسة دخوله)
    const who = await fetch(API_KEY_HOST + '/accounts:lookup?key=' + WEB_API_KEY, {
      method: 'POST', headers: { 'content-type': 'application/json', referer: new URL(request.url).origin + '/' }, body: JSON.stringify({ idToken })
    }).then((r) => r.json());
    const caller = who.users && who.users[0];
    const m = caller && !caller.disabled && /^(\d{3,12})@visits\.app$/.exec(caller.email || '');
    if (!m) return reply(401, 'not-signed-in');

    const token = await accessToken(sa);
    const auth = { authorization: 'Bearer ' + token, 'content-type': 'application/json' };
    const project = API_KEY_HOST + '/projects/' + sa.project_id;
    const docs = 'https://firestore.googleapis.com/v1/projects/' + sa.project_id + '/databases/(default)/documents/';
    const exists = async (path) => {
      const r = await fetch(docs + path, { headers: auth });
      if (r.status === 404) return false;
      if (!r.ok) throw new Error('firestore');
      return true;
    };

    // 2) هل جلسته من هذا المشروع، وهل هو مدير؟
    const lookup = (q) => fetch(project + '/accounts:lookup', { method: 'POST', headers: auth, body: JSON.stringify(q) }).then((r) => r.json());
    const mine = await lookup({ localId: [caller.localId] });
    if (!(mine.users && mine.users[0] && mine.users[0].email === caller.email)) return reply(401, 'not-signed-in');
    if (!(await exists('managers/' + m[1]))) return reply(403, 'not-manager');

    // 3) الموظف المطلوب
    const found = await lookup({ email: [emp + '@visits.app'] });
    const target = found.users && found.users[0];
    const isMgr = await exists('managers/' + emp);
    if (!target || !(isMgr || await exists('emp/' + emp))) return reply(404, 'no-account');

    // 4) الرمز الجديد، وإنهاء جلساته القديمة، وإلزامه بتغييره
    const up = await fetch(project + '/accounts:update', {
      method: 'POST', headers: auth,
      body: JSON.stringify({ localId: target.localId, password, validSince: String(Math.floor(Date.now() / 1000)) })
    });
    if (!up.ok) throw new Error('update');
    const flag = await fetch(docs + (isMgr ? 'managers/' : 'emp/') + emp + '?updateMask.fieldPaths=mustChange', {
      method: 'PATCH', headers: auth, body: JSON.stringify({ fields: { mustChange: { booleanValue: true } } })
    });
    if (!flag.ok) throw new Error('flag');
    return reply(200);
  } catch (e) {
    return reply(502, 'failed');
  }
}
