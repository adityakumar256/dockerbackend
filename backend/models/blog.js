const mongoose = require("mongoose");

const blogSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },

  contents: {
    type: String,
    required: true
  }
});

const Blog = mongoose.model("Blog", blogSchema);

module.exports = Blog;