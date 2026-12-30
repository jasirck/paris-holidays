import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import { Button } from '../components/ui/Button';

describe('Button component', () => {
  it('renders children correctly and matches accessibility role', () => {
    render(<Button variant="primaryNavy">Explore Packages</Button>);
    const btn = screen.getByRole('button', { name: /explore packages/i });
    expect(btn).toBeInTheDocument();
  });

  it('handles click events with user-event', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(<Button onClick={handleClick}>Book Now</Button>);

    const btn = screen.getByRole('button', { name: /book now/i });
    await user.click(btn);

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('displays loading spinner and disables button when isLoading is true', () => {
    render(<Button isLoading>Submit</Button>);
    const btn = screen.getByRole('button', { name: /loading/i });
    expect(btn).toBeDisabled();
  });

  it('applies accentRed semantic token class', () => {
    render(<Button variant="accentRed">Special Offer</Button>);
    const btn = screen.getByRole('button', { name: /special offer/i });
    expect(btn.className).toContain('bg-red-brand');
  });
});
