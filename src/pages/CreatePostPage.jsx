import { useState } from "react";
import { useNavigate } from "react-router-dom";
import PostForm from "../components/PostForm";
import { supabase } from "../lib/supabaseClient";

function CreatePostPage() {
  const navigate = useNavigate();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [databaseError, setDatabaseError] = useState("");

  async function createPost(formData) {
    try {
      setIsSubmitting(true);
      setDatabaseError("");

      const { data, error } = await supabase
        .from("posts")
        .insert({
          title: formData.title,
          content: formData.content || null,
          image_url: formData.image_url || null,
          category: formData.category,
          upvotes: 0,
        })
        .select()
        .single();

      if (error) {
        throw error;
      }

      console.log("Post created:", data);

      navigate(`/posts/${data.id}`);
    } catch (error) {
      console.error("Unable to create post:", error);

      setDatabaseError(
        "We could not create your post. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="page-container narrow-page">
      <section className="page-header">
        <p className="eyebrow">Start a conversation</p>

        <h1>Create a new post</h1>

        <p>
          Share a football question, opinion, match reaction, or tactical
          breakdown with the community.
        </p>
      </section>

      <section className="form-card">
        {databaseError && (
          <div className="form-message error-message">
            {databaseError}
          </div>
        )}

        <PostForm
          onSubmit={createPost}
          submitButtonText="Create Post"
          isSubmitting={isSubmitting}
        />
      </section>
    </main>
  );
}

export default CreatePostPage;