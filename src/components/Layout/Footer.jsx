export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <h3>Alebel Fetene</h3>
          <p>
            Software engineer building practical, scalable web products with a strong focus on
            usability and execution.
          </p>
        </div>

        <div>
          <h4>Contact</h4>
          <div className="footer-contact-list">
            <p>Email: alebelfetene12@gmail.com</p>
            <p>Phone: +251962514217</p>
            <p>Location: Addis Ababa, Ethiopia</p>
          </div>
        </div>

        <div>
          <h4>Social</h4>
          <div className="footer-social">
            <a href="https://github.com/alebelfetene" target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/alebel-fetene"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
            <a href="https://twitter.com/alebelfetene" target="_blank" rel="noreferrer">
              Twitter
            </a>
            <a href="https://t.me/alebelfetene" target="_blank" rel="noreferrer">
              Telegram
            </a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        {new Date().getFullYear()} Alebel Fetene. All rights reserved.
      </div>
    </footer>
  )
}
