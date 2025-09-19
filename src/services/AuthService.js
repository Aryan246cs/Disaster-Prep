const AUTH_KEY = 'dp_auth_v1';

let listeners = new Set();

function emitAuthChange(user) {
  const evt = new CustomEvent('authchange', { detail: { user } });
  window.dispatchEvent(evt);
  listeners.forEach((cb) => {
    try { cb(user); } catch {}
  });
}

export function getCurrentUser() {
  try {
    const raw = localStorage.getItem(AUTH_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function onAuthChange(cb) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

export function login(email, password, isAdminLogin = false) {
  if (!email || !password) throw new Error('Missing credentials');
  const domain = email.split('@')[1] || '';
  let role = 'student';
  
  if (isAdminLogin) {
    role = 'admin';
  } else if (domain.toLowerCase().includes('admin')) {
    role = 'admin';
  }
  
  const user = { 
    id: Date.now().toString(), 
    email, 
    role, 
    name: email.split('@')[0],
    isAdminLogin 
  };
  localStorage.setItem(AUTH_KEY, JSON.stringify(user));
  emitAuthChange(user);
  return user;
}

export function signup(name, email, password, additionalData = {}) {
  if (!name || !email || !password) throw new Error('Missing details');
  // In real app, call backend. Here we just create user then login.
  const user = login(email, password);
  
  // Store additional signup data
  const userData = {
    ...user,
    name: name,
    schoolName: additionalData.schoolName || '',
    city: additionalData.city || '',
    state: additionalData.state || '',
    role: additionalData.role || 'student',
    signupData: additionalData
  };
  
  localStorage.setItem(AUTH_KEY, JSON.stringify(userData));
  emitAuthChange(userData);
  return userData;
}

export function logout() {
  localStorage.removeItem(AUTH_KEY);
  emitAuthChange(null);
}


