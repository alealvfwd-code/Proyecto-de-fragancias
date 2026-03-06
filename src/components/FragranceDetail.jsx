import React from 'react';
import PropTypes from 'prop-types';

const FragranceDetail = ({ fragrance, onClose }) => {
  if (!fragrance) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content glass-panel"
        style={{ maxWidth: '600px', width: '90%' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
          <div>
            <h2 style={{ margin: 0, fontSize: '1.8rem' }}>{fragrance.nombre}</h2>
            <p style={{ margin: '0.3rem 0 0', color: '#d4af37', fontWeight: 'bold', letterSpacing: '1px' }}>
              {fragrance.marca}
            </p>
          </div>
          <button
            onClick={onClose}
            style={{
              background: 'transparent',
              border: '1px solid rgba(255,255,255,0.2)',
              color: '#aaa',
              cursor: 'pointer',
              fontSize: '1.2rem',
              borderRadius: '50%',
              width: '32px',
              height: '32px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0
            }}
          >
            ✕
          </button>
        </div>

        {/* Image + Tags */}
        <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
          <img
            src={fragrance.imagen || 'https://via.placeholder.com/200x250?text=No+Image'}
            alt={fragrance.nombre}
            style={{
              width: '160px',
              height: '200px',
              objectFit: 'cover',
              borderRadius: '12px',
              flexShrink: 0
            }}
          />
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            {fragrance.description && (
              <p style={{ color: '#ccc', fontSize: '0.95rem', lineHeight: '1.6', margin: 0 }}>
                {fragrance.description}
              </p>
            )}
            {/* Badges */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: 'auto' }}>
              {fragrance.año_lanzamiento && (
                <span style={badgeStyle('#1a1a2e')}>📅 {fragrance.año_lanzamiento}</span>
              )}
              {fragrance.familia_olfativa && (
                <span style={badgeStyle('#1a2e1a')}>🌿 {fragrance.familia_olfativa}</span>
              )}
              {fragrance.duracion && (
                <span style={badgeStyle('#2e1a1a')}>⏳ {fragrance.duracion}</span>
              )}
              {fragrance.proyeccion && (
                <span style={badgeStyle('#2e2a1a')}>💨 {fragrance.proyeccion}</span>
              )}
            </div>
          </div>
        </div>

        {/* Notas Principales */}
        {fragrance.notas && (
          <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '10px', padding: '1rem', marginBottom: '1.5rem' }}>
            <p style={{ color: '#ccc', fontSize: '0.9rem', lineHeight: '1.5', margin: 0 }}>
              {fragrance.notas}
            </p>
          </div>
        )}

        {/* Notes Pyramid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
          <NoteBlock title="Notas de Salida" notes={fragrance.notas_salida} color="#d4af37" />
          <NoteBlock title="Notas de Corazón" notes={fragrance.notas_corazon} color="#c084fc" />
          <NoteBlock title="Notas de Fondo" notes={fragrance.notas_fondo} color="#67e8f9" />
        </div>

        {/* Información de IDs */}
        <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '10px', padding: '1rem', marginBottom: '1.5rem' }}>
          <p style={{ color: '#d4af37', fontSize: '0.75rem', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px', margin: '0 0 0.8rem' }}>
            📋 INFORMACIÓN DE IDS
          </p>
          {fragrance.temporada && Array.isArray(fragrance.temporada) && fragrance.temporada.length > 0 && (
            <div style={{ marginBottom: '0.8rem' }}>
              <p style={{ color: '#aaa', fontSize: '0.75rem', textTransform: 'uppercase', margin: '0 0 0.3rem', letterSpacing: '0.5px' }}>🌍 Temporadas</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                {fragrance.temporada.map((temp, idx) => (
                  <span key={idx} style={{ ...badgeStyle('#1a3a1a'), fontSize: '0.75rem', padding: '0.2rem 0.5rem' }}>
                    {temp}
                  </span>
                ))}
              </div>
            </div>
          )}
          {fragrance.ocasion && Array.isArray(fragrance.ocasion) && fragrance.ocasion.length > 0 && (
            <div style={{ marginBottom: '0.8rem' }}>
              <p style={{ color: '#aaa', fontSize: '0.75rem', textTransform: 'uppercase', margin: '0 0 0.3rem', letterSpacing: '0.5px' }}>🎯 Ocasiones</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                {fragrance.ocasion.map((occ, idx) => (
                  <span key={idx} style={{ ...badgeStyle('#3a1a1a'), fontSize: '0.75rem', padding: '0.2rem 0.5rem' }}>
                    {occ}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Price & Close */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '1rem' }}>
          <span className="price" style={{ fontSize: '1.8rem' }}>${fragrance.precio || 'N/A'}</span>
          <button className="btn btn-outline" onClick={onClose}>Cerrar</button>
        </div>
      </div>
    </div>
  );
};

const badgeStyle = (bg) => ({
  background: bg,
  border: '1px solid rgba(255,255,255,0.1)',
  borderRadius: '20px',
  padding: '0.25rem 0.75rem',
  fontSize: '0.75rem',
  color: '#ddd',
  whiteSpace: 'nowrap'
});

const NoteBlock = ({ title, notes, color }) => (
  <div style={{
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(255,255,255,0.08)',
    borderRadius: '10px',
    padding: '0.75rem',
    textAlign: 'center'
  }}>
    <p style={{ color, fontSize: '0.7rem', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px', margin: '0 0 0.5rem' }}>
      {title}
    </p>
    <p style={{ color: '#ccc', fontSize: '0.8rem', margin: 0, lineHeight: '1.5' }}>
      {notes ? (Array.isArray(notes) ? notes.join(', ') : notes) : '—'}
    </p>
  </div>
);

FragranceDetail.propTypes = {
  fragrance: PropTypes.object,
  onClose: PropTypes.func.isRequired
};

NoteBlock.propTypes = {
  title: PropTypes.string.isRequired,
  notes: PropTypes.string,
  color: PropTypes.string.isRequired
};

export default FragranceDetail;
