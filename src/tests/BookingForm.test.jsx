import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import BookingForm from '../components/BookingForm';

describe('BookingForm', () => {
  const mockDispatch = jest.fn();
  const mockSubmitForm = jest.fn();

  beforeEach(() => {
    render(
      <BookingForm
        availableTimes={['17:00', '18:00', '19:00']}
        dispatch={mockDispatch}
        submitForm={mockSubmitForm}
      />
    );
  });

  test('renders all form fields', () => {
    expect(screen.getByLabelText(/date/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/time/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/number of guests/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/occasion/i)).toBeInTheDocument();
  });

  test('validates required fields', async () => {
    const submitButton = screen.getByRole('button', { name: /make reservation/i });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/date is required/i)).toBeInTheDocument();
      expect(screen.getByText(/time is required/i)).toBeInTheDocument();
    });
  });

  test('validates guest number range', async () => {
    const guestsInput = screen.getByLabelText(/number of guests/i);
    fireEvent.change(guestsInput, { target: { value: '0' } });

    const submitButton = screen.getByRole('button', { name: /make reservation/i });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/guests must be between 1 and 10/i)).toBeInTheDocument();
    });
  });

  test('submits form with valid data', async () => {
    const dateInput = screen.getByLabelText(/date/i);
    const timeSelect = screen.getByLabelText(/time/i);
    const guestsInput = screen.getByLabelText(/number of guests/i);

    fireEvent.change(dateInput, { target: { value: '2024-12-25' } });
    fireEvent.change(timeSelect, { target: { value: '18:00' } });
    fireEvent.change(guestsInput, { target: { value: '4' } });

    const submitButton = screen.getByRole('button', { name: /make reservation/i });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(mockSubmitForm).toHaveBeenCalled();
    });
  });
});