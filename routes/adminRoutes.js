const express = require('express');
const router = express.Router();
const adminController = require('../controller/adminController');
// TEMPORARY: Use this once to create your DB and first admin
const Admin = require('../models/Admin'); // Ensure path is correct

router.post('/register-test', async (req, res) => {
    try {
        const newAdmin = new Admin({
            username: "Anagha",
            email: "admin@relaxmart.com",
            password: "admin123", // In production, hash this with bcrypt!
            role: "admin"
        });
        await newAdmin.save();
        res.send("Database created and Admin saved!");
    } catch (err) {
        res.status(500).send(err.message);
    }
});
// Only the Login route is exposed
router.post('/login', adminController.loginAdmin);

 

module.exports = router;