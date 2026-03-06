import React from 'react';
import PropTypes from 'prop-types';

const FragranceCard = ({ 
  fragrance, 
  onEdit, 
  onDelete, 
  isAdmin, 
  onView, 
  isDragging = false,
  onDragStart,
  onDragOver,
  onDragEnd,
  onDrop,
  draggable = false
}) => {
  return (
    <div
      className="fragrance-card glass-panel"
      onClick={() => !isDragging && onView && onView(fragrance)}
      onDragStart={onDragStart}
      onDragOver={onDragOver}
      onDragEnd={onDragEnd}
      onDrop={onDrop}
      draggable={draggable}
      style={{ 
        cursor: isDragging ? 'grabbing' : (onView ? 'pointer' : 'default'),
        userSelect: 'none',
        position: 'relative',
        opacity: isDragging ? 0.5 : 1,
        transform: isDragging ? 'scale(1.05)' : 'scale(1)',
        transition: 'all 0.2s ease'
      }}
    >
      {isAdmin && !isDragging && (
        <div style={{
          position: 'absolute',
          top: '8px',
          right: '8px',
          background: 'rgba(212, 175, 55, 0.8)',
          borderRadius: '50%',
          width: '20px',
          height: '20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '12px',
          color: '#1a1a2e',
          zIndex: 10,
          cursor: 'grab'
        }}
        title="Arrastrar para reordenar (solo administradores)"
        >
          ⋮⋮
        </div>
      )}
      <img src={fragrance.imagen || 'https://via.placeholder.com/300x400?text=No+Image'} alt={fragrance.nombre} />
      <div className="card-info">
        <h3>{fragrance.nombre}</h3>
        <p style={{ color: '#aaa', fontSize: '0.9rem', marginBottom: '0.5rem' }}>{fragrance.marca}</p>
        <p style={{ fontSize: '0.8rem', fontStyle: 'italic', marginBottom: '1rem' }}>{fragrance.notas_salida ? (Array.isArray(fragrance.notas_salida) ? fragrance.notas_salida.join(', ') : fragrance.notas_salida) : ''}</p>
        {fragrance.notas && (
          <p style={{ fontSize: '0.8rem', color: '#ccc', marginBottom: '1rem' }}>
            {fragrance.notas}
          </p>
        )}
        {fragrance.temporada && Array.isArray(fragrance.temporada) && fragrance.temporada.length > 0 && (
          <div style={{ marginBottom: '0.5rem' }}>
            <p style={{ color: '#d4af37', fontSize: '0.7rem', margin: '0 0 0.2rem 0', fontWeight: 'bold' }}>Temporadas:</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
              {fragrance.temporada.map((temp, idx) => (
                <span key={idx} style={{ background: 'rgba(212, 175, 55, 0.1)', border: '1px solid rgba(212, 175, 55, 0.3)', borderRadius: '10px', padding: '0.1rem 0.4rem', fontSize: '0.65rem', color: '#d4af37' }}>
                  {temp}
                </span>
              ))}
            </div>
          </div>
        )}
        {fragrance.ocasion && Array.isArray(fragrance.ocasion) && fragrance.ocasion.length > 0 && (
          <div style={{ marginBottom: '0.5rem' }}>
            <p style={{ color: '#c084fc', fontSize: '0.7rem', margin: '0 0 0.2rem 0', fontWeight: 'bold' }}>Ocasiones:</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
              {fragrance.ocasion.map((occ, idx) => (
                <span key={idx} style={{ background: 'rgba(192, 132, 252, 0.1)', border: '1px solid rgba(192, 132, 252, 0.3)', borderRadius: '10px', padding: '0.1rem 0.4rem', fontSize: '0.65rem', color: '#c084fc' }}>
                  {occ}
                </span>
              ))}
            </div>
          </div>
        )}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span className="price">${fragrance.precio || 'N/A'}</span>
          {isAdmin && (
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button
                className="btn btn-outline"
                style={{ padding: '0.4rem 0.8rem' }}
                onClick={(e) => { e.stopPropagation(); e.preventDefault(); onEdit && onEdit(fragrance); }}
              >
                Editar
              </button>
              <button
                className="btn btn-danger"
                style={{ padding: '0.4rem 0.8rem' }}
                onClick={(e) => { e.stopPropagation(); e.preventDefault(); onDelete && onDelete(fragrance.id); }}
              >
                Eliminar
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

FragranceCard.propTypes = {
  fragrance: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    nombre: PropTypes.string.isRequired,
    marca: PropTypes.string.isRequired,
    notas: PropTypes.string,
    precio: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    imagen: PropTypes.string,
    temporada: PropTypes.arrayOf(PropTypes.string),
    ocasion: PropTypes.arrayOf(PropTypes.string),
    notas_salida: PropTypes.oneOfType([PropTypes.string, PropTypes.array])
  }).isRequired,
  onEdit: PropTypes.func,
  onDelete: PropTypes.func,
  onView: PropTypes.func,
  isAdmin: PropTypes.bool,
  isDragging: PropTypes.bool,
  onDragStart: PropTypes.func,
  onDragOver: PropTypes.func,
  onDragEnd: PropTypes.func,
  onDrop: PropTypes.func,
  draggable: PropTypes.bool
};

export default FragranceCard;

