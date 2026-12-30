import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import { InquiryDrawer } from '../components/forms/InquiryDrawer';

describe('InquiryDrawer component', () => {
  it('renders modal dialog with form fields and progress bar when open', () => {
    render(<InquiryDrawer isOpen={true} onClose={vi.fn()} />);

    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByRole('progressbar', { name: /inquiry completion progress/i })).toHaveAttribute('aria-valuenow', '0');
    expect(screen.getByLabelText(/full name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email address/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/phone \/ whatsapp/i)).toBeInTheDocument();
  });

  it('validates required fields and focuses first invalid input', async () => {
    const user = userEvent.setup();
    render(<InquiryDrawer isOpen={true} onClose={vi.fn()} />);

    const submitBtn = screen.getByRole('button', { name: /submit inquiry/i });
    await user.click(submitBtn);

    expect(screen.getByText(/please enter your full name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/full name/i)).toHaveFocus();
  });

  it('updates progress and submits successfully with a confirmation reference', async () => {
    const user = userEvent.setup();
    render(<InquiryDrawer isOpen={true} onClose={vi.fn()} initialContext={{ title: 'Swiss Alps Tour' }} />);

    await user.type(screen.getByLabelText(/full name/i), 'Jean-Luc Picard');
    await user.type(screen.getByLabelText(/email address/i), 'jeanluc@starfleet.org');
    await user.type(screen.getByLabelText(/phone \/ whatsapp/i), '+15551234567');
    await user.type(screen.getByLabelText(/departure city/i), 'Paris (CDG)');
    await user.type(screen.getByLabelText(/estimated travel month/i), 'September 2027');

    expect(screen.getByRole('progressbar', { name: /inquiry completion progress/i })).toHaveAttribute('aria-valuenow', '100');

    const submitBtn = screen.getByRole('button', { name: /submit inquiry/i });
    await user.click(submitBtn);

    await waitFor(() => {
      expect(screen.getByText(/thank you, jean-luc picard/i)).toBeInTheDocument();
    }, { timeout: 3000 });
    expect(screen.getAllByText(/#PH-\d{6}/).length).toBeGreaterThanOrEqual(1);
  });
});
