import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { loginUser, registerUser } from '../pages/services/userService';

const UserAuth = ({ onSuccess, onClose, initialIsLogin = true }) => {
  const [isLogin, setIsLogin] = useState(initialIsLogin);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: ''
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (formData.password.length < 8) {
      setError('La contraseña debe tener un mínimo de 8 caracteres');
      return;
    }

    try {
      if (isLogin) {
        if (!formData.username || !formData.password) {
          setError('Todos los campos son obligatorios');
          return;
        }
        const user = await loginUser(formData.username, formData.password);
        onSuccess(user);
      } else {
        if (!formData.username || !formData.email || !formData.password) {
          setError('Todos los campos son obligatorios');
          return;
        }
        if (!formData.email.includes('@') || !formData.email.includes('.')) {
          setError('El correo debe contener un "@" y un "."');
          return;
        }
        const user = await registerUser(formData);
        onSuccess(user);
      }
    } catch (err) {
      setError(err.message || 'Ocurrió un error. Intenta de nuevo.');
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content glass-panel" style={{ maxWidth: '400px' }}>
        <h2 style={{ marginBottom: '1.5rem', textAlign: 'center' }}>
          {isLogin ? 'Iniciar Sesión' : 'Registrarse'}
        </h2>
        {error && <p style={{ color: '#ff4c4c', textAlign: 'center', marginBottom: '1rem' }}>{error}</p>}
        
        <form onSubmit={handleSubmit}>
          <div>
            <label>Nombre de Usuario</label>
            <input name="username" value={formData.username} onChange={handleChange} required />
          </div>
          {!isLogin && (
            <div>
              <label>Correo Electrónico</label>
              <input name="email" type="email" value={formData.email} onChange={handleChange} />
            </div>
          )}
          <div>
            <label>Contraseña</label>
            <input name="password" type="password" value={formData.password} onChange={handleChange} required />
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1.5rem' }}>
            <button type="submit" className="btn btn-primary">
              {isLogin ? 'Ingresar' : 'Crear Cuenta'}
            </button>
            <button type="button" className="btn btn-outline" onClick={onClose}>
              Cancelar
            </button>
          </div>
        </form>

        <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.9rem', color: '#aaa' }}>
          {isLogin ? '¿No tienes cuenta? ' : '¿Ya tienes cuenta? '}
          <span 
            style={{ color: '#d4af37', cursor: 'pointer', fontWeight: 'bold' }} 
            onClick={() => { setIsLogin(!isLogin); setError(''); }}
          >
            {isLogin ? 'Regístrate aquí' : 'Inicia Sesión'}
          </span>
        </p>
      </div>
    </div>
  );
};

UserAuth.propTypes = {
  onSuccess: PropTypes.func.isRequired,
  onClose: PropTypes.func.isRequired,
  initialIsLogin: PropTypes.bool
};

export default UserAuth;
