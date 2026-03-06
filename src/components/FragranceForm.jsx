import React, { useState, useEffect, useCallback } from 'react';
import PropTypes from 'prop-types';

const FragranceForm = ({ fragrance, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    nombre: '',
    marca: '',
    notas: '',
    precio: '',
    imagen: '',
    notas_salida: [],
    temporada: [],
    ocasion: []
  });
  const [errors, setErrors] = useState({});

  // Reset form cuando fragrance cambia
  useEffect(() => {
    if (fragrance) {
      setFormData({
        nombre: fragrance.nombre || '',
        marca: fragrance.marca || '',
        notas: fragrance.notas || '',
        precio: fragrance.precio || '',
        imagen: fragrance.imagen || '',
        notas_salida: Array.isArray(fragrance.notas_salida) ? fragrance.notas_salida : [],
        temporada: Array.isArray(fragrance.temporada) ? fragrance.temporada : [],
        ocasion: Array.isArray(fragrance.ocasion) ? fragrance.ocasion : []
      });
    } else {
      setFormData({
        nombre: '',
        marca: '',
        notas: '',
        precio: '',
        imagen: '',
        notas_salida: [],
        temporada: [],
        ocasion: []
      });
    }
    setErrors({});
  }, [fragrance]);

  const validateForm = useCallback(() => {
    const newErrors = {};

    if (!formData.nombre?.trim()) {
      newErrors.nombre = 'El nombre es requerido';
    }

    if (!formData.marca?.trim()) {
      newErrors.marca = 'La marca es requerida';
    }

    if (!formData.precio || formData.precio <= 0) {
      newErrors.precio = 'El precio debe ser mayor a 0';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData]);

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;

    // Validación para no permitir números negativos en precio
    if (name === 'precio') {
      const numValue = parseFloat(value);
      if (numValue < 0) {
        setErrors(prev => ({ ...prev, precio: 'El precio no puede ser negativo' }));
        return;
      } else {
        setErrors(prev => ({ ...prev, precio: undefined }));
      }
    }

    // Manejo especial para arrays
    if (['notas_salida', 'temporada', 'ocasion'].includes(name)) {
      const arrayValue = value.split(',').map(item => item.trim()).filter(item => item);
      setFormData(prev => ({ ...prev, [name]: arrayValue }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  }, []);

  const handleSubmit = useCallback((e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    onSubmit(formData);
  }, [formData, validateForm, onSubmit]);

  const handleCancel = useCallback(() => {
    setFormData({
      nombre: '',
      marca: '',
      notas: '',
      precio: '',
      imagen: '',
      notas_salida: [],
      temporada: [],
      ocasion: []
    });
    setErrors({});
    onCancel();
  }, [onCancel]);

  return (
    <div className="modal-overlay">
      <div className="modal-content glass-panel">
        <h2 style={{ marginBottom: '1.5rem' }}>{fragrance ? 'Actualizar Fragancia' : 'Nueva Fragancia'}</h2>
        <form onSubmit={handleSubmit}>
          <div>
            <label>Nombre</label>
            <input
              name="nombre"
              value={formData.nombre}
              onChange={handleChange}
              required
              className={errors.nombre ? 'error' : ''}
            />
            {errors.nombre && <span className="error-message">{errors.nombre}</span>}
          </div>
          <div>
            <label>Marca</label>
            <input
              name="marca"
              value={formData.marca}
              onChange={handleChange}
              required
              className={errors.marca ? 'error' : ''}
            />
            {errors.marca && <span className="error-message">{errors.marca}</span>}
          </div>
          <div>
            <label>Notas</label>
            <input
              name="notas"
              value={formData.notas}
              onChange={handleChange}
              placeholder="ej. Vainilla, Ámbar, Rosa"
            />
          </div>
          <div>
            <label>Notas de Salida</label>
            <input
              name="notas_salida"
              value={Array.isArray(formData.notas_salida) ? formData.notas_salida.join(', ') : (formData.notas_salida || '')}
              onChange={handleChange}
              placeholder="ej. bergamota, limón, naranja"
            />
          </div>
          <div>
            <label>Temporada</label>
            <input
              name="temporada"
              value={Array.isArray(formData.temporada) ? formData.temporada.join(', ') : (formData.temporada || '')}
              onChange={handleChange}
              placeholder="ej. primavera, verano, otoño"
            />
          </div>
          <div>
            <label>Ocasión</label>
            <input
              name="ocasion"
              value={Array.isArray(formData.ocasion) ? formData.ocasion.join(', ') : (formData.ocasion || '')}
              onChange={handleChange}
              placeholder="ej. diario, oficina, citas"
            />
          </div>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <div style={{ flex: 1 }}>
              <label>Precio ($)</label>
              <input
                name="precio"
                type="number"
                value={formData.precio}
                onChange={handleChange}
                min="0"
                step="0.01"
                required
                className={errors.precio ? 'error' : ''}
              />
              {errors.precio && <span className="error-message">{errors.precio}</span>}
            </div>
            <div style={{ flex: 2 }}>
              <label>URL de Imagen</label>
              <input
                name="imagen"
                value={formData.imagen}
                onChange={handleChange}
                placeholder="https://..."
                type="url"
              />
            </div>
          </div>
          <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
            <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
              {fragrance ? 'Actualizar' : 'Crear'}
            </button>
            <button type="button" className="btn btn-outline" style={{ flex: 1 }} onClick={handleCancel}>
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

FragranceForm.propTypes = {
  fragrance: PropTypes.shape({
    id: PropTypes.string,
    nombre: PropTypes.string,
    marca: PropTypes.string,
    notas: PropTypes.string,
    precio: PropTypes.number,
    imagen: PropTypes.string
  }),
  onSubmit: PropTypes.func.isRequired,
  onCancel: PropTypes.func.isRequired
};

export default FragranceForm;
