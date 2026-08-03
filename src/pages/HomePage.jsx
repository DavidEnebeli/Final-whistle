import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../lib/supabaseClient";

function HomePage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("newest");

  useEffect(() => {
    async function fetchPosts() {
      try {
        setLoading(true);
        setErrorMessage("");

        const { data, error } = await supabase
          .from("posts")
          .select("*")
          .order("created_at", { ascending: false });

        if (error) {
          throw error;
        }

        setPosts(data ?? []);
      } catch (error) {
        console.error("Unable to fetch posts:", error);
        setErrorMessage("We could not load the discussions.");
      } finally {
        setLoading(false);
      }
    }

    fetchPosts();
  }, []);

  const filteredAndSortedPosts = posts
  .filter((post) =>
    post.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  )
  .sort((a, b) => {
    if (sortBy === "upvotes") {
      return b.upvotes - a.upvotes;
    }

    return new Date(b.created_at) - new Date(a.created_at);
  });

  return (
    <main className="page-container">
      <section className="hero">
        <p className="eyebrow">The conversation starts here</p>

        <h1>Where football opinions go into extra time.</h1>

        <p className="hero-description">
          Share match reactions, transfer opinions, tactical breakdowns,
          and debates with football fans around the world.
        </p>
      </section>

      <section className="content-section">
      <div className="section-heading">
  <div>
    <p className="eyebrow">Community feed</p>
    <h2>Latest discussions</h2>
  </div>
</div>

<div className="feed-controls">
  <div className="search-control">
    <label htmlFor="search">
      Search posts
    </label>

    <input
      id="search"
      type="search"
      value={searchTerm}
      onChange={(event) =>
        setSearchTerm(event.target.value)
      }
      placeholder="Search by title..."
    />
  </div>

  <div className="sort-control">
    <span>Sort by</span>

    <div className="sort-buttons">
      <button
        type="button"
        className={
          sortBy === "newest"
            ? "sort-button active"
            : "sort-button"
        }
        onClick={() => setSortBy("newest")}
      >
        Newest
      </button>

      <button
        type="button"
        className={
          sortBy === "upvotes"
            ? "sort-button active"
            : "sort-button"
        }
        onClick={() => setSortBy("upvotes")}
      >
        Most Upvoted
      </button>
    </div>
  </div>
</div>
{loading && (
  <div className="empty-state">
    <h3>Loading discussions...</h3>
  </div>
)}

{!loading && errorMessage && (
  <div className="empty-state">
    <h3>Something went wrong</h3>
    <p>{errorMessage}</p>
  </div>
)}

{!loading && !errorMessage && posts.length === 0 && (
  <div className="empty-state">
    <h3>No posts yet</h3>
    <p>
      Be the first person to start a football discussion.
    </p>
  </div>
)}

{!loading &&
  !errorMessage &&
  posts.length > 0 &&
  filteredAndSortedPosts.length === 0 && (
    <div className="empty-state">
      <h3>No matching posts</h3>
      <p>Try searching for a different title.</p>
    </div>
  )}

{!loading &&
  !errorMessage &&
  filteredAndSortedPosts.length > 0 && (
    <div className="post-list">
      {filteredAndSortedPosts.map((post) => (
        <Link
          className="post-card"
          to={`/posts/${post.id}`}
          key={post.id}
        >
          <article>
            <p className="post-meta">
              {new Date(post.created_at).toLocaleString()}
            </p>

            <span className="post-category">
              {post.category}
            </span>

            <h3>{post.title}</h3>

            <p className="post-upvotes">
              {post.upvotes}{" "}
              {post.upvotes === 1
                ? "upvote"
                : "upvotes"}
            </p>
          </article>
        </Link>
      ))}
    </div>
  )}
      </section>
    </main>
  );
}

export default HomePage;