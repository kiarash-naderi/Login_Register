/**
 * Ye wrapper baraye Express routes ke async/await estefade mikonan.
 * Har errori ro ke dakhel route pish biad migire va be errorHandler mifreste,
 * ta niaz nabashe har ja try/catch bezarim.
 */

import { Request, Response, NextFunction } from "express";

export const asyncHandler =
  (fn: (req: Request, res: Response, next: NextFunction) => Promise<any>) =>
    (req: Request, res: Response, next: NextFunction) =>
      Promise.resolve(fn(req, res, next)).catch(next);
