import { screen, render, fireEvent } from '../utils/test.utils';
import UserForm from './UserForm';

describe('Given a UserForm component', () => {
  describe('When UserForm is rendered', () => {
    beforeEach(() => {
      render(<UserForm />);
    });
    test('Then should render a form w data-testid userForm', () => {
      expect(screen.getByTestId('userForm')).toBeInTheDocument();
    });
    describe('And the Save button is clicked when the email input is empty', () => {
      test('Then should render a text empty email error', () => {
        const saveButton = screen.getByTestId('saveButton');
        fireEvent.click(saveButton);
        expect(screen.getByText('Username can\'t be empty')).toBeInTheDocument();
      });
    });
  });
});

describe('Given a UserForm with validation errors', () => {
  test('Then correcting a too-long username clears the error immediately', () => {
    render(<UserForm />);
    const username = screen.getByLabelText('Username');
    fireEvent.change(username, { target: { value: '1234567890123' } });
    expect(screen.getByText("Can't be longer than 12 characters")).toBeInTheDocument();
    fireEvent.change(username, { target: { value: '123456789012' } });
    expect(screen.queryByText("Can't be longer than 12 characters")).not.toBeInTheDocument();
    expect(username).not.toHaveAttribute('aria-invalid', 'true');
  });

  test('Then correcting an invalid email after saving clears the error', () => {
    render(<UserForm />);
    const email = screen.getByLabelText('Email');
    fireEvent.change(screen.getByLabelText('Username'), { target: { value: 'AndyQA' } });
    fireEvent.change(email, { target: { value: 'not-an-email' } });
    fireEvent.click(screen.getByLabelText('Female'));
    fireEvent.click(screen.getByTestId('saveButton'));
    expect(screen.getByText('Email not valid')).toBeInTheDocument();
    fireEvent.change(email, { target: { value: 'qa@example.com' } });
    expect(screen.queryByText('Email not valid')).not.toBeInTheDocument();
    expect(email).not.toHaveAttribute('aria-invalid', 'true');
    fireEvent.click(screen.getByTestId('saveButton'));
    expect(screen.getByText('Profile saved')).toBeInTheDocument();
  });

  test('Then saving a too-long username is blocked', () => {
    render(<UserForm />);
    fireEvent.change(screen.getByLabelText('Username'), { target: { value: '1234567890123' } });
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'qa@example.com' } });
    fireEvent.click(screen.getByLabelText('Male'));
    fireEvent.click(screen.getByTestId('saveButton'));
    expect(screen.getByText("Can't be longer than 12 characters")).toBeInTheDocument();
    expect(screen.queryByText('Profile saved')).not.toBeInTheDocument();
  });
});
