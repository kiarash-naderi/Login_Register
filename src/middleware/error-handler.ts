// handel kardan error ha toye kole express app 
// Dar heyne ejra barname
import { Request, Response, NextFunction } from "express";

type MaybeDbError = { code?: string; message?: string; name?: string };

// sakhter handler
export function errorHandler(err: MaybeDbError & any, req: Request, res: Response, next: NextFunction) {
  let status = 500;
  let message = err?.message || "Internal Server Error";

  if (err?.code === "ER_DUP_ENTRY") {
    status = 400;
    message = "Username or email already exists.";
  }

  if (err?.code === "ECONNREFUSED") {
    status = 500;
    message = "Database connection failed.";
  }

  // log khata
  console.error("[ERROR]", { code: err?.code, name: err?.name, message: err?.message });
  res.status(status).json({ success: false, message });
}
