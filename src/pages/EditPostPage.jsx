import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import PostForm from "../components/PostForm";
import { supabase } from "../lib/supabaseClient";

function EditPostPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [pageError, setPageError] = useState("");
  const [databaseError, setDatabaseError] = useState("");

  useEffect(() => {
    async function fetchPost() {
      try {
        setLoading(true);
        setPageError("");

        const { data, error } = await supabase
          .from("posts")
          .select("*")
          .eq("id", id)
          .single();

        if (error) {
          throw error;
        }

        setPost(data);
      } catch (error) {
        console.error("Unable to load post for editing:", error);

        setPageError(
          "We could not load this post for editing."
        );
      } finally {
        setLoading(false);
      }
    }

    fetchPost();
  }, [id]);

  async function updatePost(formData) {
    try {
      setIsSubmitting(true);
      setDatabaseError("");

      const { data, error } = await supabase
        .from("posts")
        .update({
          title: formData.title,
          content: formData.content || null,
          image_url: formData.image_url || null,
          category: formData.category,
        })
        .eq("id", id)
        .select()
        .single();

      if (error) {
        throw error;
      }

      navigate(`/posts/${data.id}`);
    } catch (error) {
      console.error("Unable to update post:", error);

      setDatabaseError(
        "We could not update your post. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  if (loading) {
    return (
      <main className="page-container narrow-page">
        <div className="empty-state post-status">
          <h2>Loading post...</h2>
        </div>
      </main>
    );
  }

  if (pageError || !post) {
    return (
      <main className="page-container narrow-page">
        <div className="empty-state post-status">
          <h2>Post unavailable</h2>
          <p>{pageError}</p>
        </div>
      </main>
    );
  }

  return (
    <main className="page-container narrow-page">
      <section className="page-header">
        <p className="eyebrow">Manage discussion</p>

        <h1>Edit post</h1>

        <p>
          Update the title, content, image, or category for this discussion.
        </p>
      </section>

      <section className="form-card">
        {databaseError && (
          <div className="form-message error-message">
            {databaseError}
          </div>
        )}

        <PostForm
          initialValues={{
            title: post.title ?? "",
            content: post.content ?? "",
            image_url: post.image_url ?? "",
            category: post.category ?? "Other",
          }}
          onSubmit={updatePost}
          submitButtonText="Save Changes"
          isSubmitting={isSubmitting}
        />
      </section>
    </main>
  );
}

export default EditPostPage;