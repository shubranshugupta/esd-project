export default function Navbar({ user, onLogout }) {
  return (
    <header className="navbar">
      <div className="brand">
        <span className="brand-mark" aria-hidden="true">AE</span>
        <div>
          <div className="brand-title">Academic ERP</div>
          <div className="brand-sub">Course TimeTable</div>
        </div>
      </div>

      {user && (
        <div className="navbar-user">
          <div className="user-info">
            <span className="user-name">{user.name}</span>
            <span className="user-email">{user.email}</span>
          </div>
          <span className={`role-badge role-${user.role.toLowerCase()}`}>
            {user.role === 'ADMIN' ? 'Admin' : 'Student'}
          </span>
          <button type="button" className="btn btn-ghost" onClick={onLogout}>
            Log out
          </button>
        </div>
      )}
    </header>
  );
}
