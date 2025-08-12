// file: src/middleware/validation.ts
import { Request, Response, NextFunction } from "express";
import { RegisterRequest, LoginRequest } from "../types/auth";
import { isStrongPassword, isValidEmail, isValidUsername } from "../validator.ts/authValidator";


/*inja vorodi haye karbaro baresi mikonim (req)
ye middelware faghde vordi kham user ro baresi mikone
aslan ba data base kar nadare
*/


export function validateRegister(req: Request<{}, {}, RegisterRequest>, res: Response, next: NextFunction) {
  const { username, email, password, confirmPassword } = req.body;

  if (!username || !email || !password || !confirmPassword) {
    return res.status(400).json({ success: false, message: "All fields are required." });
  }
  if (!isValidUsername(username)) {
    return res.status(400).json({ success: false, message: "Username must be at least 5 characters and only contain letters, numbers, and underscores." });
  }
  if (!isValidEmail(email)) {
    return res.status(400).json({ success: false, message: "Invalid email format." });
  }
  if (!isStrongPassword(password)) {
    return res.status(400).json({ success: false, message: "Password must be at least 8 characters, include one uppercase letter and one special character." });
  }
  if (password !== confirmPassword) {
    return res.status(400).json({ success: false, message: "Passwords do not match." });
  }
  next();
}

export function validateLogin(req: Request<{}, {}, LoginRequest>, res: Response, next: NextFunction) {
  const { identifier, password } = req.body;

  if (!identifier || !password) {
    return res.status(400).json({ success: false, message: "All fields are required." });
  }
  next();
}

