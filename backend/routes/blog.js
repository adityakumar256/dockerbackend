const express = require("express");
const router = express.Router();

const {
  create,
  updatename,
  updatedata,
  deleteBlog,
} = require("../controller/blog");


router.post("/create", create);

// Update Blog Name
router.put("/update-name/:id", updatename);

// Update Blog Contents
router.put("/update-contents/:id", updatedata);

// Delete Blog
router.delete("/delete/:id", deleteBlog);

module.exports = router;