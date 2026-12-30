import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { beforeEach, describe, expect, it } from 'vitest';
import { TravelDataProvider } from '../context/TravelDataContext';
import { AdminLayout } from '../pages/admin/AdminLayout';
import { AdminOverviewPage } from '../pages/admin/AdminOverviewPage';
import { AdminInquiriesPage } from '../pages/admin/AdminInquiriesPage';
import { AdminPackagesPage } from '../pages/admin/AdminPackagesPage';

function renderAdmin(initialRoute: string) {
  return render(
    <TravelDataProvider>
      <MemoryRouter initialEntries={[initialRoute]}>
        <Routes>
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminOverviewPage />} />
            <Route path="inquiries" element={<AdminInquiriesPage />} />
            <Route path="packages" element={<AdminPackagesPage />} />
          </Route>
        </Routes>
      </MemoryRouter>
    </TravelDataProvider>
  );
}

describe('Admin Panel', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('renders overview dashboard KPIs and inquiry pipeline', () => {
    renderAdmin('/admin');

    expect(screen.getByRole('heading', { name: /dashboard overview/i })).toBeInTheDocument();
    expect(screen.getByText(/open inquiries/i)).toBeInTheDocument();
    expect(screen.getByText(/inquiry pipeline/i)).toBeInTheDocument();
    expect(screen.getByText(/portfolio by region/i)).toBeInTheDocument();
  });

  it('filters inquiries by status and updates inquiry status inside detail modal', async () => {
    const user = userEvent.setup();
    renderAdmin('/admin/inquiries');

    expect(screen.getByText('Clara Beaumont')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'New' }));
    expect(screen.getByText('Rohan Mehta')).toBeInTheDocument();
    expect(screen.queryByText('Clara Beaumont')).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /view inquiry from rohan mehta/i }));
    const statusSelect = screen.getByLabelText(/pipeline status/i);
    await user.selectOptions(statusSelect, 'Quoted');
    await user.click(screen.getByRole('button', { name: /^done$/i }));

    expect(screen.queryByText('Rohan Mehta')).not.toBeInTheDocument();
  });

  it('creates a new holiday package and displays it in the catalog table', async () => {
    const user = userEvent.setup();
    renderAdmin('/admin/packages');

    await user.click(screen.getByRole('button', { name: /add package/i }));
    await user.type(screen.getByLabelText(/package title/i), 'Venice Grand Canal Retreat');
    await user.click(screen.getByRole('button', { name: /create package/i }));

    expect(screen.getByText('Venice Grand Canal Retreat')).toBeInTheDocument();
  });
});
