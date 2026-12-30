import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter } from 'react-router-dom';
import { describe, it, expect, vi } from 'vitest';
import { PackageCard } from '../components/packages/PackageCard';
import { TOUR_PACKAGES } from '../data/mockData';
import { formatCurrency } from '../lib/format';

describe('PackageCard component', () => {
  const samplePkg = TOUR_PACKAGES[0];

  it('renders package title, duration chip, and pricing', () => {
    render(
      <BrowserRouter>
        <PackageCard pkg={samplePkg} />
      </BrowserRouter>
    );

    expect(screen.getByText(samplePkg.title)).toBeInTheDocument();
    expect(screen.getByText(`${samplePkg.durationDays}D / ${samplePkg.durationNights}N`)).toBeInTheDocument();
    expect(screen.getByText(formatCurrency(samplePkg.price))).toBeInTheDocument();
  });

  it('triggers onQuickInquire callback when quick inquire button is clicked', async () => {
    const user = userEvent.setup();
    const handleInquire = vi.fn();

    render(
      <BrowserRouter>
        <PackageCard pkg={samplePkg} onQuickInquire={handleInquire} />
      </BrowserRouter>
    );

    const inquireBtn = screen.getByRole('button', { name: /inquire/i });
    await user.click(inquireBtn);

    expect(handleInquire).toHaveBeenCalledWith(samplePkg);
  });
});

