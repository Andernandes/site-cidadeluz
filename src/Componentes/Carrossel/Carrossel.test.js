import React from 'react';
import { render, screen } from '@testing-library/react';
import Carrossel from './Carrossel';

test('mostra placeholder quando imagens está vazio', () => {
  render(<Carrossel initialImagens={[]} />);
  const imgs = screen.getAllByAltText(/Carregando/i);
  expect(imgs.length).toBeGreaterThan(0);
});
