"use client";

import { Mail, Linkedin, Facebook, Instagram, ArrowUp } from "lucide-react";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative py-16 px-4 border-t border-white/10 bg-black/20 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-3">
              LEARN BY DOING
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              AI-powered career training that bridges the skills gap for
              students and young professionals.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 flex items-center justify-center transition-all duration-200"
              >
                <Linkedin className="w-4 h-4 text-gray-400" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 flex items-center justify-center transition-all duration-200"
              >
                <Facebook className="w-4 h-4 text-gray-400" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 flex items-center justify-center transition-all duration-200"
              >
                <Instagram className="w-4 h-4 text-gray-400" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { label: "About Us", id: "problem" },
                { label: "Features", id: "features" },
                { label: "AI Coach", id: "ai-coach" },
                { label: "Skills Quiz", id: "quiz" },
                { label: "Resources", id: "resources" },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="text-gray-400 text-sm hover:text-blue-400 transition-colors duration-200"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-white font-bold mb-4">Resources</h4>
            <ul className="space-y-2">
              {[
                "CV Template",
                "Interview Checklist",
                "Career Roadmap",
                "Teamwork Guide",
                "Communication Guide",
              ].map((item) => (
                <li key={item}>
                  <button
                    onClick={() => scrollToSection("resources")}
                    className="text-gray-400 text-sm hover:text-blue-400 transition-colors duration-200"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <Mail className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" />
                <a
                  href="mailto:thunderbolt26@gmail.com"
                  className="text-gray-400 text-sm hover:text-blue-400 transition-colors duration-200"
                >
                  thunderbolt26@gmail.com
                </a>
              </li>
              <li className="text-gray-400 text-sm leading-relaxed">
                <p className="font-semibold text-white mb-1">Office Hours:</p>
                Mon - Fri: 9:00 AM - 6:00 PM
                <br />
                Sat: 10:00 AM - 4:00 PM
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm text-center md:text-left">
            © 2026 LEARN BY DOING. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <button
              onClick={() => alert("Privacy Policy coming soon")}
              className="text-gray-500 text-sm hover:text-blue-400 transition-colors duration-200"
            >
              Privacy Policy
            </button>
            <button
              onClick={() => alert("Terms of Service coming soon")}
              className="text-gray-500 text-sm hover:text-blue-400 transition-colors duration-200"
            >
              Terms of Service
            </button>
          </div>
        </div>
      </div>

      {/* Scroll to top button */}
      <button
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 w-12 h-12 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-110 z-50"
        aria-label="Scroll to top"
      >
        <ArrowUp className="w-5 h-5 text-white" />
      </button>
    </footer>
  );
}
