import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <main className="content">
      <h2>404 - Not Found</h2>
      <p>That page doesn’t exist.</p>
      <Link to="/">Go back Home</Link>
    </main>
  );
}