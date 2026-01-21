import React from 'react';

function Menu({ onStudentClick, onEgresadoClick }) {
  return (
    <div className="menu-container">
      <h1 className="menu-title">Bienvenido al Registro del Coloquio 2025</h1>
      <p className="menu-description">
        Selecciona una opción para continuar con tu registro:
      </p>
      <div className="button-group">
        <button
          className="menu-button estudiante-button"
          onClick={onStudentClick}
        >
          Registro como Estudiante
        </button>
        <button
          className="menu-button egresado-button"
          onClick={onEgresadoClick}
        >
          Registro como Egresado (as)
        </button>
      </div>
    </div>
  );
}

export default Menu;