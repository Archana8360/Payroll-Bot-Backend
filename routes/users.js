const express = require("express");
const { getUsers, addUser, deleteUser, updateUser } = require("../controllers/userController");
const { protect } = require("../middleware/authMiddleware");
const router = express.Router();

router.get("/", protect, getUsers);
router.post("/", protect, addUser);
router.put("/:id", protect, updateUser);
router.delete("/:id", protect, deleteUser);

module.exports = router;
