import React from 'react';
// eslint-disable-next-line no-unused-vars
import { BrowserRouter as Router, Routes, Route, BrowserRouter } from 'react-router-dom';
import ErrorBoundary from './Componentes/ErrorBoundary';
import './App.scss';
// eslint-disable-next-line no-unused-vars
import PontosRecompensas from './Componentes/PontosRecompensas';
import Home from './Paginas/Home';
import Loginpagina from './Componentes/Login';
import Parcerias from './Paginas/Parcerias';
import Perfil from './Componentes/Perfil';

function App() {
  return (
    <>
      <ErrorBoundary>
        <BrowserRouter>
          <Routes>
            <Route path='/' element={<Home />} />
            {/* <Route path='PontosRecompensas' element={<PontosRecompensas/>}/>  */}
            <Route path='/Loginpagina' element={<Loginpagina />} />
            <Route path='Parcerias' element={<Parcerias />} />
            <Route path='/perfil' element={<Perfil />} />
            {/* <Route path='/lugares' element={<Lugares />} /> */}
          </Routes>
        </BrowserRouter>
      </ErrorBoundary>
    </>
  );
}

export default App;