export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <p>© {year} VELMAX Agritech LTD. All rights reserved.</p>
      <div className="footer-links">
        <a href="/terms">Terms</a>
        <a href="/privacy">Privacy</a>
        <a href="mailto:info@velmaxagritech.com">Contact</a>
      </div>
    </footer>
  );
}
