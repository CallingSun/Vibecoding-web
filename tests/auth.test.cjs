const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
function store(blocked = false) {
  const data = new Map();
  return {
    getItem(k) { if (blocked) throw Error('blocked'); return data.get(k) ?? null; },
    setItem(k, v) { if (blocked) throw Error('blocked'); data.set(k, String(v)); },
    removeItem(k) { if (blocked) throw Error('blocked'); data.delete(k); },
  };
}
function setup(blockSession = false, blockLocal = false) {
  const sessionStorage = store(blockSession), localStorage = store(blockLocal);
  const window = { location: { pathname: '/pages/login.html' }, addEventListener() {} };
  const document = { readyState: 'loading', addEventListener() {} };
  const context = vm.createContext({ window, document, sessionStorage, localStorage });
  vm.runInContext(read('assets/js/data.js'), context);
  vm.runInContext(read('assets/js/auth.js'), context);
  vm.runInContext(read('assets/js/app.js'), context);
  return { context, auth: window.RoAuth, sessionStorage, localStorage };
}
test('guest remains guest; wrong credentials do not initialize account', () => {
  const { auth, localStorage } = setup();
  assert.equal(auth.favoritesKey(), 'rophim-favorites');
  for (const [name, pass] of [['user', 'bad'], ['', ''], ['admin', '123']]) assert.equal(auth.login(name, pass).ok, false);
  assert.equal(auth.isLoggedIn(), false);
  assert.equal(localStorage.getItem('rophim-favorites-user'), null);
});
test('login seeds five valid movies and leaves guest favorites untouched', () => {
  const { auth, context, localStorage, sessionStorage } = setup();
  localStorage.setItem('rophim-favorites', '["guest-film"]');
  assert.equal(auth.login('user', '123').ok, true);
  assert.equal(auth.isLoggedIn(), true);
  assert.equal(auth.favoritesKey(), 'rophim-favorites-user');
  assert.equal(vm.runInContext('getSavedMovies().length', context), 5);
  assert.equal(vm.runInContext('getSavedMovies().every(id => MOVIES.some(m => m.id === id))', context), true);
  assert.equal(localStorage.getItem('rophim-favorites'), '["guest-film"]');
  assert.equal(sessionStorage.getItem('rophim-demo-session'), 'user');
});
test('removed movies stay removed after logout/login; guest list is restored', () => {
  const { auth, context, localStorage } = setup();
  localStorage.setItem('rophim-favorites', '["guest-film"]');
  auth.login('user', '123');
  vm.runInContext('saveMovies([])', context);
  assert.equal(auth.logout(), true);
  assert.equal(vm.runInContext('getSavedMovies()[0]', context), 'guest-film');
  auth.login('user', '123');
  assert.equal(vm.runInContext('getSavedMovies().length', context), 0);
});
test('blocked storage reports failure rather than false login success', () => {
  for (const args of [[true, false], [false, true], [true, true]]) {
    const { auth } = setup(...args);
    assert.equal(auth.login('user', '123').ok, false);
    assert.equal(auth.isLoggedIn(), false);
  }
});
test('all pages include auth once, navbar links resolve, login controls are present', () => {
  const files = ['index.html', ...fs.readdirSync(path.join(root, 'pages')).filter(f => f.endsWith('.html')).map(f => 'pages/' + f)];
  assert.equal(files.length, 10);
  for (const file of files) {
    const html = read(file);
    assert.equal((html.match(/src="[^"]*\/auth.js"/g) || []).length, 1);
    assert(html.includes('Material+Symbols+Outlined'));
    if (!file.endsWith('/login.html')) {
      assert.equal((html.match(/data-account-login/g) || []).length, 1);
      assert.equal((html.match(/data-account-logout/g) || []).length, 1);
      const href = html.match(/data-account-login href="([^"]+)"/)[1];
      assert(fs.existsSync(path.resolve(root, path.dirname(file), href)));
    }
    for (const [, src] of html.matchAll(/<script[^>]*src="([^"]+)"/g)) assert(fs.existsSync(path.resolve(root, path.dirname(file), src)));
  }
  const login = read('pages/login.html');
  for (const hook of ['name="username"', 'name="password"', 'data-register-demo', 'data-password-toggle', 'type="submit" disabled']) assert(login.includes(hook));
});