const footerLinks = {
  Explore: [
    ['Work', '#work'],
    ['Services', '#services'],
    ['AI systems', '#ai'],
  ],
  Company: [
    ['About', '#about'],
    ['Process', '#process'],
    ['Start a project', '#contact'],
  ],
  Contact: [
    ['Project enquiry', '#contact'],
    ['Website audit', '#contact'],
    ['Collaborate', '#contact'],
  ],
};

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            BS<span>i</span>
            <br />
            INNOVATION<p>Turning Ideas Into Innovation</p>
          </div>
          {Object.entries(footerLinks).map(([title, links]) => (
            <div className="footer-column" key={title}>
              <h3>{title}</h3>
              {links.map(([label, href]) => (
                <a key={label} href={href}>
                  {label}
                </a>
              ))}
            </div>
          ))}
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} BSi Innovation</span>
          <span>Digital systems for the next move.</span>
        </div>
      </div>
    </footer>
  );
}
