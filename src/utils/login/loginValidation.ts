export interface LoginErrors {
  email?: string;
  password?: string;
}

export const validateLogin = (
  email: string,
  password: string
): LoginErrors => {

  const errors: LoginErrors = {};

  if (!email.trim()) {
    errors.email = "Email cannot be empty";
  }

  if (!password.trim()) {
    errors.password = "Password cannot be empty";
  }

  if (errors.email || errors.password) {
    return errors;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email)) {
    errors.email = "Invalid email format";
  }

  if (password.length < 6) {
    errors.password = "Password must be at least 6 characters";
  }

  return errors;
};
