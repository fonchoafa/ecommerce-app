export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer">
        <span>© {new Date().getFullYear()} Fieldnote Goods</span>
        <span>Built with React, Redux Toolkit &amp; React Router</span>
      </div>
    </footer>
  );
}
