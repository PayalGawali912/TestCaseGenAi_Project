import jwt from "jsonwebtoken"
import config from "../config/config.js"

export async function genrateAccessToken({ userId }) {
    const accessToken = jwt.sign(
        { userId },
        config.ACCESS_TOKEN_SECRET,
        { expiresIn: "15m" }
    )
    return accessToken
}

export async function genrateRefreshToken({ userId }) {
    const RefreshToken = jwt.sign(
        { userId },
        config.REFRESH_TOKEN_SECRET,
        { expiresIn: "7d" }
    )
    return RefreshToken
}


export async function VerifyAccessToken(accessToken) {
    return jwt.verify(accessToken, config.ACCESS_TOKEN_SECRET)
}

export async function verifyRefreshToken(refreshToken) {
    return jwt.verify(refreshToken, config.REFRESH_TOKEN_SECRET)
}