import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect, vi } from 'vitest';
import { BentoCard } from '../components/destinations/BentoCard';

describe('BentoCard component', () => {
  const mockProps = {
    title: 'Paris & The French Riviera',
    subtitle: 'Timeless Romance, Haute Cuisine & Côte d’Azur Sunsets',
    price: 210000,
    duration: '8 Days / 7 Nights',
    rating: 4.9,
    imageSrc: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34',
    badgeText: 'Trending',
  };

  it('renders title, duration, badge, and formatted price', () => {
    render(<BentoCard {...mockProps} />);

    expect(screen.getByText('Paris & The French Riviera')).toBeInTheDocument();
    expect(screen.getByText('8 Days / 7 Nights')).toBeInTheDocument();
    expect(screen.getByText('Trending')).toBeInTheDocument();
    expect(screen.getByText('₹2,10,000')).toBeInTheDocument();
  });

  it('renders as a semantic link when "to" prop is provided', () => {
    render(
      <MemoryRouter>
        <BentoCard {...mockProps} to="/destinations/paris-france" />
      </MemoryRouter>
    );

    const link = screen.getByRole('link', { name: /view details for paris & the french riviera/i });
    expect(link).toHaveAttribute('href', '/destinations/paris-france');
  });

  it('triggers onClick handler when rendered as a button', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(<BentoCard {...mockProps} onClick={handleClick} />);

    const card = screen.getByRole('button', { name: /view details for paris & the french riviera/i });
    await user.click(card);

    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
