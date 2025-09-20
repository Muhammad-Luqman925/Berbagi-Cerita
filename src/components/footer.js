export default function Footer() {
  return `
    <footer class="footer">
      <div class="footer-container">
        <div class="footer-brand">
          <h3>Berbagi Cerita</h3>
          <p>Platform untuk berbagi kisah inspiratif dan pengalaman berharga.</p>
        </div>
        <div class="footer-links">
          <h4>Navigasi</h4>
          <ul>
            <li><a href="#/">Home</a></li>
            <li><a href="#/add">Tambah Cerita</a></li>
            <li><a href="#/login">Login</a></li>
            <li><a href="#/register">Daftar</a></li>
          </ul>
        </div>
        <div class="footer-contact">
          <h4>Kontak</h4>
          <p>Email: support@berbagicerita.com</p>
          <p>Ikuti kami:</p>
          <div class="socials">
            <a href="#">🌐</a>
            <a href="#">🐦</a>
            <a href="#">📘</a>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <p>&copy; 2025 Berbagi Cerita • All Rights Reserved</p>
      </div>
    </footer>
  `;
}
