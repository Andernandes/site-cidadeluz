import React from 'react';
import './Rodape.scss';

function Rodape() {
  return (
    <footer className="rodape text-white py-4" data-test="rodape">
      <div className="container text-center">
        <p className="mb-1">© {new Date().getFullYear()} Igarassu Turística. Todos os direitos reservados.</p>
        <p className="mb-0">
          Desenvolvido com 💚 pela Equipe Igarassu Digital
        </p>
      </div>
    </footer>
  );
}

export default Rodape;