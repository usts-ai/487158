import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('affiche la marque Dove Snake', () => {
  render(<App />);
  const brands = screen.getAllByText(/Dove Snake/i);
  expect(brands.length).toBeGreaterThan(0);
});
