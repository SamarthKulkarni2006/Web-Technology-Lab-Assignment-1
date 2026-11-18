export function SiteNav() {
  const path = window.location.pathname.toLowerCase();
  const isResume = path.endsWith("resume.html");
  const isBiodata = path.endsWith("biodata.html");

  return (
    <nav className="editorial-page-nav" aria-label="Portfolio navigation">
      <a className="page-nav-brand" href="./index.html">© Samarth A Kulkarni</a>
      <a href="./index.html">Home</a>
      <a href="./resume.html" aria-current={isResume ? "page" : undefined}>Resume</a>
      <a href="./biodata.html" aria-current={isBiodata ? "page" : undefined}>Bio-data</a>
    </nav>
  );
}
