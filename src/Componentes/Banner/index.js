import React from 'react';
import './Banner.scss';

function Banner() {
  return (
    <section className="banner d-flex align-items-center justify-content-center text-center">
      <div className="container">
        <h1 className="text-white mb-1">Igarassu: Onde a História do Brasil Floresce</h1>
        <p className="lead text-white mb-1">
          Desvende segredos ancestrais, saboreie tradições e viva experiências únicas na cidade que viu o Brasil nascer. Sua jornada começa aqui!
        </p>
        <a href="#roteiros" className="btn btn-primary btn-lg">
          Comece Sua Aventura Histórica!

        </a>
      </div>
    </section>
  );
}

export default Banner;