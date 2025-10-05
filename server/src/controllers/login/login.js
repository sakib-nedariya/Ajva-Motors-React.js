const db = require("../../connection/db");
const jwt = require("jsonwebtoken");
const config = require("../../config/config");

const loginAdminUser = async (req, res) => {
    try {
        const { username, password } = req.body;

        // Validate input fields
        if (!username || !password) {
            return res
                .status(400)
                .json({ message: "Username and password are required." });
        }

        // Query to check user credentials
        const sql = "SELECT * FROM general_setting WHERE username = ? AND password = ?";
        db.query(sql, [username, password], (err, result) => {
            if (err) {
                console.error("Database query error:", err.message);
                return res.status(500).json({ message: "Server error" });
            }

            if (result.length === 0) {
                console.log("Login failed: Invalid username or password");
                return res
                    .status(401)
                    .json({ message: "Invalid username or password" });
            }

            // User exists, generate access token
            const user = result[0];
            const accessToken = jwt.sign(
                { id: user.id, username: user.username },
                config.JWT_SECRET,
                { expiresIn: "30d" } // Access token expires in 30 days.
            );

            console.log("Access token generated:", accessToken);

            // Return access token in response
            return res.status(200).json({
                message: "Login successful",
                user: { id: user.id, username: user.username },
                accessToken, // Only access token is returned
            });
        });
    } catch (error) {
        console.error("Error:", error.message);
        return res.status(500).json({ message: "Internal server error" });
    }
};

module.exports = {
    loginAdminUser,
};
