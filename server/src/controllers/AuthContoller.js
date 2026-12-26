
import User from '../Model/User.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { genrateAccessToken, genrateRefreshToken } from '../utils/auth.utils.js';

// Register API
export const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: 'Email already registered'
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await User.create({
            name,
            email,
            password: hashedPassword
        });

        res.status(201).json({
            success: true,
            message: 'User registered successfully',
            data: {
                id: newUser._id,
                name: newUser.name,
                email: newUser.email
            }
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Login API
export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        const isPasswordCorrect = await bcrypt.compare(
            password,
            user.password
        );

        if (!isPasswordCorrect) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password'
            });
        }

        // Generate Access Token

        const accessToken = genrateAccessToken({
            userId: user._id
        })

        // Generate Refresh Token
        const refreshToken = genrateRefreshToken({
            userId: user._id
        })

        // Save Refresh Token in Database
        user.refreshToken = refreshToken;
        await user.save();

        // Store Refresh Token in HttpOnly Cookie
        res.cookie('refreshToken', refreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        res.status(200).json({
            message: 'Login successful',
            accessToken,
            data: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};




export const refreshAccessToken = async (req, res) => {
    try {
        // 1. Get Refresh Token from Cookie
        const refreshToken = req.cookies.refreshToken;

        if (!refreshToken) {
            return res.status(401).json({
                success: false,
                message: "Refresh token not found"
            });
        }

        // 2. Verify Refresh Token
        const decoded = await verifyRefreshToken(refreshToken);

        // 3. Find User
        const user = await User.findById(decoded.userId);

        // 4. Check Database Refresh Token
        if (!user || user.refreshToken !== refreshToken) {
            return res.status(401).json({
                success: false,
                message: "Invalid refresh token"
            });
        }

        // 5. Generate New Tokens
        const newAccessToken = genrateAccessToken(user._id);
        const newRefreshToken = genrateRefreshToken(user._id);

        // 6. Save New Refresh Token
        user.refreshToken = newRefreshToken;
        await user.save();

        // 7. Store New Refresh Token in Cookie
        res.cookie("refreshToken", newRefreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        // 8. Send Response
        return res.status(200).json({
            success: true,
            message: "Tokens refreshed successfully",
            accessToken: newAccessToken
        });

    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Invalid or expired refresh token"
        });
    }
};