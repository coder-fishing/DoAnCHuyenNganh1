import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

export interface AuthRequest extends Request {
  user?: any;
  token?: string;
}

// JWT Optional - không bắt buộc nhưng nếu có thì verify
export const verifyJWTOptional = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): void => {
  try {
    const authHeader = req.headers.authorization;
    const token = authHeader?.startsWith('Bearer ')
      ? authHeader.substring(7)
      : null;

    if (token) {
      // Nếu có token, verify nó
      const decoded = jwt.verify(token, process.env.JWT_SECRET!);
      req.user = decoded;
      req.token = token;
    }
    // Không có token cũng được, tiếp tục

    next();
  } catch (error) {
    // Token invalid nhưng vẫn cho qua (optional)
    console.warn('JWT verification failed (optional):', error);
    next();
  }
};

// JWT Required - bắt buộc có token hợp lệ
export const verifyJWTRequired = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): void => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader?.startsWith('Bearer ')) {
      res.status(401).json({ message: 'Missing authorization token' });
      return;
    }

    const token = authHeader.substring(7);
    const decoded = jwt.verify(token, process.env.JWT_SECRET!);
    req.user = decoded;
    req.token = token;

    next();
  } catch (error) {
    res.status(401).json({ message: 'Invalid or expired token' });
  }
};

// Generate JWT
export const generateJWT = (data: any): string => {
  return jwt.sign(data, process.env.JWT_SECRET!, {
    expiresIn: '7d', // Token hết hạn sau 7 ngày
  });
};
