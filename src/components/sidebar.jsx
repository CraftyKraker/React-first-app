import "./sidebar.css";

export default function Sidebar({ open , setOpen , setPage}) {
  return (
    <div
      className="sidebar"
      style={{ transform: open ? "translateX(0)" : "translateX(-350px)" }}
    >
      <div className="sidebar-top">
        <div className="sidebar-name">Blank Space</div>
        <i
          className="fas fa-times"
          id="sidebar-icon"
          onClick={() => setOpen(false)}
        />
      </div>
      <div className="sidebar-bottom">
        <div className="sidebar-links">
          <a href="#" className="sidebar-link" onClick={() => {setPage("home") ; setOpen(false)}}>
            Home
          </a>
          <a href="#" className="sidebar-link" onClick={() => {setPage("about") ; setOpen(false)}}>
            About
          </a>
          <a href="#" className="sidebar-link" onClick={() => {setPage("contact") ; setOpen(false)}}>
            Contact
          </a>
          <a href="#" className="sidebar-link" onClick={() => {setPage("blog") ; setOpen(false)}}>
            Blog
          </a>
          <a href="#" className="sidebar-link" onClick={() => {setPage("careers") ; setOpen(false)}}>
            Careers
          </a>
        </div>
      </div>
    </div>
  );
}
