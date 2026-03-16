const router = require("express").Router();
const { protect } = require("../middleware/authMiddleware");

const {
  getEmployerDashboard
} = require("../controllers/dashboardController");

router.get("/employer", protect, getEmployerDashboard);

module.exports = router;