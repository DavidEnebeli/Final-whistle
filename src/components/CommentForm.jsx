import { useState } from "react";

function CommentForm({ onSubmit, isSubmitting }) {
  const [comment, setComment] = useState("");
  const [validationError, setValidationError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();

    const trimmedComment = comment.trim();

    if (!trimmedComment) {
      setValidationError("Please enter a comment.");
      return;
    }

    setValidationError("");

    const wasSuccessful = await onSubmit(trimmedComment);

    if (wasSuccessful) {
      setComment("");
    }
  }

  return (
    <form className="comment-form" onSubmit={handleSubmit}>
      <label htmlFor="comment">Join the discussion</label>

      <textarea
        id="comment"
        value={comment}
        onChange={(event) => setComment(event.target.value)}
        placeholder="Share your thoughts..."
        rows="4"
      />

      {validationError && (
        <p className="comment-error">{validationError}</p>
      )}

      <button
        className="primary-button comment-button"
        type="submit"
        disabled={isSubmitting}
      >
        {isSubmitting ? "Posting comment..." : "Post Comment"}
      </button>
    </form>
  );
}

export default CommentForm;