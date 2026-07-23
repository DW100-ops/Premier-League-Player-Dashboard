import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Player Dashboard heading', () => {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: jest.fn().mockImplementation(query => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: jest.fn(),
      removeListener: jest.fn(),
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
      dispatchEvent: jest.fn(),
    })),
  });
  render(<App />);
  expect(screen.getByText(/Player Dashboard/i)).toBeInTheDocument();
});
