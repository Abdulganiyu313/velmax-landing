export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-velmax-primary text-white py-10 text-center">
      <p className="text-sm">
        © {year} VELMAX Agritech LTD. All rights reserved.
      </p>
      <div className="flex justify-center gap-6 mt-4 text-sm">
        <a href="/terms" className="hover:underline">
          Terms
        </a>
        <a href="/privacy" className="hover:underline">
          Privacy
        </a>
        <a href="mailto:hello@velmaxagritech.com" className="hover:underline">
          Contact
        </a>
      </div>
    </footer>
  );
}
