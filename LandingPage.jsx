import React from "react";
import { Link } from "react-router-dom";

const LandingPage = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <section className="text-center mb-24 animate-in fade-in slide-in-from-bottom-4 duration-1000">
        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight">
          Detect Threats with{" "}
          <span className="gradient-text">Precision Intelligence</span>
        </h1>

        <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10">
          PhishShield AI uses advanced machine learning to analyze URLs in
          real-time, identifying malicious attempts before you click.
        </p>

        <div className="flex justify-center gap-4">
          <Link
            to="/auth"
            className="px-8 py-4 bg-blue-600 hover:bg-blue-500 rounded-2xl font-bold transition-all hover:scale-105 shadow-xl shadow-blue-500/20"
          >
            Start Free Scan
          </Link>

          <a
            href="#what-is-phishing"
            className="px-8 py-4 glass hover:bg-white/5 rounded-2xl font-bold transition"
          >
            Learn More
          </a>
        </div>
      </section>

      <section
        id="what-is-phishing"
        className="grid md:grid-cols-2 gap-12 items-center mb-32"
      >
        <div className="space-y-6">
          <h2 className="text-3xl font-bold">What is Phishing?</h2>

          <p className="text-gray-400 leading-relaxed">
            Phishing is a type of social engineering where attackers deceive
            users into revealing sensitive information like login credentials,
            credit card numbers, or personal data.
          </p>

          <p className="text-gray-400 leading-relaxed">
            They often use <strong>masquerading</strong>—impersonating a trusted
            entity (like your bank or Netflix) through emails, text messages, or
            spoofed websites.
          </p>

          <ul className="space-y-3">
            {[
              "Deceptive URLs that look similar to real ones",
              "Urgent calls to action (e.g., 'Your account is locked!')",
              "Requests for sensitive information",
              "Suspicious domain extensions or typos",
            ].map((item, idx) => (
              <li key={idx} className="flex items-center gap-3">
                <div className="w-5 h-5 bg-blue-500/20 rounded-full flex items-center justify-center text-blue-500">
                  ✓
                </div>
                <span className="text-gray-300">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-teal-400 rounded-3xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>

          <div className="relative bg-gray-900 rounded-3xl overflow-hidden border border-white/10 p-8 shadow-2xl">
            <div className="flex flex-col gap-4">
              <div className="h-4 w-3/4 bg-gray-800 rounded animate-pulse"></div>
              <div className="h-4 w-1/2 bg-gray-800 rounded animate-pulse"></div>

              <div className="h-32 w-full bg-gray-800/50 rounded-xl mt-4 border border-blue-500/30 flex items-center justify-center">
                <span className="text-blue-400 font-mono text-xs">
                  SUSPICIOUS_PAYLOAD_DETECTED
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 mt-4">
                <div className="h-8 bg-blue-900/40 rounded"></div>
                <div className="h-8 bg-blue-900/40 rounded"></div>
                <div className="h-8 bg-blue-900/40 rounded"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="grid md:grid-cols-3 gap-8 mb-24">
        {[
          {
            title: "Instant Analysis",
            desc: "Powered by Gemini AI, we analyze URLs across hundreds of security signals in milliseconds.",
            icon: "⚡",
          },
          {
            title: "Threat Reports",
            desc: "Get detailed reasoning on why a site is flagged, including domain history and structure.",
            icon: "📊",
          },
          {
            title: "Dark Web Sync",
            desc: "Cross-references with known phishing databases and latest zero-day vulnerabilities.",
            icon: "🌐",
          },
        ].map((feature, i) => (
          <div
            key={i}
            className="glass p-8 rounded-3xl hover:bg-white/5 transition border border-white/5 group"
          >
            <div className="text-4xl mb-6 group-hover:scale-110 transition duration-300">
              {feature.icon}
            </div>
            <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              {feature.desc}
            </p>
          </div>
        ))}
      </section>
    </div>
  );
};

export default LandingPage;
