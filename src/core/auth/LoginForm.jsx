import { useState } from 'react';
import { useAuth } from './useAuth';
import '../../../src/App.css';
import port from '../../assets/port.jpg'

export function LoginForm() {
  const { login } = useAuth();
  const [form, setForm] = useState({ 
    email: 'admin@siga.edu', 
    password: 'admin123' 
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const result = await login(form.email, form.password);
    
    if (!result.success) {
      setError(result.error);
    }
    
    setLoading(false);
  };

  return (
    <div className=" min-vh-70 d-flex align-items-center justify-content-center">
      <div className="container_log ">
        <div className="row justify-content-center my-5 g-0">
          <div className="col-lg-7 order-2 order-lg-1">
            <div className="card shadow border-0 bg-medio rounded-0">
              <div className="card-header text-white text-center py-4 bg-medio">
                <h2 className="mb-0"> SIGA Platform</h2>
                <p className="mb-0 opacity-75">Sistema Integral de Gestión Académica</p>
              </div>
              
              <div className="card-body p-3 bg-medio">
                <form onSubmit={handleSubmit}>
                  <div className="mb-4 text-start text-light">
                    <label htmlFor="email" className="form-label ">
                      Correo Electrónico
                    </label>
                    <input
                      type="email"
                      className="form-control form-control-lg bg-suave rounded-1 border-0"
                      id="email"
                      placeholder="usuario@institucion.edu"
                      value={form.email}
                      onChange={(e) => setForm({...form, email: e.target.value})}
                      required
                      disabled={loading}
                    />
                  </div>

                  <div className="mb-4 text-start text-light">
                    <label htmlFor="password" className="form-label">
                      Contraseña
                    </label>
                    <input
                      type="password"
                      className="form-control form-control-lg bg-suave rounded-1 border-0"
                      id="password"
                      placeholder="••••••••"
                      value={form.password}
                      onChange={(e) => setForm({...form, password: e.target.value})}
                      required
                      disabled={loading}
                    />
                  </div>

                  {error && (
                    <div className="alert alert-danger d-flex align-items-center" role="alert">
                      <i className="bi bi-exclamation-triangle-fill me-2"></i>
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    className=" btn-lg w-90 py-2 bg-bot text-dark rounded-1 border-0"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                        Iniciando Sesión...
                      </>
                    ) : (
                      'Iniciar Sesión'
                    )}
                  </button>
                </form>

                <div className="mt-4 text-center "> 
                  <small className="text-light">
                    Demo: admin@siga.edu / admin123
                  </small>
                </div>
              </div>
            </div>
          </div>

           <div className="col-lg-5 shadow order-1 order-lg-2">
                    <img className='img_pot' src={port} alt="" />
                      
            </div>

        </div>
      </div>
    </div>
  );
}