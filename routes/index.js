const express = require("express");
const router = express.Router();
const Package = require("../models/Package");

router.get("/", async (req, res) => {
  const packages = await Package.find().sort({ createdAt: -1 });

  res.render("index", {
    pageTitle: "Diet House | Sağlıklı Yemek Aboneliği",
    packages
  });
});

module.exports = router;