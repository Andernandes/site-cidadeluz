import React from 'react';
import './PontosRecompensas.scss'; 

function PontosRecompensas() {
  return (
    <section className="pontos-recompensas-section py-5" id="pontosRecompensas">
      <div className="container text-center">
        <h2 className="mb-3">Seu Passaporte de Viagem: Acumule Pontos e Ganhe!</h2>
        <p className="mb-4lead">
          Transforme cada visita a Igarassu em pontos e desbloqueie recompensas exclusivas!
          Quanto mais você explora, mais benefícios você desfruta.
        </p>

        <div className="row">
          <div className="col-md-4 mb-4">
            <div className="card recompensa-card">
              <div className="card-body">
                <h5 className="card-title">Como Funciona?</h5>
                <p className="card-text">
                  Visite os pontos turísticos e estabelecimentos parceiros de Igarassu. Ao registrar sua visita em nosso site, você automaticamente acumula pontos.
                </p>
                <h4 className="card-price">Explore e Ganhe!</h4>
                <a href="#lugares" className="btn btn-primary mt-3">Ver Locais para Pontuar</a>
              </div>
            </div>
          </div>

          <div className="col-md-4 mb-4">
            <div className="card recompensa-card destaque">
              <div className="card-body">
                <h5 className="card-title">Níveis de Recompensa</h5>
                <p className="card-text">
                  Seus pontos te levam a diferentes níveis de viajante: de Explorador a Conhecedor, com benefícios crescentes e surpresas ao longo do caminho.
                </p>
                <h4 className="card-price">Descontos e Vantagens</h4>
                <a href="#perfil" className="btn btn-primary mt-3">Acompanhe Seu Nível</a>
              </div>
            </div>
          </div>

          <div className="col-md-4 mb-4">
            <div className="card recompensa-card">
              <div className="card-body">
                <h5 className="card-title">Seus Benefícios</h5>
                <p className="card-text">
                  Descontos em restaurantes, brindes em lojas de artesanato, vouchers para passeios guiados e acesso a eventos exclusivos em Igarassu.
                </p>
                <h4 className="card-price">Experiências Memoráveis</h4>
                <a href="#contato" className="btn btn-primary mt-3">Resgate Seus Benefícios</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PontosRecompensas;