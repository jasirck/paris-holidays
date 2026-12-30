import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import { StickyMobileBar } from '../components/ui/StickyMobileBar';

describe('StickyMobileBar component', () => {
  it('displays formatted starting price and invokes onAction', async () => {
    const user = userEvent.setup();
    const onAction = vi.fn();

    render(<StickyMobileBar price={210000} ctaText="Inquire now" onAction={onAction} />);

    expect(screen.getByText('₹2,10,000')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /inquire now/i }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
