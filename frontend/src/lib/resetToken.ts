// Runs before analytics starts. A password reset link carries a secret in its address, and analytics
// reports the full address, so the secret is moved out of the address bar first.
const key = 'reset-token';

if (typeof window !== 'undefined' && window.location.pathname.replace(/\/+$/, '') === '/reset-password') {
  const token = new URLSearchParams(window.location.search).get('token');
  if (token) {
    sessionStorage.setItem(key, token);
    window.history.replaceState(window.history.state, '', '/reset-password');
  }
}

export const readResetToken = () => sessionStorage.getItem(key) ?? '';
export const clearResetToken = () => sessionStorage.removeItem(key);
