import { jwtDecode } from 'jwt-decode';
import { store } from '@/redux/store';
import { logout, setAuth } from '@/redux/slices/authSlice';

export function initializeAuth() {
  const token = localStorage.getItem('token');
  const student = JSON.parse(localStorage.getItem('student'));

  if (!token || !student) {
    store.dispatch(logout());
    return;
  }

  try {
    const { exp } = jwtDecode(token);
    if (Date.now() >= exp * 1000) {
      // token expired
      store.dispatch(logout());
      return;
    }

    // Token valid → restore to store
    store.dispatch(setAuth({ token, student }));
  } catch (err) {
    store.dispatch(logout());
  }
}
