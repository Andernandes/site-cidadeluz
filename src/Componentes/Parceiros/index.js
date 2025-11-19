import React, { useState } from 'react';
import { Card, Button, Form, Row, Col } from 'react-bootstrap'; // Importa Form, Row, Col
import './Parceiros.scss';

function Parceiros() {
  // Dados de parceiros (simulados)
  // eslint-disable-next-line no-unused-vars
  const [parceiros, setParceiros] = useState([
    {
      id: 1,
      nome: 'OZ AGRO ',
      categoria: 'Fazenda Sustentável',
      endereco: 'R. Nova Olinda, 58 - Sítio dos Marcos, Igarassu - PE, 53615-050',
      contato: '(81) 99177-2560',
      descricao: 'Frigorífico especializado em porco e cordeiro, cortes nobres e charcutaria..',
      imagem: 'https://i.imgur.com/qT3f8Vz.jpeg' 
    },
    {
      id: 2,
      nome: 'Ateliê Arte Viva',
      categoria: 'Artesanato',
      endereco: 'Largo do Convento, 45 - Sítio Histórico, Igarassu-PE',
      contato: '(81) 98765-4321',
      descricao: 'Peças únicas de artesanato local, com técnicas passadas por gerações.',
      imagem: 'https://i.imgur.com/TdIg86K.jpeg' 
    },
    {
      id: 3,
      nome: 'Bar e Petiscaria O Mirante',
      categoria: 'Bares e Vida Noturna',
      endereco: 'Av. Beira Mar, 789 - Coroa do Avião, Igarassu-PE',
      contato: '(81) 99123-4567',
      descricao: 'Vista deslumbrante e os melhores petiscos para curtir o fim de tarde.',
      imagem: 'https://i.imgur.com/BoB7ruH.png' 
    },
    {
      id: 4,
      nome: 'Loja de Souvenirs Igarassu Essência',
      categoria: 'Comércio Local',
      endereco: 'Praça da Matriz, 10 - Centro, Igarassu-PE',
      contato: '(81) 99345-6789',
      descricao: 'Lembranças autênticas de Igarassu para levar um pedacinho da cidade com você.',
      imagem: 'https://i.imgur.com/PmlFCte.png' 
    },
  ]);

  const [sugestao, setSugestao] = useState({
    nome: '',
    categoria: '',
    endereco: '',
    contato: '',
    observacoes: '',
  });

  const handleChangeSugestao = (e) => {
    const { name, value } = e.target;
    setSugestao((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmitSugestao = (e) => {
    e.preventDefault();
    if (sugestao.nome && sugestao.categoria && sugestao.endereco) {

      console.log('Sugestão enviada:', sugestao);
      alert('Sua sugestão foi enviada! Agradecemos sua contribuição para Igarassu Turística.');
      setSugestao({ nome: '', categoria: '', endereco: '', contato: '', observacoes: '' }); 
    } else {
      alert('Por favor, preencha o nome, categoria e endereço da sugestão.');
    }
  };

  return (
    <section className="parceiros-section py-5" id="parceiros">
      <div className="container">
        <h2 className="text-center mb-4">Conheça Nossos Parceiros Locais</h2>
        <p className="text-center mb-5 lead">
          Explore o melhor de Igarassu através dos nossos parceiros! Aqui você encontra empresas, lojas, artesãos e estabelecimentos
          que oferecem experiências autênticas e descontos exclusivos para você.
        </p>

        <h3 className="mb-4">Estabelecimentos Destacados</h3>
        <Row xs={1} md={2} lg={3} className="g-4 mb-5">
          {parceiros.map((parceiro) => (
            <Col key={parceiro.id}>
              <Card className="parceiro-card h-100 shadow-sm">
                {parceiro.imagem && <Card.Img variant="top" src={parceiro.imagem} alt={parceiro.nome} />}
                <Card.Body className="d-flex flex-column">
                  <Card.Title>{parceiro.nome}</Card.Title>
                  <Card.Subtitle className="mb-2 text-muted">{parceiro.categoria}</Card.Subtitle>
                  <Card.Text>{parceiro.descricao}</Card.Text>
                  <ul className="list-unstyled mt-auto"> 
                    <li><strong>Endereço:</strong> {parceiro.endereco}</li>
                    <li><strong>Contato:</strong> {parceiro.contato}</li>
                  </ul>
                  <Button variant="outline-primary mt-3">Ver Mais</Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        <hr className="my-5" />

        <h3 className="text-center mb-4">Sugira Novos Parceiros!</h3>
        <p className="text-center mb-4">
          Conhece algum local incrível em Igarassu que deveria estar aqui? Nos ajude a enriquecer nossa lista!
          Sua sugestão é muito importante para nós.
        </p>

        <Form onSubmit={handleSubmitSugestao} className="sugestao-form mx-auto p-4 border rounded shadow-sm">
          <Row className="mb-3">
            <Form.Group as={Col} controlId="formNomeSugestao">
              <Form.Label>Nome do Local/Empresa <span className="text-danger">*</span></Form.Label>
              <Form.Control
                type="text"
                name="nome"
                value={sugestao.nome}
                onChange={handleChangeSugestao}
                placeholder="Ex: Pousada Recanto da Praia"
                required
              />
            </Form.Group>

            <Form.Group as={Col} controlId="formCategoriaSugestao">
              <Form.Label>Categoria <span className="text-danger">*</span></Form.Label>
              <Form.Control
                as="select"
                name="categoria"
                value={sugestao.categoria}
                onChange={handleChangeSugestao}
                required
              >
                <option value="">Selecione a Categoria</option>
                <option value="Restaurante">Restaurante</option>
                <option value="Bar">Bar</option>
                <option value="Artesanato">Artesanato</option>
                <option value="Comércio Local">Comércio Local</option>
                <option value="Hospedagem">Hospedagem</option>
                <option value="Ponto Turístico">Ponto Turístico</option>
                <option value="Serviços Turísticos">Serviços Turísticos (Agências, Guias)</option>
                <option value="Outro">Outro</option>
              </Form.Control>
            </Form.Group>
          </Row>

          <Form.Group className="mb-3" controlId="formEnderecoSugestao">
            <Form.Label>Endereço Completo <span className="text-danger">*</span></Form.Label>
            <Form.Control
              type="text"
              name="endereco"
              value={sugestao.endereco}
              onChange={handleChangeSugestao}
              placeholder="Rua, número, bairro, cidade, estado"
              required
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="formContatoSugestao">
            <Form.Label>Telefone / E-mail de Contato (Opcional)</Form.Label>
            <Form.Control
              type="text"
              name="contato"
              value={sugestao.contato}
              onChange={handleChangeSugestao}
              placeholder="(XX) XXXX-XXXX ou email@exemplo.com"
            />
          </Form.Group>

          <Form.Group className="mb-4" controlId="formObservacoesSugestao">
            <Form.Label>Observações Adicionais (Opcional)</Form.Label>
            <Form.Control
              as="textarea"
              name="observacoes"
              rows={3}
              value={sugestao.observacoes}
              onChange={handleChangeSugestao}
              placeholder="Descreva por que este local é especial..."
            />
          </Form.Group>

          <Button variant="success" type="submit" className="w-100">
            Enviar Sugestão
          </Button>
        </Form>
      </div>
    </section>
  );
}

export default Parceiros;