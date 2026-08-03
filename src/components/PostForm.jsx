import { useEffect, useState } from "react";

const EMPTY_POST = {
    title: "",
    content: "",
    image_url: "",
    category: "Other",
  };

const categories = [
  "Match Reaction",
  "Transfer Talk",
  "Player Debate",
  "Tactics",
  "Premier League",
  "Champions League",
  "International Football",
  "Other",
];

function PostForm({
    initialValues = EMPTY_POST,
    onSubmit,
    submitButtonText = "Create Post",
    isSubmitting = false,
  }) {

  const [formData, setFormData] = useState(initialValues);
  const [validationError, setValidationError] = useState("");

  useEffect(() => {
    setFormData(initialValues);
  }, [initialValues]);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((currentFormData) => ({
      ...currentFormData,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const trimmedTitle = formData.title.trim();

    if (!trimmedTitle) {
      setValidationError("Please enter a title for your post.");
      return;
    }

    setValidationError("");

    await onSubmit({
      ...formData,
      title: trimmedTitle,
      content: formData.content.trim(),
      image_url: formData.image_url.trim(),
    });
  }

  return (
    <form className="post-form" onSubmit={handleSubmit}>
      {validationError && (
        <div className="form-message error-message">
          {validationError}
        </div>
      )}

      <div className="form-group">
        <label htmlFor="title">Post Title *</label>

        <input
          id="title"
          name="title"
          type="text"
          value={formData.title}
          onChange={handleChange}
          placeholder="Who should Arsenal sign this summer?"
          maxLength={120}
          required
        />

        <div className="field-helper">
          <span>This title will appear in the community feed.</span>
          <span>{formData.title.length}/120</span>
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="category">Category</label>

        <select
          id="category"
          name="category"
          value={formData.category}
          onChange={handleChange}
        >
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="content">Content</label>

        <textarea
          id="content"
          name="content"
          value={formData.content}
          onChange={handleChange}
          placeholder="Share your opinion, question, or analysis..."
          rows="8"
        />

        <p className="field-helper">
          Optional. Your full content will appear on the post page.
        </p>
      </div>

      <div className="form-group">
        <label htmlFor="image_url">Image URL</label>

        <input
          id="image_url"
          name="image_url"
          type="url"
          value={formData.image_url}
          onChange={handleChange}
          placeholder="https://example.com/image.jpg"
        />

        <p className="field-helper">
          Optional. Paste a direct URL to an image.
        </p>
      </div>

      {formData.image_url && (
        <div className="image-preview">
          <p>Image Preview</p>

          <img
            src={formData.image_url}
            alt="Post preview"
            onError={(event) => {
              event.currentTarget.style.display = "none";
            }}
          />
        </div>
      )}

      <button
        className="primary-button form-submit-button"
        type="submit"
        disabled={isSubmitting}
      >
        {isSubmitting ? "Creating post..." : submitButtonText}
      </button>
    </form>
  );
}

export default PostForm;