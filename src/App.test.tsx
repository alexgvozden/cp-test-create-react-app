import { render, screen } from '@testing-library/react';
import App from './App';

test('shows the first tip', () => {
  render(<App />);
  expect(screen.getByText(/pack light/i)).toBeInTheDocument();
});
