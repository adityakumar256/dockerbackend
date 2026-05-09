const Blog = require("../models/blog");

// Create Blog
const create = async (req, res) => {
  try {
    const { name, contents } = req.body;

    const newBlog = new Blog({
      name,
      contents,
    });

    await newBlog.save();

    res.status(201).json({
      message: "Blog created successfully",
      data: newBlog,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Update Name
const updatename = async (req, res) => {
  try {
    const { id } = req.params;
    const { name } = req.body;

    const updatedBlog = await Blog.findByIdAndUpdate(
      id,
      { name },
      { new: true }
    );

    res.status(200).json({
      message: "Name updated",
      data: updatedBlog,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Update Contents
const updatedata = async (req, res) => {
  try {
    const { id } = req.params;
    const { contents } = req.body;

    const updatedBlog = await Blog.findByIdAndUpdate(
      id,
      { contents },
      { new: true }
    );

    res.status(200).json({
      message: "Contents updated",
      data: updatedBlog,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Delete Blog
const deleteBlog = async (req, res) => {
  try {
    const { id } = req.params;

    await Blog.findByIdAndDelete(id);

    res.status(200).json({
      message: "Blog deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  create,
  updatename,
  updatedata,
  deleteBlog,
};