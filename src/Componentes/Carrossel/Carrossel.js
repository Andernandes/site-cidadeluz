import React, { useEffect, useState } from "react";
import './Carrossel.scss';

function Carrossel({ initialImagens = null }) {
  const [imagens, setImagens] = useState([]);

  // Fallback enquanto as imagens não são carregadas (evita crashes em render inicial)
  const placeholder = [
    {
      src: require('./placeholder-carrossel.js').default,
      alt: 'Carregando',
      titulo: 'Carregando',
      descricao: 'Aguarde enquanto carregamos as imagens.'
    }
  ];
  const displayImagens = imagens && imagens.length ? imagens : placeholder;

  useEffect(() => {
    // Imagens para o carrossel
    if (initialImagens !== null) {
      setImagens(initialImagens);
      return;
    }
    setImagens([
      {
        src: "https://i.imgur.com/lNArQHg.jpeg",
        alt: "Igreja dos Santos Cosme e Damião",
        titulo: "Igreja dos Santos Cosme e Damião",
        descricao: "Patrimônio histórico do Brasil.",
      },
      {
        src: "https://i.imgur.com/UwabiZm.jpeg",
        alt: "Gastronomia local",
        titulo: "Gastronomia",
        descricao: "Sabores autênticos de Pernambuco.",
      },
      {
        src: "https://i.imgur.com/BPAyYP1.jpeg",
        alt: "Noite em Igarassu",
        titulo: "Vida Noturna",
        descricao: "Experiências únicas na cidade histórica.",
      },
      {
        src: "https://i.imgur.com/lNArQHg.jpeg",
        alt: "Centro histórico",
        titulo: "Arquitetura Colonial",
        descricao: "Construções que contam a história do Brasil.",
      },
      {
        src: "https://i.imgur.com/UwabiZm.jpeg",
        alt: "Artesanato local",
        titulo: "Artesanato",
        descricao: "A criatividade e tradição dos artistas locais.",
      },
    ]);
  }, [initialImagens]);

  return (
    <div className="container my-5">
      {/* Carrossel tradicional */}
      <div
        id="carrosselPrincipal"
        className="carousel slide carousel-fade"
        data-bs-ride="carousel"
        data-bs-interval="4000"
      >
        <div className="carousel-indicators">
          {displayImagens.slice(0, 3).map((_, index) => (
            <button
              key={index}
              type="button"
              data-bs-target="#carrosselPrincipal"
              data-bs-slide-to={index}
              className={index === 0 ? "active" : ""}
              aria-label={`Slide ${index + 1}`}
            />
          ))}
        </div>

        <div className="carousel-inner">
          {displayImagens.slice(0, 3).map((img, index) => (
            <div key={index} className={`carousel-item ${index === 0 ? "active" : ""}`}>
              <img
                src={img.src}
                alt={img.alt}
                className="d-block w-100"
              />
              <div className="carousel-caption d-none d-md-block">
                <h5>{img.titulo}</h5>
                <p>{img.descricao}</p>
              </div>
            </div>
          ))}
        </div>

        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#carrosselPrincipal"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon" aria-hidden="true" />
          <span className="visually-hidden">Anterior</span>
        </button>
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#carrosselPrincipal"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon" aria-hidden="true" />
          <span className="visually-hidden">Próximo</span>
        </button>
      </div>
      
      {/* Carrossel de múltiplos cards */}
      <h2 className="text-center mt-5 mb-4" style={{ color: "#0d47a1" }} aria-label="Descubra Igarassu">Descubra Igarassu</h2>
      <div 
        id="carrosselCards" 
        className="carousel slide carousel-multi-cards" 
        data-bs-ride="carousel"
      >
        <div className="carousel-inner">
          <div className="carousel-item active">
            <div className="card-container">
              {displayImagens.slice(0, 3).map((img, index) => (
                <div key={index} className="card" style={{ width: '18rem' }}>
                  <img src={img.src} className="card-img-top" alt={img.alt} />
                  <div className="card-body">
                    <h5 className="card-title">{img.titulo}</h5>
                    <p className="card-text">{img.descricao}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="carousel-item">
            <div className="card-container">
              {displayImagens.slice(-2).map((img, index) => (
                <div key={index} className="card" style={{ width: '18rem' }}>
                  <img src={img.src} className="card-img-top" alt={img.alt} />
                  <div className="card-body">
                    <h5 className="card-title">{img.titulo}</h5>
                    <p className="card-text">{img.descricao}</p>
                  </div>
                </div>
              ))}
              {displayImagens[0] ? (
                <div className="card" style={{ width: '18rem' }}>
                  <img src={displayImagens[0].src} className="card-img-top" alt="Experiências" />
                  <div className="card-body">
                    <h5 className="card-title">Experiências</h5>
                    <p className="card-text">Momentos inesquecíveis em Igarassu.</p>
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </div>
        
        <div className="carousel-indicators">
          <button type="button" data-bs-target="#carrosselCards" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
          <button type="button" data-bs-target="#carrosselCards" data-bs-slide-to="1" aria-label="Slide 2"></button>
        </div>
        
        <button className="carousel-control-prev" type="button" data-bs-target="#carrosselCards" data-bs-slide="prev">
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Anterior</span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#carrosselCards" data-bs-slide="next">
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Próximo</span>
        </button>
      </div>
    </div>
  );
}

export default Carrossel;
