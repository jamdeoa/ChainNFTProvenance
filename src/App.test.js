// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders ChainNFTProvenance title', () => {
    render(<App />);
    const titleElement = screen.getByText(/ChainNFTProvenance/i);
    expect(titleElement).toBeInTheDocument();
});
