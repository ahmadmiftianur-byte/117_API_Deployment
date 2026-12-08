
const express = require("express");
const router = express.Router();

const komikController = require("../controller/komikController");
const userController = require("../controller/userController");
const authMiddleware = require("../middleware/authMiddleware");

router.post("/register", userController.register);
router.post("/login", userController.login);

// Public
router.get("/komik", komikController.getAll);
router.get("/komik/:id", komikController.getById);

// Protected
router.post("/komik", authMiddleware, komikController.create);
router.put("/komik/:id", authMiddleware, komikController.update);
router.delete("/komik/:id", authMiddleware, komikController.remove);

module.exports = router;
