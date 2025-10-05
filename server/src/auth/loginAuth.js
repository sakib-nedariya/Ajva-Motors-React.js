const jwt = require("jsonwebtoken");
const config = require("../config/config");

const loginAuth = (req, res, next) => {
    // Get token from Authorization header
    const authHeader = req.headers["authorization"];
    const token = authHeader && authHeader.split(" ")[1]; // Bearer <token>

    if (!token) {
        return res.status(401).json({ message: "Access token required" });
    }

    try {
        // Verify token
        const decoded = jwt.verify(token, config.JWT_SECRET);
        req.user = decoded; // Add user data to request object
        next();
    } catch (error) {
        if (error.name === "TokenExpiredError") {
            return res.status(401).json({ message: "Token expired" });
        }
        return res.status(403).json({ message: "Invalid token" });
    }
};

module.exports = loginAuth;
