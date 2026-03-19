/**
 * Validates that a password meets security requirements.
 *
 * @param {string} password - The password to validate
 * @returns {string} A success message if the password is strong
 * @throws {Error} If the password fails any of the following requirements:
 *   - Must be at least 8 characters long
 *   - Must contain at least one uppercase letter (A-Z)
 *   - Must contain at least one lowercase letter (a-z)
 *   - Must contain at least one digit (0-9)
 *   - Must contain at least one special character (!@#$%^&*(),.?":{}|<>)
 * @example
 * checkPassword('MyPassword123!'); // returns 'Password is strong.'
 * checkPassword('weak'); // throws Error: Password must be at least 8 characters long.
 */
export function checkPassword(password) {
  const minLength = 8;
  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);
  const hasDigit = /\d/.test(password);
  const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);

  if (password.length < minLength) {
    throw new Error('Password must be at least 8 characters long.');
  }
  if (!hasUpperCase) {
    throw new Error('Password must contain at least one uppercase letter.');
  }
  if (!hasLowerCase) {
    throw new Error('Password must contain at least one lowercase letter.');
  }
  if (!hasDigit) {
    throw new Error('Password must contain at least one digit.');
  }
  if (!hasSpecialChar) {
    throw new Error('Password must contain at least one special character.');
  }

  return 'Password is strong.';
}

export function checkPasswordWithoutRegEx(password) {
  const minLength = 8;
  let hasUpperCase = false;
  let hasLowerCase = false;
  let hasDigit = false;
  let hasSpecialChar = false;

  for (let i = 0; i < password.length; i++) {
    const char = password[i];
    if (char >= 'A' && char <= 'Z') {
      hasUpperCase = true;
    } else if (char >= 'a' && char <= 'z') {
      hasLowerCase = true;
    } else if (char >= '0' && char <= '9') {
      hasDigit = true;
    } else if ('!@#$%^&*(),.?":{}|<>'.includes(char)) {
      hasSpecialChar = true;
    }
  }

  if (password.length < minLength) {
    throw new Error('Password must be at least 8 characters long.');
  }
  if (!hasUpperCase) {
    throw new Error('Password must contain at least one uppercase letter.');
  }
  if (!hasLowerCase) {
    throw new Error('Password must contain at least one lowercase letter.');
  }
  if (!hasDigit) {
    throw new Error('Password must contain at least one digit.');
  }
  if (!hasSpecialChar) {
    throw new Error('Password must contain at least one special character.');
  }

  return 'Password is strong.';
}
