import { useEffect, useState } from "react";
import "./App.css";
import Navbar from "./components/navbar.jsx";
import Sidebar from "./components/sidebar.jsx";
import Content from "./components/content.jsx"

function App() {
  const [open, setOpen] = useState(false);
  const [page, setPage] = useState("home")

  return (
    <>
      <Navbar setOpen={setOpen} setPage={setPage}/>
      <Sidebar open={open} setOpen={setOpen} setPage={setPage} />
      <div
        className="content"
        style={{
          marginLeft: open ? "350px" : "0px",
          width: open ? "calc(100vw - 350px)" : "100vw",
        }}
      >
        <Content page={page}/>
      </div>
    </>
  );
}

export default App;
