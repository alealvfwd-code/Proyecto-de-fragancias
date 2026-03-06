import React, { useState, useEffect, useCallback, useMemo } from 'react';
import Swal from 'sweetalert2';
import { getFragrances, postFragrance, putFragrance, deleteFragrance } from './services/fragranceService';
import FragranceCard from '../components/FragranceCard';
import FragranceForm from '../components/FragranceForm';
import FragranceDetail from '../components/FragranceDetail';
import AdminPanel from '../components/AdminPanel';
import UserAuth from '../components/UserAuth';

const ManageFragrances = () => {
  // Estados principales
  const [fragrances, setFragrances] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Estados de UI
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isAdminPanelOpen, setIsAdminPanelOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login');

  // Estados de datos
  const [editingFragrance, setEditingFragrance] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);
  const [selectedFragrance, setSelectedFragrance] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  // Estados de drag and drop
  const [draggedItem, setDraggedItem] = useState(null);
  const [_dragOverItem, setDragOverItem] = useState(null);

  // Computed values
  const isAdmin = useMemo(() => currentUser?.role === 'admin', [currentUser]);

  // Filtrar fragancias por búsqueda
  const _filteredFragrances = useMemo(() => {
    if (!searchTerm.trim()) return fragrances;

    return fragrances.filter(fragrance =>
      fragrance.nombre?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      fragrance.marca?.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [fragrances, searchTerm]);

  const loadFragrances = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getFragrances();
      console.log(data);
      

      // Ordenar por el campo orden, si no existe usar el orden original
      const sortedData = [...data].sort((a, b) => {
        const orderA = a.orden ?? 999;
        const orderB = b.orden ?? 999;
        return orderA - orderB;
      });

      setFragrances(sortedData);
    // eslint-disable-next-line no-unused-vars
    } catch (ignoredError) {
      console.error('Error loading fragrances:', ignoredError);
      setError('Error al cargar las fragancias');
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'No se pudieron cargar las fragancias',
        background: '#1a1a2e',
        color: '#fff'
      });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadFragrances();
  }, [loadFragrances]);

  const handleAdd = useCallback(() => {
    setEditingFragrance(null);
    setIsFormOpen(true);
  }, []);

  const _handleEdit = useCallback((fragrance) => {
    setEditingFragrance(fragrance);
    setIsFormOpen(true);
  }, []);

  const _handleDelete = useCallback(async (id) => {
    const result = await Swal.fire({
      title: '¿Eliminar fragancia?',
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
    if (!result.isConfirmed) return;
    try {
      await deleteFragrance(id);
      setFragrances(prev => prev.filter(f => f.id !== id));
      Swal.fire({
        icon: 'success',
        title: 'Fragancia eliminada',
        timer: 1500,
        showConfirmButton: false,
        background: '#1a1a2e',
        color: '#fff'
      });
    // eslint-disable-next-line no-unused-vars
    } catch (ignoredError) {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'No se pudo eliminar la fragancia.',
        background: '#1a1a2e',
        color: '#fff'
      });
    }
  }, []);

  const handleSubmit = useCallback(async (formData) => {
    try {
      if (editingFragrance) {
        // Combinar los datos editados con los datos existentes para preservar todos los campos
        // Asegurarse de que los arrays se manejen correctamente
        const updatedFragrance = {
          ...editingFragrance,
          ...formData,
          // Preservar arrays si no se editaron
          notas_salida: formData.notas_salida || editingFragrance.notas_salida,
          temporada: formData.temporada || editingFragrance.temporada,
          ocasion: formData.ocasion || editingFragrance.ocasion
        };
        await putFragrance(editingFragrance.id, updatedFragrance);
      } else {
        await postFragrance(formData);
      }
      setIsFormOpen(false);
      loadFragrances();
    // eslint-disable-next-line no-unused-vars
    } catch (ignoredError) {
      alert('Error al guardar');
    }
  }, [editingFragrance, loadFragrances]);

  const handleAuthSuccess = useCallback((user) => {
    setCurrentUser(user);
    setIsAuthOpen(false);
  }, []);

  const handleLogout = useCallback(async () => {
    const result = await Swal.fire({
      title: '¿Cerrar sesión?',
      text: '¿Estás seguro de que deseas salir de tu cuenta?',
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#d4af37',
      cancelButtonColor: '#555',
      confirmButtonText: 'Sí, cerrar sesión',
      cancelButtonText: 'Cancelar',
      background: '#1a1a2e',
      color: '#fff'
    });
    if (result.isConfirmed) {
      setCurrentUser(null);
    }
  }, []);

  const handleAdminUpdated = useCallback((updatedUser) => {
    setCurrentUser(updatedUser);
    setIsAdminPanelOpen(false);
  }, []);

  const _handleView = useCallback((fragrance) => {
    setSelectedFragrance(fragrance);
  }, []);

  // Funciones para drag and drop
  const _handleDragStart = useCallback((e, fragrance) => {
    if (!isAdmin) return;
    setDraggedItem(fragrance);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/html', e.target);
    // Agregar clase visual durante el drag
    e.target.style.opacity = '0.5';
  }, [isAdmin]);

  const _handleDragOver = useCallback((e, fragrance) => {
    if (!isAdmin) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    setDragOverItem(fragrance);
  }, [isAdmin]);

  const _handleDragEnd = useCallback((e) => {
    if (!isAdmin) return;
    e.target.style.opacity = '1';
    setDraggedItem(null);
    setDragOverItem(null);
  }, [isAdmin]);

  const _handleDrop = useCallback(async (e, targetFragrance) => {
    if (!isAdmin) return;
    
    e.preventDefault();
    
    if (!draggedItem || draggedItem.id === targetFragrance.id) {
      return;
    }

    const draggedIndex = fragrances.findIndex(f => f.id === draggedItem.id);
    const targetIndex = fragrances.findIndex(f => f.id === targetFragrance.id);

    if (draggedIndex === -1 || targetIndex === -1) {
      return;
    }

    // Crear nueva lista con el orden cambiado
    const newFragrances = [...fragrances];
    const [removed] = newFragrances.splice(draggedIndex, 1);
    newFragrances.splice(targetIndex, 0, removed);

    // Actualizar el orden en cada fragancia
    const updatedFragrances = newFragrances.map((fragrance, index) => ({
      ...fragrance,
      orden: index
    }));

    setFragrances(updatedFragrances);

    // Guardar el nuevo orden en el backend
    try {
      await Promise.all(updatedFragrances.map(fragrance => 
        putFragrance(fragrance.id, fragrance)
      ));
    } catch (error) {
      console.error('Error al guardar el orden:', error);
      // Revertir cambios en caso de error
      loadFragrances();
    }

    setDraggedItem(null);
    setDragOverItem(null);
  }, [isAdmin, draggedItem, fragrances, loadFragrances]);

  // Limpiar estados de drag cuando no es admin
  useEffect(() => {
    if (!isAdmin) {
      setDraggedItem(null);
      setDragOverItem(null);
    }
  }, [isAdmin]);

  return (
    <div className="container">
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
        <div>
          <h1 className="brand-logo" style={{ fontSize: '3rem', letterSpacing: '2px' }}>LOYAL FRAGANCES</h1>
          <p style={{ color: '#d4af37', textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: '4px' }}>Colección de Lujo</p>
        </div>
        <div>
          {currentUser ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <span style={{ color: '#d4af37' }}>Hola, <strong>{currentUser.username}</strong></span>
              {isAdmin && (
                <>
                  <button className="btn btn-primary" onClick={handleAdd}>Agregar Fragancia</button>
                  <button className="btn btn-outline" onClick={() => setIsAdminPanelOpen(true)}>⚙️ Panel Admin</button>
                </>
              )}
              <button className="btn btn-outline" onClick={handleLogout}>Cerrar Sesión</button>
            </div>
          ) : (
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button className="btn btn-outline" onClick={() => { setAuthMode('login'); setIsAuthOpen(true); }}>Iniciar Sesión</button>
              <button className="btn btn-primary" onClick={() => { setAuthMode('register'); setIsAuthOpen(true); }}>Registrarse</button>
            </div>
          )}
        </div>
      </header>

      {/* Search Bar */}
      <div style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'center' }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          width: '100%',
          maxWidth: '500px',
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid rgba(212,175,55,0.2)',
          borderRadius: '20px',
          padding: '0.15rem 0.8rem',
          transition: 'all 0.3s ease'
        }}>
          <span style={{ fontSize: '0.9rem', marginRight: '0.4rem', color: '#d4af37' }}>🔍</span>
          <input
            type="text"
            placeholder="Buscar fragancia"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              background: 'transparent',
              border: 'none',
              outline: 'none',
              width: '100%',
              color: '#fff',
              fontSize: '0.85rem',
              fontFamily: 'inherit'
            }}
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              style={{
                background: 'transparent',
                border: 'none',
                color: '#aaa',
                cursor: 'pointer',
                fontSize: '0.85rem',
                marginLeft: '0.3rem'
              }}
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Admin Info */}
      {currentUser && !isAdmin && (
        <div style={{ 
          marginBottom: '1rem', 
          textAlign: 'center',
          background: 'rgba(212,175,55,0.1)',
          border: '1px solid rgba(212,175,55,0.3)',
          borderRadius: '10px',
          padding: '0.5rem 1rem',
          fontSize: '0.8rem',
          color: '#d4af37'
        }}>
          🔒 La funcionalidad de reordenamiento está disponible solo para administradores
        </div>
      )}

      {/* Fragrances Grid */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: '3rem', color: '#d4af37' }}>
          <div>Cargando fragancias...</div>
        </div>
      ) : error ? (
        <div style={{ textAlign: 'center', padding: '3rem', color: '#ff6b6b' }}>
          <div>Error: {error}</div>
          <button className="btn btn-primary" onClick={loadFragrances} style={{ marginTop: '1rem' }}>
            Reintentar
          </button>
        </div>
      ) : (
        <div className="fragrance-grid">
          {_filteredFragrances.map((fragrance) => (
            <FragranceCard
              key={fragrance.id}
              fragrance={fragrance}
              onEdit={_handleEdit}
              onDelete={_handleDelete}
              onView={_handleView}
              isAdmin={isAdmin}
              isDragging={draggedItem?.id === fragrance.id}
              onDragStart={(e) => _handleDragStart(e, fragrance)}
              onDragOver={(e) => _handleDragOver(e, fragrance)}
              onDragEnd={_handleDragEnd}
              onDrop={(e) => _handleDrop(e, fragrance)}
              draggable={isAdmin}
            />
          ))}
        </div>
      )}

      {isFormOpen && isAdmin && (
        <FragranceForm 
          fragrance={editingFragrance} 
          onSubmit={handleSubmit} 
          onCancel={() => setIsFormOpen(false)} 
        />
      )}

      {isAuthOpen && (
        <UserAuth 
          initialIsLogin={authMode === 'login'}
          onSuccess={handleAuthSuccess} 
          onClose={() => setIsAuthOpen(false)} 
        />
      )}

      {selectedFragrance && (
        <FragranceDetail
          fragrance={selectedFragrance}
          onClose={() => setSelectedFragrance(null)}
        />
      )}

      {isAdminPanelOpen && isAdmin && (
        <AdminPanel
          currentUser={currentUser}
          onClose={() => setIsAdminPanelOpen(false)}
          onAdminUpdated={handleAdminUpdated}
        />
      )}
  </div>
  );
};

export default ManageFragrances;

