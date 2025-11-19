import React, { useState } from 'react';
import './Agenda.scss'; 

function Agenda() {
  const [agendamento, setAgendamento] = useState({
    nome: '',
    servico: '',
    local: '',   
    data: '',
    hora: '',
  });

  const [agendamentosRealizados, setAgendamentosRealizados] = useState([]);

  const handleChange = (e) => {
    setAgendamento({
      ...agendamento,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (agendamento.nome && agendamento.servico && agendamento.data && agendamento.hora && agendamento.local) {
      setAgendamentosRealizados([...agendamentosRealizados, agendamento]);
      setAgendamento({ nome: '', servico: '', local: '', data: '', hora: '' }); // Limpa o formulário
      alert('Agendamento realizado com sucesso!');
    } else {
      alert('Por favor, preencha todos os campos do agendamento.');
    }
  };

  return (
    <section className="agenda-section py-5" id="agenda">
      <div className="container">
        <h2 className="text-center mb-4">Agende sua Experiência em Igarassu</h2>

        <form className="agenda-form mx-auto" onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="nome" className="form-label">Seu Nome</label>
            <input
              type="text"
              className="form-control"
              id="nome"
              name="nome"
              value={agendamento.nome}
              onChange={handleChange}
              placeholder="Seu nome completo"
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="servico" className="form-label">Tipo de Serviço/Experiência</label>
            <select
              className="form-select"
              id="servico"
              name="servico"
              value={agendamento.servico}
              onChange={handleChange}
              required
            >
              <option value="">Selecione</option>
              <option value="Passeio Guiado Histórico">Passeio Guiado Histórico</option>
              <option value="Passeio de Barco - Coroa do Avião">Passeio de Barco - Coroa do Avião</option>
              <option value="Reserva em Restaurante">Reserva em Restaurante</option>
              <option value="Visita a Artesão Local">Visita a Artesão Local</option>
              <option value="Experiência Culinária">Experiência Culinária</option>
              <option value="Noite Cultural/Bar">Noite Cultural/Bar</option>
            </select>
          </div>

          <div className="mb-3">
            <label htmlFor="local" className="form-label">Local/Estabelecimento (Ex: Igreja Matriz, Restaurante X)</label>
            <input
              type="text"
              className="form-control"
              id="local"
              name="local"
              value={agendamento.local}
              onChange={handleChange}
              placeholder="Ex: Igreja Matriz, Restaurante Sabores do Mar"
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="data" className="form-label">Data Preferida</label>
            <input
              type="date"
              className="form-control"
              id="data"
              name="data"
              value={agendamento.data}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-4">
            <label htmlFor="hora" className="form-label">Hora Preferida</label>
            <input
              type="time"
              className="form-control"
              id="hora"
              name="hora"
              value={agendamento.hora}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary w-100">Confirmar Agendamento</button>
        </form>

        {agendamentosRealizados.length > 0 && (
          <div className="mt-5">
            <h4>Seus Agendamentos:</h4>
            <ul className="list-group">
              {agendamentosRealizados.map((item, index) => (
                <li key={index} className="list-group-item list-group-item-action">
                  <strong>{item.nome}</strong> agendou "<strong>{item.servico}</strong>" em <strong>{item.local}</strong>
                   para o dia <strong>{item.data}</strong> às <strong>{item.hora}</strong>.
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}

export default Agenda;