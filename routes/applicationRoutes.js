const router = require("express").Router();
const { protect } = require("../middleware/authMiddleware");

const {
  applyJob,
  getMyApplications,
  getJobApplications
} = require("../controllers/applicationController");

router.post("/apply", protect, applyJob);

router.get("/my-app", protect, getMyApplications);

router.get("/job/:jobId", protect, getJobApplications);

module.exports = router;