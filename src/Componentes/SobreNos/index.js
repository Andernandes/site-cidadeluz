import React from 'react';
import './SobreNos.scss';

function SobreNos() {
  return (
    <section className="sobre-section py-5" id="sobre">
      <div className="container">
        <h2 className="text-center mb-4">Sobre Nós e Nosso Projeto: Igarassu em Suas Mãos</h2>
        <div className="row justify-content-center">
          <div className="col-md-10">
            <p className="texto lead">
              Nossa jornada começou com um amor profundo por Igarassu e um desejo inabalável de compartilhar a riqueza desta terra. Percebemos que, apesar de toda a sua história e beleza, faltava um espaço digital que unisse tudo de forma prática e inspiradora. Foi assim que nasceu o Igarassu Turística, um projeto feito de igarassuenses para o mundo!
            </p>
            <p className="texto">
              Somos um time apaixonado por tecnologia e pela nossa cultura local. Desde a ideia inicial, dedicamo-nos a criar uma plataforma que fosse mais do que um guia: queríamos construir uma ponte entre os visitantes e o verdadeiro coração de Igarassu. Cada linha de código, cada imagem e cada descrição foram pensadas para que você sinta a magia da cidade antes mesmo de chegar.
            </p>
            <p className="texto">
              Nosso propósito é desmistificar Igarassu, revelando seus segredos, sabores e histórias de forma acessível. Queremos que você explore a primeira igreja do Brasil em funcionamento, sinta a brisa da Coroa do Avião, experimente a culinária regional e se conecte com a arte e o povo. E para tornar sua experiência ainda mais gratificante, criamos um sistema de pontos que te recompensa por cada descoberta!
            </p>
            <p className="texto mb-0">
              Acreditamos que o turismo pode ser uma ferramenta de conexão e valorização. Nosso projeto é um convite para você vivenciar Igarassu de uma maneira única, fácil e inesquecível. Venha fazer parte dessa história com a gente!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default SobreNos;