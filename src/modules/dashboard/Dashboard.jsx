import { useAuth } from '../../core/auth/useAuth';
import { apiClient } from '../../core/api/client';
import { useState, useEffect } from 'react';

export function Dashboard() {
  const { user, permissions, hasPermission } = useAuth();
  const [modules, setModules] = useState([]);
  const [systemStatus, setSystemStatus] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [modulesData, statusData] = await Promise.all([
          apiClient.getModules(),
          apiClient.getSystemStatus()
        ]);

        setModules(modulesData?.modules || []);
        setSystemStatus(statusData);
      } catch (error) {
        console.error('Error loading system data:', error);
      }
    };

    loadData();
  }, []);

  const canAccessModule = (moduleName) => {
    return hasPermission(`${moduleName}:access`) ||
      hasPermission(`${moduleName}:read`) ||
      hasPermission(`${moduleName}:write`);
  };

  return (
    <div>
      {/* Welcome Section */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <div className="row align-items-center">
            <div className="col">
              <h3 className="card-title mb-1">Bienvenido, {user?.full_name} 👋</h3>
              <p className="text-muted mb-0">
                Sistema Integral de Gestión Académica - Plataforma Modular
              </p>
            </div>
            <div className="col-auto">
              <span className="badge bg-success fs-6">
                {permissions.length} permisos activos
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* System Status */}
      {systemStatus && (
        <div className="row mb-4">
          <div className="col-md-4">
            <div className="card bg-primary text-white">
              <div className="card-body">
                <h5 className="card-title">Módulos</h5>
                <h2 className="mb-0">{systemStatus.modules?.total || 0}</h2>
                <small>Registrados en el sistema</small>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card bg-success text-white">
              <div className="card-body">
                <h5 className="card-title">Salud</h5>
                <h2 className="mb-0">{systemStatus.modules?.healthy || 0}</h2>
                <small>Módulos saludables</small>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card bg-info text-white">
              <div className="card-body">
                <h5 className="card-title">Entorno</h5>
                <h2 className="mb-0">{systemStatus.environment}</h2>
                <small>Core v{systemStatus.core_version}</small>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Available Modules */}
      <div className="card shadow-sm">
        <div className="card-header">
          <h5 className="mb-0">Módulos Disponibles</h5>
        </div>
        <div className="card-body">
          {modules.length === 0 ? (
            <div className="text-center py-4">
              <p className="text-muted">No hay módulos registrados en el sistema</p>
            </div>
          ) : (
            <div className="row">
              {modules.map(module => (
                <div key={module.name} className="col-md-6 col-lg-4 mb-3">
                  <div className={`card h-100 ${canAccessModule(module.name) ? 'border-primary' : 'border-secondary'}`}>
                    <div className="card-body">
                      <h6 className="card-title">
                        {module.name}
                        <span className="badge bg-secondary ms-2">v{module.version}</span>
                      </h6>
                      <p className="card-text small text-muted">
                        Estado: <span className={`badge ${module.status === 'healthy' ? 'bg-success' : 'bg-warning'}`}>
                          {module.status}
                        </span>
                      </p>

                      {canAccessModule(module.name) ? (
                        <button className="btn btn-primary btn-sm">
                          Acceder al Módulo
                        </button>
                      ) : (
                        <small className="text-muted">Sin permisos de acceso</small>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}