import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import CommentForm from "../components/CommentForm";
import { supabase } from "../lib/supabaseClient";

function PostDetailsPage() {
  const { id } = useParams();

  const navigate = useNavigate();

  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);

  const [loading, setLoading] = useState(true);
  const [pageError, setPageError] = useState("");

  const [isUpvoting, setIsUpvoting] = useState(false);
  const [isCommenting, setIsCommenting] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    async function loadPostPage() {
      try {
        setLoading(true);
        setPageError("");

        const { data: postData, error: postError } = await supabase
          .from("posts")
          .select("*")
          .eq("id", id)
          .single();

        if (postError) {
          throw postError;
        }

        const { data: commentsData, error: commentsError } =
          await supabase
            .from("comments")
            .select("*")
            .eq("post_id", id)
            .order("created_at", { ascending: true });

        if (commentsError) {
          throw commentsError;
        }

        setPost(postData);
        setComments(commentsData ?? []);
      } catch (error) {
        console.error("Unable to load post:", error);

        setPageError(
          "We could not load this discussion. The post may no longer exist."
        );
      } finally {
        setLoading(false);
      }
    }

    loadPostPage();
  }, [id]);

  async function handleUpvote() {
    if (!post || isUpvoting) {
      return;
    }

    try {
      setIsUpvoting(true);

      const newUpvoteCount = post.upvotes + 1;

      const { data, error } = await supabase
        .from("posts")
        .update({
          upvotes: newUpvoteCount,
        })
        .eq("id", post.id)
        .select()
        .single();

      if (error) {
        throw error;
      }

      setPost(data);
    } catch (error) {
      console.error("Unable to upvote post:", error);
    } finally {
      setIsUpvoting(false);
    }
  }

  async function handleDelete() {
    const confirmed = window.confirm(
      "Are you sure you want to delete this post? This cannot be undone."
    );
  
    if (!confirmed) {
      return;
    }
  
    try {
      setIsDeleting(true);
  
      const { error } = await supabase
        .from("posts")
        .delete()
        .eq("id", post.id);
  
      if (error) {
        throw error;
      }
  
      navigate("/");
    } catch (error) {
      console.error("Unable to delete post:", error);
    } finally {
      setIsDeleting(false);
    }
  }

  async function handleAddComment(commentContent) {
    try {
      setIsCommenting(true);

      const { data, error } = await supabase
        .from("comments")
        .insert({
          post_id: Number(id),
          content: commentContent,
        })
        .select()
        .single();

      if (error) {
        throw error;
      }

      setComments((currentComments) => [
        ...currentComments,
        data,
      ]);

      return true;
    } catch (error) {
      console.error("Unable to create comment:", error);

      return false;
    } finally {
      setIsCommenting(false);
    }
  }

  if (loading) {
    return (
      <main className="page-container narrow-page">
        <div className="empty-state post-status">
          <h2>Loading discussion...</h2>
        </div>
      </main>
    );
  }

  if (pageError || !post) {
    return (
      <main className="page-container narrow-page">
        <div className="empty-state post-status">
          <h2>Discussion unavailable</h2>
          <p>{pageError}</p>
        </div>
      </main>
    );
  }

  return (
    <main className="page-container narrow-page post-details-page">
      <article className="full-post">
        <div className="post-details-header">
          <p className="post-meta">
            {new Date(post.created_at).toLocaleString()}
          </p>

          <span className="post-category">
            {post.category}
          </span>

          <h1>{post.title}</h1>
        </div>

        {post.content && (
          <div className="post-content">
            <p>{post.content}</p>
          </div>
        )}

        {post.image_url && (
          <div className="post-image-container">
            <img
              src={post.image_url}
              alt={post.title}
            />
          </div>
        )}

<div className="post-actions">
  <button
    className="upvote-button"
    type="button"
    onClick={handleUpvote}
    disabled={isUpvoting}
  >
    ▲
    {isUpvoting
      ? " Upvoting..."
      : ` ${post.upvotes} ${
          post.upvotes === 1 ? "Upvote" : "Upvotes"
        }`}
  </button>

  <div className="post-management">
    <Link
      className="secondary-button"
      to={`/posts/${post.id}/edit`}
    >
      Edit Post
    </Link>

    <button
      className="danger-button"
      type="button"
      onClick={handleDelete}
      disabled={isDeleting}
    >
      {isDeleting ? "Deleting..." : "Delete Post"}
    </button>
  </div>
</div>
      </article>

      <section className="comments-section">
        <div className="comments-heading">
          <div>
            <p className="eyebrow">Conversation</p>
            <h2>
              Comments
              <span className="comment-count">
                {comments.length}
              </span>
            </h2>
          </div>
        </div>

        <CommentForm
          onSubmit={handleAddComment}
          isSubmitting={isCommenting}
        />

        <div className="comments-list">
          {comments.length === 0 ? (
            <div className="no-comments">
              <h3>No comments yet</h3>
              <p>
                Be the first person to join this discussion.
              </p>
            </div>
          ) : (
            comments.map((comment) => (
              <article
                className="comment-card"
                key={comment.id}
              >
                <p className="comment-date">
                  {new Date(
                    comment.created_at
                  ).toLocaleString()}
                </p>

                <p className="comment-content">
                  {comment.content}
                </p>
              </article>
            ))
          )}
        </div>
      </section>
    </main>
  );
}

export default PostDetailsPage;