const navItems = [
  { label: "Home", href: "#/home", match: ["/", "/home"] },
  { label: "Products", href: "#/products", match: ["/products"] },
  { label: "About Us", href: "#/about", match: ["/about"] },
  { label: "Contact Us", href: "#/contact", match: ["/contact"] },
  { label: "Admin", href: "#/admin", match: ["/admin"] }
];

function Header({ route }) {
  return (
    <header className="site-header">
      <div className="nav-shell">
        <a className="brand" href="#/home" aria-label="Shoreline home">
          <span className="material-symbols-outlined">waves</span>
          <span>Shoreline</span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map((item) => {
            const active =
              item.match.includes(route) ||
              (item.label === "Products" && route.startsWith("/products/"));
            return (
              <a className={active ? "nav-link active" : "nav-link"} href={item.href} key={item.href}>
                {item.label}
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}

export default Header;
