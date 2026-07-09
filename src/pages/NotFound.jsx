import { Link } from "react-router-dom";
import "./NotFound.css";

function NotFound() {
  return (
    <main className="not-found-page">
      <h1>404</h1>
      <p>The page you are looking for does not exist.</p>
      <Link to="/" className="not-found-link">
        Go back home
      </Link>
    </main>
  );
}

export default NotFound;
