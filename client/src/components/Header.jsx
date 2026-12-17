import { Boxes } from "lucide-react";
import { Link, NavLink, useNavigate } from "react-router-dom";

export default function Header() {
  const navigate = useNavigate();

  function handleRfqClick(e) {
    e.preventDefault();
    if (window.location.pathname === "/") {
      document.getElementById("rfq-list")?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    navigate("/");
    setTimeout(() => document.getElementById("rfq-list")?.scrollIntoView({ behavior: "smooth" }), 50);
  }

  return (
    <header className="topbar">
      <Link to="/" className="brand">
        <span className="brand-mark"><Boxes size={21} /></span>
        <span>
          kypson<span className="brand-dot">.</span>
          <small>MINI RFQ DESK</small>
        </span>
      </Link>
      <nav>
        <NavLink to="/" end>Products</NavLink>
        <a href="/#rfq-list" onClick={handleRfqClick}>RFQ requests</a>
      </nav>
      <div className="top-status">
        <span className="status-dot" /> Procurement workspace
      </div>
    </header>
  );
}
