import { GOOGLE_LOGIN_URL } from '../api/client';

const ERRORS = {
  unregistered: 'This Google account is not registered in the ERP. Sign in with an Admin employee or student account.',
  login_failed: 'Google sign-in failed. Please try again.',
  session_expired: 'Your session has expired. Please sign in again.',
  server: 'Could not reach the server. Make sure the backend is running on port 8080.',
};

export default function LoginPage({ loggedOut, serverError }) {
  const urlError = new URLSearchParams(window.location.search).get('error');
  const errorKey = urlError ?? (serverError ? 'server' : null);

  return (
    <div className="login-page">
      <div className="login-card">
        <span className="brand-mark brand-mark-lg" aria-hidden="true">AE</span>
        <h1>Academic ERP</h1>
        <p className="muted">Course TimeTable: view domain timetables, faculty and enrolled students.</p>

        {errorKey && (
          <div className="status status-error" role="alert">
            {ERRORS[errorKey] ?? ERRORS.login_failed}
          </div>
        )}
        {loggedOut && !errorKey && <div className="status status-info">You have been logged out.</div>}

        <a className="btn btn-google" href={GOOGLE_LOGIN_URL}>
          <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
            <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.6 5.4 2.6 13.3l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z" />
            <path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.7 6c4.5-4.2 6.9-10.3 6.9-17.7z" />
            <path fill="#FBBC05" d="M10.5 28.6c-.5-1.4-.8-3-.8-4.6s.3-3.2.8-4.6l-7.9-6.1C1 16.6 0 20.2 0 24s1 7.4 2.6 10.7l7.9-6.1z" />
            <path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.7-6c-2.1 1.4-4.9 2.3-8.2 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.6 42.6 14.6 48 24 48z" />
          </svg>
          Sign in with Google
        </a>

        <ul className="login-roles">
          <li><span className="role-badge role-admin">Admin</span> Admin-department employee: any domain + enrolled students</li>
          <li><span className="role-badge role-user">Student</span> Timetable of your own domain</li>
        </ul>
      </div>
    </div>
  );
}
