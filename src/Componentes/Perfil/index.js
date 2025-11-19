import React, { useState, useEffect } from 'react';
import { Card, Row, Col, ListGroup } from 'react-bootstrap';
import { Link } from 'react-router-dom'; // Para linkar para a página de pontos
import './Perfil.scss';

function Perfil() {
  const [userProfile, setUserProfile] = useState(null);
  const [userPoints, setUserPoints] = useState(0);

  useEffect(() => {
    
    const savedUser = JSON.parse(localStorage.getItem('currentUserIgarassu'));
    const storedPoints = parseInt(localStorage.getItem('userPoints')) || 0;

    if (savedUser) {
      setUserProfile(savedUser);
    } else {
     
      alert('Você precisa estar logado para ver seu perfil.');
      
    }
    setUserPoints(storedPoints);
  }, []);

  if (!userProfile) {
    return (
      <section className="perfil-page py-5">
        <div className="container text-center">
          <h2>Carregando seu perfil...</h2>
          <p>Se você não for redirecionado, por favor, faça <Link to="/login">login</Link>.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="perfil-page py-5">
      <div className="container">
        <h2 className="text-center mb-5">Bem-vindo(a), {userProfile.nomeSocial || userProfile.nomeCompleto}!</h2>

        <Row className="justify-content-center">
          {/* Card de Pontos */}
          <Col md={6} lg={4} className="mb-4">
            <Card className="profile-card shadow-sm h-100 text-center">
              <Card.Body>
                <Card.Title className="mb-3">Seus Pontos de Viajante</Card.Title>
                <p className="points-display mb-4">{userPoints}</p>
                <Card.Text>
                  Acumule pontos explorando os locais históricos e as belezas de Igarassu!
                  Quanto mais você visita, mais você ganha.
                </Card.Text>
                <Link to="/pontos" className="btn btn-primary mt-3">
                  Ver Meus Descontos
                </Link>
              </Card.Body>
            </Card>
          </Col>

          <Col md={6} lg={5} className="mb-4">
            <Card className="profile-card shadow-sm h-100">
              <Card.Body>
                <Card.Title className="mb-3">Detalhes do Seu Perfil</Card.Title>
                <ListGroup variant="flush">
                  <ListGroup.Item><strong>Nome Completo:</strong> {userProfile.nomeCompleto}</ListGroup.Item>
                  <ListGroup.Item><strong>Nome Social:</strong> {userProfile.nomeSocial || 'Não informado'}</ListGroup.Item>
                  <ListGroup.Item><strong>E-mail:</strong> {userProfile.email}</ListGroup.Item>
                  <ListGroup.Item><strong>Sexo:</strong> {userProfile.sexo || 'Não informado'}</ListGroup.Item>
                </ListGroup>
                <Card.Text className="mt-3 text-muted small">
                  Suas informações nos ajudam a personalizar sua experiência em Igarassu.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col md={8} lg={7} className="mb-4">
            
             <Card className="profile-card shadow-sm h-100">
               <Card.Body className="d-flex flex-column justify-content-center align-items-center">
                 <Card.Title className="mb-3">Sua Jornada em Igarassu Continua!</Card.Title>
                 <Card.Text className="text-center">
                   Continue explorando os pontos turísticos, agende novas experiências e descubra os segredos de Igarassu.
                 </Card.Text>
                 <Link to="/lugares" className="btn btn-success mt-3">
                   Começar Nova Exploração
                 </Link>
               </Card.Body>
             </Card>
          </Col>

        </Row>
      </div>
    </section>
  );
}

export default Perfil;
