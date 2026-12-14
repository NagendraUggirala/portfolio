export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <span>© {year} Nagendra Uggirala · Built in Hyderabad</span>
      <span>
        <a href="/privacy-policy">Privacy Policy</a>
        {" · "}
        <a href="mailto:nagendrauggirala@gmail.com">nagendrauggirala@gmail.com</a>
      </span>
    </footer>
  );
}
