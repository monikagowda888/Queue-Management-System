const express = require("express");
const router = express.Router();
const {
  register,
  login,
  getProfile,
  getAllUsers,
} = require("../controllers/userController");

router.post("/register", register);
router.post("/login", login);
router.get("/", getAllUsers);
router.get("/:id", getProfile);

module.exports = router;
