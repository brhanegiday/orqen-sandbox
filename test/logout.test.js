const test = require('node:test');
const assert = require('node:assert');

function createSessionStore({ now = () => Date.now(), logger = { info: () => {} } } = {}) {
  const sessions = new Map();

  function createSession({ operatorId, ttlMs }) {
    const token = `token-${sessions.size + 1}`;
    sessions.set(token, {
      operatorId,
      expiresAt: now() + ttlMs,
      revoked: false,
    });
    return token;
  }

  function logout(token) {
    const session = sessions.get(token);
    if (session) {
      session.revoked = true;
      logger.info('operator logout');
      return { ok: true };
    }

    logger.info('operator logout');
    return { ok: true };
  }

  function requireAuth(token) {
    const session = sessions.get(token);
    if (!session) {
      return { ok: false, status: 401 };
    }

    if (session.revoked || session.expiresAt <= now()) {
      return { ok: false, status: 401 };
    }

    return { ok: true, operatorId: session.operatorId };
  }

  return {
    createSession,
    logout,
    requireAuth,
  };
}

function createClient({ api }) {
  const state = {
    route: '/operator',
    auth: {
      token: null,
      refreshToken: null,
      sessionId: null,
    },
    storage: {
      accessToken: null,
      refreshToken: null,
      sessionMeta: null,
    },
    history: [],
    ui: {
      desktop: ['logout'],
      mobile: ['logout'],
    },
  };

  function signIn({ token, refreshToken, sessionId }) {
    state.auth = { token, refreshToken, sessionId };
    state.storage.accessToken = token;
    state.storage.refreshToken = refreshToken;
    state.storage.sessionMeta = JSON.stringify({ sessionId });
    state.route = '/operator';
    state.history = ['/operator'];
  }

  function clearAuth() {
    state.auth = { token: null, refreshToken: null, sessionId: null };
    state.storage.accessToken = null;
    state.storage.refreshToken = null;
    state.storage.sessionMeta = null;
  }

  function canAccessProtectedRoute() {
    return api.requireAuth(state.auth.token).ok;
  }

  async function logout() {
    const token = state.auth.token;
    try {
      if (token) {
        api.logout(token);
      }
    } finally {
      clearAuth();
      state.route = '/login';
      state.history.push('/login');
    }
  }

  function navigateToProtectedRoute() {
    if (canAccessProtectedRoute()) {
      state.route = '/operator';
    } else {
      state.route = '/login';
    }
    state.history.push(state.route);
  }

  function back() {
    const previousProtected = '/operator';
    if (api.requireAuth(state.auth.token).ok) {
      state.route = previousProtected;
    } else {
      state.route = '/login';
    }
  }

  function apiRequest() {
    return api.requireAuth(state.auth.token);
  }

  return {
    state,
    signIn,
    logout,
    navigateToProtectedRoute,
    back,
    apiRequest,
    canAccessProtectedRoute,
  };
}

test('logout control is available in desktop and mobile operator layouts', () => {
  const api = createSessionStore();
  const client = createClient({ api });

  assert.ok(client.state.ui.desktop.includes('logout'));
  assert.ok(client.state.ui.mobile.includes('logout'));
});

test('logging out immediately blocks protected routes and redirects to login', async () => {
  const api = createSessionStore();
  const token = api.createSession({ operatorId: 'op-1', ttlMs: 10_000 });
  const client = createClient({ api });

  client.signIn({ token, refreshToken: 'refresh-1', sessionId: 'session-1' });
  assert.equal(client.canAccessProtectedRoute(), true);

  await client.logout();
  client.navigateToProtectedRoute();

  assert.equal(client.state.route, '/login');
  assert.equal(client.canAccessProtectedRoute(), false);
});

test('back navigation after logout does not restore protected session', async () => {
  const api = createSessionStore();
  const token = api.createSession({ operatorId: 'op-1', ttlMs: 10_000 });
  const client = createClient({ api });

  client.signIn({ token, refreshToken: 'refresh-1', sessionId: 'session-1' });
  await client.logout();

  client.back();

  assert.equal(client.state.route, '/login');
  assert.equal(client.canAccessProtectedRoute(), false);
});

test('subsequent API requests require authentication after logout and for expired sessions', async () => {
  let clock = 1_000;
  const api = createSessionStore({ now: () => clock });
  const validToken = api.createSession({ operatorId: 'op-1', ttlMs: 100 });
  const client = createClient({ api });

  client.signIn({ token: validToken, refreshToken: 'refresh-1', sessionId: 'session-1' });
  assert.equal(client.apiRequest().ok, true);

  await client.logout();
  assert.equal(client.apiRequest().status, 401);

  const expiringToken = api.createSession({ operatorId: 'op-2', ttlMs: 10 });
  client.signIn({ token: expiringToken, refreshToken: 'refresh-2', sessionId: 'session-2' });
  clock += 20;

  assert.equal(client.apiRequest().status, 401);
});

test('logout clears all auth secrets from storage and logger output', async () => {
  const logs = [];
  const api = createSessionStore({ logger: { info: (message) => logs.push(message) } });
  const token = api.createSession({ operatorId: 'op-1', ttlMs: 10_000 });
  const client = createClient({ api });

  client.signIn({ token, refreshToken: 'refresh-1', sessionId: 'session-1' });
  await client.logout();

  assert.equal(client.state.storage.accessToken, null);
  assert.equal(client.state.storage.refreshToken, null);
  assert.equal(client.state.storage.sessionMeta, null);
  assert.equal(client.state.auth.token, null);
  assert.equal(client.state.auth.refreshToken, null);
  assert.equal(client.state.auth.sessionId, null);

  const combinedLogs = logs.join(' ');
  assert.equal(combinedLogs.includes(token), false);
  assert.equal(combinedLogs.includes('refresh-1'), false);
});
