// ===== LOGIN SYSTEM =====
const AUTH_KEY = 'pinklab_users';
const SESSION_KEY = 'pinklab_session';

// QR login uses a special prefix

// ── Helpers ──────────────────────────────────────
function getUsers() {
    try { return JSON.parse(localStorage.getItem(AUTH_KEY) || '[]'); } catch(e) { return []; }
}
function saveUsers(users) { localStorage.setItem(AUTH_KEY, JSON.stringify(users)); }

function getSession() { return localStorage.getItem(SESSION_KEY); }
function setSession(username) { localStorage.setItem(SESSION_KEY, username); }
function clearSession() { localStorage.removeItem(SESSION_KEY); }

function showMsg(id, text, type) {
    const el = document.getElementById(id);
    el.textContent = text;
    el.className = 'login-msg ' + type;
    setTimeout(() => { el.className = 'login-msg'; }, 3500);
}

function togglePw(fieldId, btn) {
    const f = document.getElementById(fieldId);
    f.type = f.type === 'password' ? 'text' : 'password';
    btn.textContent = f.type === 'password' ? '👁' : '🙈';
}

// ── Tab switching ─────────────────────────────────

function switchLoginTab(tab) {
    ['login','register'].forEach(t => {
        const panel = document.getElementById('panel-'+t);
        const btn   = document.getElementById('tab-btn-'+t);
        if(panel) panel.classList.toggle('active', t===tab);
        if(btn)   btn.className = 'login-tab ' + (t===tab ? 'active' : 'inactive');
    });
}

// ── Login ─────────────────────────────────────────
function doLogin(username, password) {
    const u = username || document.getElementById('login-user').value.trim();
    const p = password || document.getElementById('login-pass').value;
    if(!u || !p) { showMsg('login-msg','Username dan password wajib diisi!','error'); return; }

    const users = getUsers();
    const found = users.find(x => x.username === u && x.password === btoa(p));
    if(!found) { showMsg('login-msg','Username atau password salah!','error'); return; }

    setSession(u);
    enterApp(u);
}

function enterApp(username) {
    const overlay = document.getElementById('login-overlay');
    overlay.style.animation = 'none';
    overlay.classList.add('hidden');
    // Show logout + username in header
    document.getElementById('logged-user').textContent = username;
    document.getElementById('logged-user').style.display = 'inline-flex';
    document.getElementById('logout-btn').style.display = 'inline-flex';
    // Load workspace data
    loadDaftarFile();
}

function doLogout() {
    clearSession();
    document.getElementById('login-overlay').classList.remove('hidden');
    document.getElementById('logged-user').style.display = 'none';
    document.getElementById('logout-btn').style.display = 'none';
    switchLoginTab('login');
    document.getElementById('login-user').value = '';
    document.getElementById('login-pass').value = '';
}

// ── Register ──────────────────────────────────────
function doRegister() {
    const u  = document.getElementById('reg-user').value.trim();
    const p  = document.getElementById('reg-pass').value;
    const p2 = document.getElementById('reg-pass2').value;

    if(!u) { showMsg('reg-msg','Username tidak boleh kosong!','error'); return; }
    if(u.length < 3) { showMsg('reg-msg','Username minimal 3 karakter!','error'); return; }
    if(p.length < 6) { showMsg('reg-msg','Password minimal 6 karakter!','error'); return; }
    if(p !== p2) { showMsg('reg-msg','Password tidak cocok!','error'); return; }

    const users = getUsers();
    if(users.find(x => x.username === u)) { showMsg('reg-msg','Username sudah dipakai!','error'); return; }

    users.push({ username: u, password: btoa(p) });
    saveUsers(users);

    showMsg('reg-msg','Akun berhasil dibuat! Silakan login 🎉','success');
    setTimeout(() => {
        switchLoginTab('login');
        document.getElementById('login-user').value = u;
    }, 1500);
}

// ── Auto-login if session exists ──────────────────
function initAuth() {
    const session = getSession();
    if(session) {
        const users = getUsers();
        if(users.find(x => x.username === session)) {
            enterApp(session);
            return;
        }
        clearSession();
    }
    // Show login overlay
    document.getElementById('login-overlay').classList.remove('hidden');
}

// Enter key support
document.addEventListener('keydown', function(e) {
    if(e.key === 'Enter') {
        const panel = document.querySelector('.login-panel.active');
        if(!panel) return;
        if(panel.id === 'panel-login') doLogin();
        else if(panel.id === 'panel-register') doRegister();
    }
});


// ── Show user's own QR ────────────────────────────
function showMyQR() {
    const session = getSession();
    if(!session) {
        // Not logged in — show prompt to login first
        document.getElementById('my-qr-box').style.display = 'none';
        showMsg('scan-msg','Login dulu untuk melihat QR kamu!','error');
        return;
    }
    const users = getUsers();
    const user = users.find(x => x.username === session);
    if(!user || !user.qrToken) { showMsg('scan-msg','QR tidak ditemukan untuk akun ini','error'); return; }

    document.getElementById('my-qr-box').style.display = 'block';
    document.getElementById('my-qr-label').textContent = '@' + user.username;
    document.getElementById('btn-show-myqr').style.display = 'none';

    // Draw QR using qrcode-generator
    if(!window.qrcode) {
        const s = document.createElement('script');
        s.src = 'https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.min.js';
        s.onload = () => drawQR(user.qrToken);
        document.head.appendChild(s);
    } else { drawQR(user.qrToken); }
}

function drawQR(token) {
    const qr = qrcode(0, 'M');
    qr.addData(token);
    qr.make();
    const canvas = document.getElementById('my-qr-canvas');
    const ctx2 = canvas.getContext('2d');
    const size = 180;
    const cellSize = Math.floor(size / qr.getModuleCount());
    ctx2.fillStyle = '#1e1c2a';
    ctx2.fillRect(0,0,size,size);
    for(let row=0; row<qr.getModuleCount(); row++) {
        for(let col=0; col<qr.getModuleCount(); col++) {
            ctx2.fillStyle = qr.isDark(row,col) ? '#ff2d78' : '#1e1c2a';
            ctx2.fillRect(col*cellSize, row*cellSize, cellSize, cellSize);
        }
    }
    // Center logo
    ctx2.fillStyle = '#1e1c2a';
    ctx2.fillRect(size/2-14, size/2-14, 28, 28);
    ctx2.font = '20px serif';
    ctx2.textAlign = 'center';
    ctx2.textBaseline = 'middle';
    ctx2.fillText('🌸', size/2, size/2);
}


window.onload = () => {
    const session = getSession();
    if(session) {
        const users = getUsers();
        if(users.find(x => x.username === session)) {
            enterApp(session);
            return;
        }
        clearSession();
    }
    document.getElementById('login-overlay').classList.remove('hidden');
};