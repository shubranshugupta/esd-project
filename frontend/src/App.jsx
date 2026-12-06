import { useEffect, useState } from 'react';
import { fetchMe, logout as apiLogout } from './api/timetableApi';
import { toApiError } from './api/client';
import { Loading } from './components/StatusMessage';
import LoginPage from './pages/LoginPage';
import TimetablePage from './pages/TimetablePage';

export default function App() {
  const [user, setUser] = useState(undefined);
  const [authError, setAuthError] = useState(null);
  const [loggedOut, setLoggedOut] = useState(false);

  useEffect(() => {
    fetchMe()
      .then((me) => {
        setUser(me);
        setAuthError(null);
      })
      .catch((err) => {
        const apiErr = toApiError(err);
        setUser(null);
        setAuthError(apiErr.status === 401 ? null : apiErr);
      });
  }, []);

  const handleLogout = async () => {
    try {
      await apiLogout();
    } finally {
      window.history.replaceState(null, '', '/');
      setLoggedOut(true);
      setUser(null);
    }
  };

  if (user === undefined) return <Loading text="Checking your session…" />;
  if (user === null) return <LoginPage loggedOut={loggedOut} serverError={authError} />;
  return <TimetablePage user={user} onLogout={handleLogout} />;
}
