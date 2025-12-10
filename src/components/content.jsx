export default function Content({ page }) {

  if (page === "home") {
    return <h1>Home Page</h1>;
  }

  if (page === "about") {
    return <h1>About Page</h1>;
  }

  if (page === "contact") {
    return <h1>Contact Page</h1>;
  }

  if (page === "blog") {
    return <h1>Blog Page</h1>;
  }

  if (page === "careers") {
    return <h1>Careers Page</h1>;
  }

  return <h1>404: Page not found</h1>;
}
