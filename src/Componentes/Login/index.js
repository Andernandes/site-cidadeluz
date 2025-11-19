import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.scss';

function Login() {
  const navigate = useNavigate();

  // Estado para o formulário de login/cadastro
  const [form, setForm] = useState({
    nomeCompleto: '',
    email: '',
    senha: '',
    sexo: '',
    nomeSocial: '', 
  });

  
  const [isRegistering, setIsRegistering] = useState(false);

  
  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem('currentUserIgarassu'));
    if (savedUser) {
      
      setForm(prev => ({ ...prev, email: savedUser.email }));
      
    }
  }, [navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleRegister = (e) => {
    e.preventDefault();
    if (form.nomeCompleto && form.email && form.senha) {
      
      const newUser = {
        nomeCompleto: form.nomeCompleto,
        email: form.email,
        senha: form.senha, 
        sexo: form.sexo,
        nomeSocial: form.nomeSocial || form.nomeCompleto, 
      };
      localStorage.setItem('currentUserIgarassu', JSON.stringify(newUser));
      alert('Cadastro realizado com sucesso! Agora você pode fazer login.');
      setIsRegistering(false);
      setForm({ ...form, senha: '' }); 
    } else {
      alert('Por favor, preencha todos os campos obrigatórios para o cadastro (Nome, Email, Senha).');
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const savedUser = JSON.parse(localStorage.getItem('currentUserIgarassu'));

    if (savedUser && savedUser.email === form.email && savedUser.senha === form.senha) {
      alert('Login realizado com sucesso! Bem-vindo(a) a Igarassu!');
      navigate('/perfil'); 
    } else {
      alert('Email ou senha inválidos. Verifique suas credenciais ou cadastre-se.');
    }
  };

  return (
    <section className="login-section py-5">
      <div className="container">
        <h2 className="text-center mb-4">{isRegistering ? 'Crie Sua Conta' : 'Faça Login'}</h2>
        <form onSubmit={isRegistering ? handleRegister : handleLogin} className="formulario mx-auto">
          {isRegistering && (
            <>
              <div className="mb-3">
                <label htmlFor="nomeCompleto" className="form-label">Nome Completo <span className="text-danger">*</span></label>
                <input
                  type="text"
                  className="form-control"
                  id="nomeCompleto"
                  name="nomeCompleto"
                  value={form.nomeCompleto}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="mb-3">
                <label htmlFor="sexo" className="form-label">Sexo</label>
                <select
                  className="form-select"
                  id="sexo"
                  name="sexo"
                  value={form.sexo}
                  onChange={handleChange}
                >
                  <option value="">Prefiro não informar</option>
                  <option value="Feminino">Feminino</option>
                  <option value="Masculino">Masculino</option>
                  <option value="Outro">Outro</option>
                </select>
              </div>
              <div className="mb-3">
                <label htmlFor="nomeSocial" className="form-label">Nome Social (opcional)</label>
                <input
                  type="text"
                  className="form-control"
                  id="nomeSocial"
                  name="nomeSocial"
                  value={form.nomeSocial}
                  onChange={handleChange}
                  placeholder="Como você prefere ser chamado(a)?"
                />
              </div>
            </>
          )}

          <div className="mb-3">
            <label htmlFor="email" className="form-label">E-mail <span className="text-danger">*</span></label>
            <input
              type="email"
              className="form-control"
              id="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-4">
            <label htmlFor="senha" className="form-label">Senha <span className="text-danger">*</span></label>
            <input
              type="password"
              className="form-control"
              id="senha"
              name="senha"
              value={form.senha}
              onChange={handleChange}
              required
            />
          </div>
          <button type="submit" className="btn btn-primary w-100">
            {isRegistering ? 'Cadastrar' : 'Entrar'}
          </button>
        </form>

        <div className="text-center mt-3">
          <p>
            {isRegistering ? 'Já tem uma conta?' : 'Ainda não tem uma conta?'}
            <button
              className="btn btn-link p-0 ms-2"
              onClick={() => setIsRegistering(!isRegistering)}
            >
              {isRegistering ? 'Fazer Login' : 'Cadastre-se Aqui'}
            </button>
          </p>
        </div>
      </div>
    </section>
  );
}

export default Login;