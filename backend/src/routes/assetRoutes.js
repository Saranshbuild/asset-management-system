const express = require("express");
const router = express.Router();
const controller = require("../controllers/assetController");

router.get("/", controller.getAssets);
router.post("/", controller.addAsset);

module.exports = router;
