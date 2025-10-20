"use client";
import Link from "next/link";
import { useState } from "react";
import clsx from "clsx";
import { Button } from "./ui/Button";

export function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 z-50 w-full bg-white/80 backdrop-blur border-b border-gray-100">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="font-bold text-xl text-velmax-primary">
          VELMAX
        </Link>
        <div className="hidden md:flex gap-6 items-center">
          <a href="#how" className="hover:text-velmax-accent">
            How It Works
          </a>
          <a href="#values" className="hover:text-velmax-accent">
            Why Velmax
          </a>
          <a href="#faq" className="hover:text-velmax-accent">
            FAQ
          </a>
          <Button
            size="sm"
            variant="primary"
            onClick={() => {
              document
                .getElementById("wishlist")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Join Wishlist
          </Button>
        </div>
        <button
          className="md:hidden text-velmax-primary"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          ☰
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <a href="#how" className="block px-6 py-3 border-b hover:bg-gray-50">
            How It Works
          </a>
          <a
            href="#values"
            className="block px-6 py-3 border-b hover:bg-gray-50"
          >
            Why Velmax
          </a>
          <a href="#faq" className="block px-6 py-3 border-b hover:bg-gray-50">
            FAQ
          </a>
          <Button
            size="sm"
            className="m-4 w-[calc(100%-2rem)]"
            onClick={() => {
              setOpen(false);
              document
                .getElementById("wishlist")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Join Wishlist
          </Button>
        </div>
      )}
    </nav>
  );
}
