import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

test('shows the first tip', () => {
  render(<App />);
  expect(screen.getByText(/pack light/i)).toBeInTheDocument();
});

test('stops at the last tip when Next tip is clicked repeatedly', () => {
  render(<App />);
  const button = screen.getByRole('button', { name: /next tip/i });
  fireEvent.click(button);
  fireEvent.click(button);
  fireEvent.click(button);
  expect(screen.getByText(/walk first/i)).toBeInTheDocument();
  expect(button).toBeDisabled();
});
