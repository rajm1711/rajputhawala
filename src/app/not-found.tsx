import Link from "next/link";
export default function NotFound() {
  return (
    <div className="container not-found">
      <h1>
        This page took
        <br />
        <em>a wrong turn.</em>
      </h1>
      <p>
        The page you’re looking for isn’t here. You can explore my work or head
        back to the homepage.
      </p>
      <Link className="button" href="/">
        Back to home
      </Link>{" "}
      <Link className="text-link" href="/projects">
        Explore projects
      </Link>
    </div>
  );
}
