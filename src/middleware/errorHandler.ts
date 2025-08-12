import { Request, Response, NextFunction } from "express";

// bara ye seri khataye pish bini nashode az samte khodam 
export function errorHandler(err: any, req: Request, res: Response, next: NextFunction) {
  console.error(err);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
}
