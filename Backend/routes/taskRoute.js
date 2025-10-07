const express = require("express");
const { protect } = require("../middleware/authMiddleware");
const {
  getTask,
  updateTask,
  createTask,
  getTasks,
  deleteTask,
} = require("../controllers/taskController");

const router = express.Router();

router.use(protect);

router.get("/", getTasks);
router.post("/", createTask);
router.get("/:id", getTask);

router.put("/:id", updateTask);
router.delete("/:id", deleteTask);

module.exports = router;
