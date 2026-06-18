const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  createInterview,
  getInterviews,
  updateInterview,
  deleteInterview,
} = require("../controllers/interviewController");

router.use(protect);

router.post("/", createInterview);
router.get("/", getInterviews);
router.put("/:id", updateInterview);
router.delete("/:id", deleteInterview);

module.exports = router;