/**
 * Express router for handling comment-related API endpoints.
 * @module routes/api/comments
 */

/**
 * GET /
 * Retrieves all comments from the database.
 * @name GetAllComments
 * @route {GET} /
 * @returns {Object[]} 200 - Array of comment objects
 * @returns {Object} 500 - Error message if fetching comments fails
 * @returns {string} 500.error - Error description
 */

/**
 * DELETE /:id
 * Deletes a comment by its ID.
 * @name DeleteComment
 * @route {DELETE} /:id
 * @param {string} id.path.required - The ID of the comment to delete
 * @returns {Object} 200 - Success message
 * @returns {string} 200.message - Confirmation message
 * @returns {Object} 404 - Error message if comment not found
 * @returns {string} 404.error - Error description
 * @returns {Object} 500 - Error message if deletion fails
 * @returns {string} 500.error - Error description
 */
const router = require("express").Router();
const mongoose = require("mongoose");
const Comment = mongoose.model("Comment");

module.exports = router;

// Hey GitHub Copilot,

router.get("/", async (req, res) => {
  try {
    const comments = await Comment.find();
    res.json(comments);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch comments" });
  }
});

//add another endpoint for deleting a comment by its ID
router.delete("/:id", async (req, res) => {
    try {
        const commentId = req.params.id;
        const comment = await Comment.findByIdAndDelete(commentId);
        
        if (!comment) {
            return res.status(404).json({ error: "Comment not found" });
        }
        
        res.json({ message: "Comment deleted successfully" });
    } catch (err) {
        res.status(500).json({ error: "Failed to delete comment" });
    }
});

