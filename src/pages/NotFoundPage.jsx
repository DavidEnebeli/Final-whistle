import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <main className="page-container narrow-page">
      <section className="empty-state not-found">
        <p className="error-code">404</p>
        <h1>That page is offside.</h1>
        <p>
          The page you tried to visit does not exist or may have been moved.
        </p>

        <Link className="primary-button" to="/">
          Return home
        </Link>
      </section>
    </main>
  );
}

export default NotFoundPage;