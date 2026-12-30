import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect, vi } from 'vitest';
import { PackagesPage } from '../pages/PackagesPage';

describe('PackagesPage filtering', () => {
  it('filters packages by URL month query parameter', () => {
    render(
      <MemoryRouter initialEntries={['/packages?month=Jan']}>
        <PackagesPage onOpenInquiry={vi.fn()} />
      </MemoryRouter>
    );

    expect(screen.getByText(/available in Jan/i)).toBeInTheDocument();
    expect(screen.getByText(/Maldives Private Lagoon Retreat/i)).toBeInTheDocument();
    expect(screen.queryByText(/Royal France & Swiss Splendor/i)).not.toBeInTheDocument();
  });

  it('filters packages by theme button and allows resetting filters', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={['/packages']}>
        <PackagesPage onOpenInquiry={vi.fn()} />
      </MemoryRouter>
    );

    await user.click(screen.getByRole('button', { name: /honeymoon tours/i }));
    expect(screen.getByText(/Amalfi Coastline & Tuscan Wine Trail/i)).toBeInTheDocument();
    expect(screen.queryByText(/Tokyo Neon to Kyoto Zen/i)).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /reset filters/i }));
    expect(screen.getByText(/Tokyo Neon to Kyoto Zen/i)).toBeInTheDocument();
  });
});
