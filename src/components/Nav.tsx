"use client";
import Link from "next/link";
import { useState } from "react";

export function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link href="/" className="logo">
          VELMAX
        </Link>
        <button className="menu-toggle" onClick={() => setOpen(!open)}>
          ☰
        </button>
        <div className={`menu ${open ? "open" : ""}`}>
          <a href="#how">How It Works</a>
          <a href="#values">Why Velmax</a>
          <a href="#faq">FAQ</a>
          <a href="#wishlist" className="btn-accent">
            Join Wishlist
          </a>
        </div>
      </div>
    </nav>
  );
}
