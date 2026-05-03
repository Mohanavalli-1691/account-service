const express = require("express");
const router = express.Router();
const controller = require("../controllers/accountController");

// ✅ CRUD
router.post("/", controller.createAccount);
router.get("/", controller.getAllAccounts);
router.get("/:id", controller.getAccountById);
router.put("/:id", controller.updateAccount);
router.delete("/:id", controller.deleteAccount);

// ✅ EXTRA APIs
router.get("/:id/balance", controller.getBalance);
router.patch("/:id/status", controller.updateStatus);

module.exports = router;
