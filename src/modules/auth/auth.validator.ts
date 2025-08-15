// fucntion haye etebar sangi email,username,password

import validator from "validator";

export function isValidUsername(username: string): boolean {
  const regex = /^[A-Za-z0-9_]{5,}$/;
  return regex.test(username);
}

export function isValidEmail(email: string): boolean {
  return validator.isEmail(email);
}

export function isStrongPassword(password: string): boolean {
  const regex = /^(?=.*[A-Z])(?=.*[!@#$%^&*]).{8,}$/;
  return regex.test(password);
}
