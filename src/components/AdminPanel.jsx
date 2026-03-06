import React, { useState, useEffect, useCallback } from 'react';
import PropTypes from 'prop-types';
import Swal from 'sweetalert2';
import { getUsers, deleteUser, updateUser } from '../pages/services/userService';

/**
 * Panel de administración con dos pestañas:
 * 1. Editar credenciales del admin.
 * 2. Gestionar usuarios registrados (ver y eliminar).
 */
const AdminPanel = ({ currentUser, onClose, onAdminUpdated }) => {
  const [activeTab, setActiveTab] = useState('credentials');

  // ── Pestaña 1: Credenciales admin ──────────────────────────────────────────
  const [credentials, setCredentials] = useState({
    username: currentUser.username || '',
    password: ''
  });
  const [credError, setCredError] = useState('');
  const [credSuccess, setCredSuccess] = useState('');
  const [savingCred, setSavingCred] = useState(false);

  const handleCredChange = (e) => {
    const { name, value } = e.target;
    setCredentials((prev) => ({ ...prev, [name]: value }));
    setCredError('');
    setCredSuccess('');
  };

  const handleSaveCredentials = async (e) => {
    e.preventDefault();
    setCredError('');
    setCredSuccess('');

    if (!credentials.username.trim()) {
      setCredError('El nombre de usuario no puede estar vacío.');
      return;
    }
    if (credentials.password && credentials.password.length < 8) {
      setCredError('La contraseña debe tener mínimo 8 caracteres.');
      return;
    }

    const confirm = await Swal.fire({
      title: '¿Guardar cambios?',
      text: 'Se actualizarán las credenciales del administrador.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d4af37',
      cancelButtonColor: '#555',
      confirmButtonText: 'Sí, guardar',
      cancelButtonText: 'Cancelar',
      background: '#1a1a2e',
      color: '#fff'
    });

    if (!confirm.isConfirmed) return;

    try {
      setSavingCred(true);
      const updatedData = {
        ...currentUser,
        username: credentials.username.trim(),
        ...(credentials.password ? { password: credentials.password } : {})
      };
      const updated = await updateUser(currentUser.id, updatedData);
      setCredSuccess('Credenciales actualizadas correctamente.');
      setCredentials({ username: updated.username, password: '' });
      onAdminUpdated(updated);
    } catch {
      setCredError('Error al actualizar credenciales.');
    } finally {
      setSavingCred(false);
    }
  };

  // ── Pestaña 2: Gestión de usuarios ─────────────────────────────────────────
  const [users, setUsers] = useState([]);
  const [loadingUsers, setLoadingUsers] = useState(false);

  const loadUsers = useCallback(async () => {
    try {
      setLoadingUsers(true);
      const all = await getUsers();
      // Excluir al admin de la tabla de usuarios gestionables
      setUsers(all.filter((u) => u.role !== 'admin'));
    } catch {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'No se pudieron cargar los usuarios.',
        background: '#1a1a2e',
        color: '#fff'
      });
    } finally {
      setLoadingUsers(false);
    }
  }, []);

  useEffect(() => {
    if (activeTab === 'users') {
      loadUsers();
    }
  }, [activeTab, loadUsers]);

  const handleDeleteUser = useCallback(async (user) => {
    const confirm = await Swal.fire({
      title: `¿Eliminar a "${user.username}"?`,
      text: 'Esta acción no se puede deshacer.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#e74c3c',
      cancelButtonColor: '#555',
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar',
      background: '#1a1a2e',
      color: '#fff'
    });

    if (!confirm.isConfirmed) return;

    try {
      await deleteUser(user.id);
      setUsers((prev) => prev.filter((u) => u.id !== user.id));
      Swal.fire({
        icon: 'success',
        title: 'Usuario eliminado',
        timer: 1500,
        showConfirmButton: false,
        background: '#1a1a2e',
        color: '#fff'
      });
    } catch {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'No se pudo eliminar el usuario.',
        background: '#1a1a2e',
        color: '#fff'
      });
    }
  }, []);

  // ── Estilos compartidos ─────────────────────────────────────────────────────
  const tabStyle = (tab) => ({
    flex: 1,
    padding: '0.75rem',
    background: activeTab === tab ? 'rgba(212,175,55,0.15)' : 'transparent',
    border: 'none',
    borderBottom: activeTab === tab ? '2px solid #d4af37' : '2px solid transparent',
    color: activeTab === tab ? '#d4af37' : '#aaa',
    cursor: 'pointer',
    fontWeight: activeTab === tab ? 'bold' : 'normal',
    fontSize: '0.9rem',
    transition: 'all 0.2s'
  });

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content glass-panel"
        style={{ maxWidth: '600px', width: '92%' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* ── Header ── */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2 style={{ margin: 0, fontSize: '1.5rem' }}>⚙️ Panel de Administración</h2>
          <button
            onClick={onClose}
            aria-label="Cerrar panel"
            style={{
              background: 'transparent',
              border: '1px solid rgba(255,255,255,0.2)',
              color: '#aaa',
              cursor: 'pointer',
              fontSize: '1rem',
              borderRadius: '50%',
              width: '32px',
              height: '32px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            ✕
          </button>
        </div>

        {/* ── Pestañas ── */}
        <div style={{ display: 'flex', borderBottom: '1px solid rgba(255,255,255,0.1)', marginBottom: '1.5rem' }}>
          <button style={tabStyle('credentials')} onClick={() => setActiveTab('credentials')}>
            🔐 Mis Credenciales
          </button>
          <button style={tabStyle('users')} onClick={() => setActiveTab('users')}>
            👥 Usuarios Registrados
          </button>
        </div>

        {/* ── Pestaña 1: Credenciales ── */}
        {activeTab === 'credentials' && (
          <form onSubmit={handleSaveCredentials}>
            <p style={{ color: '#aaa', fontSize: '0.85rem', marginBottom: '1.2rem' }}>
              Actualiza el usuario o la contraseña de la cuenta administrador. Deja la contraseña en blanco si no deseas cambiarla.
            </p>
            {credError && <p style={{ color: '#ff4c4c', marginBottom: '0.8rem', fontSize: '0.9rem' }}>{credError}</p>}
            {credSuccess && <p style={{ color: '#4caf50', marginBottom: '0.8rem', fontSize: '0.9rem' }}>{credSuccess}</p>}

            <div style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', marginBottom: '0.4rem', color: '#d4af37', fontSize: '0.85rem' }}>
                Nombre de Usuario
              </label>
              <input
                name="username"
                value={credentials.username}
                onChange={handleCredChange}
                placeholder="Nuevo nombre de usuario"
                required
                style={{ width: '100%', boxSizing: 'border-box' }}
              />
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', marginBottom: '0.4rem', color: '#d4af37', fontSize: '0.85rem' }}>
                Nueva Contraseña <span style={{ color: '#888', fontWeight: 'normal' }}>(opcional)</span>
              </label>
              <input
                name="password"
                type="password"
                value={credentials.password}
                onChange={handleCredChange}
                placeholder="Mínimo 8 caracteres"
                style={{ width: '100%', boxSizing: 'border-box' }}
              />
            </div>

            <div style={{ display: 'flex', gap: '1rem' }}>
              <button
                type="submit"
                className="btn btn-primary"
                style={{ flex: 1 }}
                disabled={savingCred}
              >
                {savingCred ? 'Guardando...' : 'Guardar Cambios'}
              </button>
              <button type="button" className="btn btn-outline" style={{ flex: 1 }} onClick={onClose}>
                Cancelar
              </button>
            </div>
          </form>
        )}

        {/* ── Pestaña 2: Usuarios ── */}
        {activeTab === 'users' && (
          <div>
            {loadingUsers ? (
              <p style={{ textAlign: 'center', color: '#d4af37' }}>Cargando usuarios...</p>
            ) : users.length === 0 ? (
              <p style={{ textAlign: 'center', color: '#aaa', padding: '2rem 0' }}>
                No hay usuarios registrados aún.
              </p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', maxHeight: '340px', overflowY: 'auto' }}>
                {users.map((user) => (
                  <div
                    key={user.id}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '0.75rem 1rem',
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.08)',
                      borderRadius: '10px'
                    }}
                  >
                    <div>
                      <p style={{ margin: 0, fontWeight: 'bold', color: '#fff' }}>
                        {user.username}
                      </p>
                      {user.email && (
                        <p style={{ margin: '0.2rem 0 0', fontSize: '0.8rem', color: '#aaa' }}>
                          {user.email}
                        </p>
                      )}
                      <span style={{
                        fontSize: '0.7rem',
                        padding: '0.15rem 0.5rem',
                        background: 'rgba(212,175,55,0.15)',
                        border: '1px solid rgba(212,175,55,0.3)',
                        borderRadius: '20px',
                        color: '#d4af37',
                        marginTop: '0.3rem',
                        display: 'inline-block'
                      }}>
                        {user.role}
                      </span>
                    </div>
                    <button
                      className="btn btn-danger"
                      style={{ padding: '0.4rem 0.8rem', flexShrink: 0 }}
                      onClick={() => handleDeleteUser(user)}
                      aria-label={`Eliminar usuario ${user.username}`}
                    >
                      Eliminar
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

AdminPanel.propTypes = {
  currentUser: PropTypes.shape({
    id: PropTypes.string.isRequired,
    username: PropTypes.string.isRequired,
    role: PropTypes.string.isRequired
  }).isRequired,
  onClose: PropTypes.func.isRequired,
  onAdminUpdated: PropTypes.func.isRequired
};

export default AdminPanel;
