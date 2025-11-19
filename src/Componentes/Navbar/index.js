import React from 'react';
import './Navbar.scss';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-ocean py-3">
      <div className="container">
        <a className="navbar-brand text-white" href="#inicio">
          Igarassu o marco histórico de Pernambuco
        </a>
        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-center">
            <li className="nav-item">
              <a className="nav-link text-white" href="#pontosRecompensas">Pontos Recompensas</a> 
            </li>
            <li className="nav-item">
              <a className="nav-link text-white" href="#agenda">Agenda</a>
            </li>
            <li className="nav-item">
              <a className="nav-link text-white" href="#parceiros">Parceiros</a>
            </li>
            <li className="nav-item">
              <a className="nav-link text-white" href="#sobre">Sobre nós</a>
            </li>
            <li className="nav-item">
              <Link to="/Loginpagina" className="nav-link nav-login-link">Login</Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;