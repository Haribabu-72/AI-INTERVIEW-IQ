import jwt from 'jsonwebtoken';

export function authMiddleware(req, res, next) {

    if (!req.headers.authorization) {
        return res.status(401).json({ message: "Token not provided" });
    }

    const token = req.headers.authorization.split(" ")[1];

    // console.log(token);

    if (!token) {
        return res.status(401).json({ message: "Token not provided" });
    }

    try {

        const userPayload = jwt.verify(token, process.env.TOKEN_SECRET_KEY);

        // console.log(userPayload);

        if (!userPayload) {
            return res.status(401).json({ message: "Token not valid" })
        }

        req.user = userPayload;
        // console.log("Decoded token payload:", userPayload);
        next();

    } catch (err) {
        // Token in expired

        if (err.name === "TokenExpiredError") {
            return res.status(401).json({ message: "Token expired" })
        }

        // Token in invalid
        if (err.name === "JsonWebTokenError") {
            return res.status(401).json({ message: "Invalid token" })
        }

        // Internal server error
        res.status(500).json({ message: "Interval server error" })
    }
}