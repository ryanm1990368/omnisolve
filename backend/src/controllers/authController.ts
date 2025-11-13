import { Request, Response, NextFunction } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { PrismaClient } from '@prisma/client';
import { ApiError } from '@utils/ApiError';
import logger from '@utils/logger';

const prisma = new PrismaClient();

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';
const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET || 'your-refresh-secret';
const JWT_EXPIRES_IN = '15m';
const JWT_REFRESH_EXPIRES_IN = '7d';

/**
 * Generate JWT tokens
 */
const generateTokens = (userId: string) => {
  const token = jwt.sign({ userId }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
  const refreshToken = jwt.sign({ userId }, JWT_REFRESH_SECRET, {
    expiresIn: JWT_REFRESH_EXPIRES_IN,
  });

  return { token, refreshToken };
};

/**
 * Register a new user
 */
export const register = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, password, firstName, lastName, dateOfBirth, gender } = req.body;

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      throw new ApiError(409, 'User with this email already exists');
    }

    // Hash password
    const passwordHash = await bcrypt.hash(password, 12);

    // Create user
    const user = await prisma.user.create({
      data: {
        email,
        passwordHash,
        firstName,
        lastName,
        dateOfBirth: dateOfBirth ? new Date(dateOfBirth) : undefined,
        gender,
      },
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        dateOfBirth: true,
        gender: true,
        profileImageUrl: true,
        preferences: true,
        privacySettings: true,
        notificationSettings: true,
        subscriptionTier: true,
        createdAt: true,
      },
    });

    // Generate tokens
    const { token, refreshToken } = generateTokens(user.id);

    // Create session
    await prisma.session.create({
      data: {
        userId: user.id,
        token,
        refreshToken,
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
      },
    });

    logger.info(`User registered: ${user.email}`);

    res.status(201).json({
      success: true,
      data: {
        user,
        token,
        refreshToken,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Login user
 */
export const login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, password } = req.body;

    // Find user
    const user = await prisma.user.findUnique({
      where: { email },
      select: {
        id: true,
        email: true,
        passwordHash: true,
        firstName: true,
        lastName: true,
        dateOfBirth: true,
        gender: true,
        profileImageUrl: true,
        preferences: true,
        privacySettings: true,
        notificationSettings: true,
        subscriptionTier: true,
        emailVerified: true,
      },
    });

    if (!user || !user.passwordHash) {
      throw new ApiError(401, 'Invalid credentials');
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
    if (!isPasswordValid) {
      throw new ApiError(401, 'Invalid credentials');
    }

    // Generate tokens
    const { token, refreshToken } = generateTokens(user.id);

    // Create session
    await prisma.session.create({
      data: {
        userId: user.id,
        token,
        refreshToken,
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        deviceInfo: req.headers['user-agent'] ? { userAgent: req.headers['user-agent'] } : {},
        ipAddress: req.ip,
      },
    });

    // Update last login
    await prisma.user.update({
      where: { id: user.id },
      data: { lastLoginAt: new Date() },
    });

    const { passwordHash, ...userWithoutPassword } = user;

    logger.info(`User logged in: ${user.email}`);

    res.json({
      success: true,
      data: {
        user: userWithoutPassword,
        token,
        refreshToken,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Logout user
 */
export const logout = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = (req as any).user.id;
    const token = req.headers.authorization?.replace('Bearer ', '');

    // Delete session
    if (token) {
      await prisma.session.deleteMany({
        where: { userId, token },
      });
    }

    logger.info(`User logged out: ${userId}`);

    res.json({
      success: true,
      data: { message: 'Logged out successfully' },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Refresh access token
 */
export const refreshToken = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { refreshToken } = req.body;

    // Verify refresh token
    const decoded = jwt.verify(refreshToken, JWT_REFRESH_SECRET) as { userId: string };

    // Find session
    const session = await prisma.session.findUnique({
      where: { refreshToken },
    });

    if (!session || session.userId !== decoded.userId) {
      throw new ApiError(401, 'Invalid refresh token');
    }

    // Check if session expired
    if (session.expiresAt < new Date()) {
      await prisma.session.delete({ where: { id: session.id } });
      throw new ApiError(401, 'Refresh token expired');
    }

    // Generate new tokens
    const tokens = generateTokens(decoded.userId);

    // Update session
    await prisma.session.update({
      where: { id: session.id },
      data: {
        token: tokens.token,
        refreshToken: tokens.refreshToken,
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      },
    });

    res.json({
      success: true,
      data: tokens,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get current user
 */
export const getCurrentUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = (req as any).user.id;

    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        dateOfBirth: true,
        gender: true,
        profileImageUrl: true,
        preferences: true,
        privacySettings: true,
        notificationSettings: true,
        subscriptionTier: true,
        subscriptionExpiry: true,
        emailVerified: true,
        createdAt: true,
        lastLoginAt: true,
      },
    });

    if (!user) {
      throw new ApiError(404, 'User not found');
    }

    res.json({
      success: true,
      data: { user },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Forgot password - Send reset email
 */
export const forgotPassword = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email } = req.body;

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      // Don't reveal if user exists
      res.json({
        success: true,
        data: { message: 'If the email exists, a reset link has been sent' },
      });
      return;
    }

    // Generate reset token
    const resetToken = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '1h' });

    // Save reset token
    await prisma.user.update({
      where: { id: user.id },
      data: {
        resetToken,
        resetTokenExpiry: new Date(Date.now() + 3600000), // 1 hour
      },
    });

    // TODO: Send email with reset link
    logger.info(`Password reset requested for: ${email}`);

    res.json({
      success: true,
      data: { message: 'If the email exists, a reset link has been sent' },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Reset password with token
 */
export const resetPassword = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { token, password } = req.body;

    // Find user with valid reset token
    const user = await prisma.user.findFirst({
      where: {
        resetToken: token,
        resetTokenExpiry: { gt: new Date() },
      },
    });

    if (!user) {
      throw new ApiError(400, 'Invalid or expired reset token');
    }

    // Hash new password
    const passwordHash = await bcrypt.hash(password, 12);

    // Update password and clear reset token
    await prisma.user.update({
      where: { id: user.id },
      data: {
        passwordHash,
        resetToken: null,
        resetTokenExpiry: null,
      },
    });

    logger.info(`Password reset successful for user: ${user.email}`);

    res.json({
      success: true,
      data: { message: 'Password reset successful' },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Verify email address
 */
export const verifyEmail = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { token } = req.body;

    // Find user with verification token
    const user = await prisma.user.findFirst({
      where: { verificationToken: token },
    });

    if (!user) {
      throw new ApiError(400, 'Invalid verification token');
    }

    // Mark email as verified
    await prisma.user.update({
      where: { id: user.id },
      data: {
        emailVerified: true,
        verificationToken: null,
      },
    });

    logger.info(`Email verified for user: ${user.email}`);

    res.json({
      success: true,
      data: { message: 'Email verified successfully' },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Google OAuth login
 */
export const googleAuth = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { googleToken, googleId, email, firstName, lastName, profileImageUrl } = req.body;

    // TODO: Verify Google token
    // const googleUser = await verifyGoogleToken(googleToken);

    // Find or create user
    let user = await prisma.user.findUnique({ where: { googleId } });

    if (!user) {
      user = await prisma.user.create({
        data: {
          email,
          googleId,
          firstName,
          lastName,
          profileImageUrl,
          emailVerified: true,
        },
      });
    }

    // Generate tokens
    const { token, refreshToken } = generateTokens(user.id);

    // Create session
    await prisma.session.create({
      data: {
        userId: user.id,
        token,
        refreshToken,
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      },
    });

    logger.info(`Google login: ${user.email}`);

    res.json({
      success: true,
      data: { user, token, refreshToken },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Facebook OAuth login
 */
export const facebookAuth = async (req: Request, res: Response, next: NextFunction) => {
  try {
    // Similar to Google auth
    res.json({
      success: true,
      data: { message: 'Facebook auth not implemented yet' },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Apple OAuth login
 */
export const appleAuth = async (req: Request, res: Response, next: NextFunction) => {
  try {
    // Similar to Google auth
    res.json({
      success: true,
      data: { message: 'Apple auth not implemented yet' },
    });
  } catch (error) {
    next(error);
  }
};
