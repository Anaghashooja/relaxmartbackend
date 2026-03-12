const express = require("express");
const router = express.Router();

// Import separate route files

const adminRoutes = require("./routes/adminRoutes");

router.use("/admin", adminRoutes);     // e.g., /api/admin/stats

module.exports = router;