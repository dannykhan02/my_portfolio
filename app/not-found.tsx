export default function NotFound() {
  return (
    <main className="hero">
      <div className="wrap">
        <div className="board" style={{ maxWidth: 640 }}>
          <p className="dep-year" style={{ fontSize: "3rem" }}>404</p>
          <h1 style={{ fontSize: "2rem", margin: "0.5rem 0 1rem" }}>This page has left the station.</h1>
          <a className="btn btn-primary" href="/">Go to the home page</a>
        </div>
      </div>
    </main>
  );
}
