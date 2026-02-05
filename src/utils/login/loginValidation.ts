export interface LoginErrors {
  email?: string;
  password?: string;
}

export const validateLogin = (
  email: string,
  password: string
): LoginErrors => {

  const errors: LoginErrors = {};

  // 1. EMPTY CHECK FIRST
  if (!email.trim()) {
    errors.email = "Email cannot be empty";
  }

  if (!password.trim()) {
    errors.password = "Password cannot be empty";
  }

  // If any empty error exists → stop here
  if (errors.email || errors.password) {
    return errors;
  }

  // 2. EMAIL FORMAT CHECK
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email)) {
    errors.email = "Invalid email format";
  }

  // 3. PASSWORD LENGTH
  if (password.length < 6) {
    errors.password = "Password must be at least 6 characters";
  }

  return errors;
};
