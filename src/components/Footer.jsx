export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-blue-500 to-purple-500 text-gray-300 mt-12 py-8">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">SNS</h2>
          <p className="text-sm leading-relaxed text-green-100">
            A modern social platform where friends connect, share, and grow together.
          </p>
          <p className="mt-4 text-sm text-gray-100">
            © {new Date().getFullYear()} SNS Network. All rights reserved.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-black mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-red-400">About Us</a></li>
            <li><a href="#" className="hover:text-red-400">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-red-400">Terms of Service</a></li>
            <li><a href="#" className="hover:text-red-400">Contact Us</a></li>
          </ul>
        </div>

        {/* Social Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Follow Us</h3>
          <div className="flex gap-4 text-xl">
            <a
              href="https://facebook.com"
              target="_blank"
              className="hover:text-blue-500 transition-colors"
            >
              <i className="fab fa-facebook"></i>
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              className="hover:text-sky-400 transition-colors"
            >
              <i className="fab fa-twitter"></i>
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              className="hover:text-pink-500 transition-colors"
            >
              <i className="fab fa-instagram"></i>
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              className="hover:text-blue-400 transition-colors"
            >
              <i className="fab fa-linkedin"></i>
            </a>
            <a
            href="https.//instagram.com">
              
              <i className="fab fa-instagram"></i>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
