"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link href="/" className="logo">
          <Image
            src="/assets/Logo.jpg"
            alt="VELMAX Agritech Logo"
            width={150}
            height={60}
            className="logo-img"
            priority
          />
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
