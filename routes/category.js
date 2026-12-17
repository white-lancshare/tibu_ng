const router = require("express").Router();

const { getCategories } = require("../controllers/category");

router.get("/", getCategories);

module.exports = router;
