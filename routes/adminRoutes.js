const express = require("express");
const { getAllSubmissions } = require("../controllers/adminController");

const router = express.Router();

router.get("/submissions", getAllSubmissions);

module.exports = router;
