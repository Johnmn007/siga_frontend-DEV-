import { useAuth } from '../core/auth/useAuth';

export function DashboardLayout({ children }) {
  const { user, logout, permissions } = useAuth();

  return (
    <div className="min-vh-100 bg-light">
      {/* Header */}
      <nav className="navbar navbar-dark bg-primary shadow-sm">
        <div className="container-fluid">
          <span className="navbar-brand mb-0 h1">
            🎓 SIGA Platform
          </span>
          
          <div className="d-flex align-items-center">
            <span className="text-white me-3">
              {user?.email}
            </span>
            <button 
              className="btn btn-outline-light btn-sm"
              onClick={logout}
            >
              Cerrar Sesión
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="container-fluid py-4">
        <div className="row">
          {/* Sidebar */}
          <div className="col-md-3 mb-4">
            <div className="card shadow-sm">
              <div className="card-header bg-white">
                <h6 className="mb-0">Sistema Académico</h6>
              </div>
              <div className="card-body">
                <div className="mb-3">
                  <small className="text-muted">USUARIO</small>
                  <p className="mb-1 fw-bold">{user?.full_name}</p>
                  <p className="mb-0 text-muted small">{user?.email}</p>
                </div>
                
                <hr />
                
                <div>
                  <small className="text-muted">PERMISOS ACTIVOS</small>
                  <div className="mt-2">
                    {permissions.map(permission => (
                      <span 
                        key={permission}
                        className="badge bg-info text-dark me-1 mb-1"
                        style={{ fontSize: '0.7rem' }}
                      >
                        {permission}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Page Content */}
          <div className="col-md-9">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}