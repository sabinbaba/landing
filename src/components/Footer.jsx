const footerLinks = {
    product: [
      { name: "Features", href: "#features" },
      { name: "Pricing", href: "#" },
      { name: "Updates", href: "#" },
      { name: "Beta Program", href: "#" },
    ],
    support: [
      { name: "Help Center", href: "#" },
      { name: "Contact Us", href: "#" },
      { name: "Privacy Policy", href: "#" },
      { name: "Terms of Service", href: "#" },
    ],
    connect: [
      { name: "Twitter", href: "#" },
      { name: "LinkedIn", href: "#" },
      { name: "Instagram", href: "#" },
      { name: "Blog", href: "#" },
    ],
  }
  
  export default function Footer() {
    return (
      <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white py-16 lg:py-20 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary-500/50 to-transparent"></div>
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary-500/10 rounded-full filter blur-3xl animate-pulse-gentle"></div>
          <div
            className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-secondary-500/10 rounded-full filter blur-3xl animate-pulse-gentle"
            style={{ animationDelay: "2s" }}
          ></div>
        </div>
  
        <div className="container relative z-10">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {/* Brand */}
            <div className="sm:col-span-2 lg:col-span-1 animate-fade-in">
              <div className="flex items-center space-x-4 mb-6 group cursor-pointer">
                <div className="relative">
                  <img
                    src="/logo.png"
                    alt="LifeBalance Hub"
                    className="w-12 h-12 object-contain transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 brightness-0 invert"
                    onError={(e) => {
                      // Fallback to a simple colored circle if logo fails to load
                      e.target.style.display = "none"
                      e.target.nextElementSibling.style.display = "flex"
                    }}
                  />
                  {/* Fallback logo for footer */}
                  <div
                    className="w-12 h-12 bg-gradient-to-br from-primary-400 to-secondary-400 rounded-xl flex items-center justify-center text-white font-bold text-lg hidden transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3"
                    style={{ display: "none" }}
                  >
                    LB
                  </div>
                  <div className="absolute inset-0 bg-white/20 rounded-full blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl font-bold group-hover:text-primary-300 transition-colors duration-200">
                    LifeBalance Hub
                  </span>
                  <span className="text-sm text-gray-400">Life Domain Management</span>
                </div>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed max-w-sm mb-6">
                Empowering you to achieve the perfect work-life balance through smart technology and personalized
                insights.
              </p>
  
              {/* Social proof */}
              <div className="flex items-center space-x-4 text-sm">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse-gentle"></div>
                  <span className="text-gray-300">50K+ Active Users</span>
                </div>
              </div>
            </div>
  
            {/* Product Links */}
            <div className="animate-slide-up" style={{ animationDelay: "0.1s" }}>
              <h3 className="font-semibold mb-6 text-white text-lg">Product</h3>
              <ul className="space-y-4 text-sm text-gray-400">
                {footerLinks.product.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="hover:text-white transition-colors duration-200 hover:translate-x-1 transform inline-block group"
                    >
                      <span className="group-hover:text-primary-300">{link.name}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
  
            {/* Support Links */}
            <div className="animate-slide-up" style={{ animationDelay: "0.2s" }}>
              <h3 className="font-semibold mb-6 text-white text-lg">Support</h3>
              <ul className="space-y-4 text-sm text-gray-400">
                {footerLinks.support.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="hover:text-white transition-colors duration-200 hover:translate-x-1 transform inline-block group"
                    >
                      <span className="group-hover:text-primary-300">{link.name}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
  
            {/* Social Links */}
            <div className="animate-slide-up" style={{ animationDelay: "0.3s" }}>
              <h3 className="font-semibold mb-6 text-white text-lg">Connect</h3>
              <ul className="space-y-4 text-sm text-gray-400">
                {footerLinks.connect.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="hover:text-white transition-colors duration-200 hover:translate-x-1 transform inline-block group"
                    >
                      <span className="group-hover:text-primary-300">{link.name}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
  
          {/* Newsletter signup */}
          <div className="border-t border-gray-700 mt-12 pt-12 animate-fade-in" style={{ animationDelay: "0.4s" }}>
            <div className="max-w-md mx-auto text-center">
              <h4 className="text-lg font-semibold text-white mb-4">Stay Updated</h4>
              <p className="text-gray-400 text-sm mb-6">Get the latest updates and tips for better life balance</p>
              <div className="flex gap-3">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="glass text-white placeholder:text-gray-400 backdrop-blur-sm flex-1 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-all duration-200"
                />
                <button className="btn bg-primary-600 hover:bg-primary-700 text-white font-semibold px-6 py-3 rounded-xl shadow-glow">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
  
          {/* Copyright */}
          <div
            className="border-t border-gray-700 mt-12 pt-8 text-center text-sm text-gray-400 animate-fade-in"
            style={{ animationDelay: "0.5s" }}
          >
            <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
              <p>&copy; {new Date().getFullYear()} LifeBalance Hub. All rights reserved.</p>
              <div className="flex items-center space-x-6">
                <a href="#" className="hover:text-white transition-colors duration-200">
                  Privacy
                </a>
                <a href="#" className="hover:text-white transition-colors duration-200">
                  Terms
                </a>
                <a href="#" className="hover:text-white transition-colors duration-200">
                  Cookies
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    )
  }
  