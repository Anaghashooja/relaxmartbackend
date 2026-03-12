const jwt = require('jsonwebtoken');

exports.loginAdmin = async (req, res) => {
    const { email, password } = req.body;

    // Check against the 'set' credentials in the .env file
    const rootAdminEmail = process.env.ADMIN_EMAIL;
    const rootAdminPassword = process.env.ADMIN_PASSWORD;

    try {
        if (email === rootAdminEmail && password === rootAdminPassword) {
            // Create Token
            const token = jwt.sign(
                { role: 'admin' }, 
                process.env.JWT_SECRET, 
                { expiresIn: '1d' }
            );

            return res.status(200).json({
                message: "Welcome Admin, Login Successful",
                token
            });
        } else {
            return res.status(401).json({ message: "Invalid Admin Credentials" });
        }
    } catch (err) {
        res.status(500).json({ error: "Server Error" });
    }
};

 