import React, { useState } from "react";

const DashboardPage = ({ user, onNewScan }) => {
  const [urlInput, setUrlInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  /* ---------------- 1. UTILITY: LEVENSHTEIN DISTANCE ---------------- */
  // Calculates difference between two words (e.g., 'google' vs 'gogle' = 1)
  const levenshtein = (a, b) => {
    const dp = Array.from({ length: a.length + 1 }, () =>
      Array(b.length + 1).fill(0)
    );
    for (let i = 0; i <= a.length; i++) dp[i][0] = i;
    for (let j = 0; j <= b.length; j++) dp[0][j] = j;

    for (let i = 1; i <= a.length; i++) {
      for (let j = 1; j <= b.length; j++) {
        if (a[i - 1] === b[j - 1]) {
          dp[i][j] = dp[i - 1][j - 1];
        } else {
          dp[i][j] = 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
        }
      }
    }
    return dp[a.length][b.length];
  };

  /* ---------------- 2. LOGIC: URL VALIDATION ---------------- */
  const isValidUrl = (url) => {
    try {
      const urlToCheck = url.startsWith("http") ? url : `https://${url}`;
      const parsed = new URL(urlToCheck);
      return parsed.hostname.includes(".");
    } catch {
      return false;
    }
  };

  /* ---------------- 3. CORE LOGIC: ADVANCED PHISHING ENGINE ---------------- */
  const analyzeUrlClientSide = (rawUrl) => {
    // Ensure protocol exists for parsing
    const urlStr = rawUrl.startsWith("http") ? rawUrl : `https://${rawUrl}`;
    let score = 0;
    let reasons = [];
    
    try {
      const urlObj = new URL(urlStr);
      const hostname = urlObj.hostname.toLowerCase();
      const protocol = urlObj.protocol;

      // 1. Clean the domain (remove www. and TLD)
      // Ex: www.g0ogle.com -> full: g0ogle.com, body: g0ogle, tld: com
      const cleanHost = hostname.replace('www.', '');
      const parts = cleanHost.split('.');
      const tld = parts[parts.length - 1];
      const domainBody = parts[0]; // The main name part

      // --- BRAND PROTECTION LIST (Global & Indian) ---
      const trustedBrands = [
        "google", "facebook", "amazon", "apple", "paypal", "netflix", "microsoft", 
        "instagram", "linkedin", "twitter", "whatsapp", "youtube", "adobe",
        "hdfcbank", "icicibank", "sbi", "onlinesbi", "axisbank", "paytm", "phonepe",
        "flipkart", "zomato", "swiggy", "irctc", "bseindia", "nseindia"
      ];

      // --- CHECK A: IP ADDRESS ---
      const isIP = /^(\d{1,3}\.){3}\d{1,3}$/.test(hostname);
      if (isIP) {
        score += 90;
        reasons.push("Host is an IP address (Highly Suspicious)");
      }

      // --- CHECK B: TYPOSQUATTING (Spelling Errors) ---
      let typoFound = false;
      
      // If the domain is exactly in our trusted list, it is safe (score reduction)
      if (trustedBrands.includes(domainBody)) {
          score -= 20; 
      } else {
          // Check if it LOOKS like a trusted brand
          trustedBrands.forEach(brand => {
            const distance = levenshtein(domainBody, brand);
            // Distance 1 or 2 means very close (e.g., 'gogle', 'facebok')
            if (distance > 0 && distance <= 2) {
                score += 85;
                typoFound = true;
                reasons.push(`Fake site detected! Imitating '${brand}'`);
            }
          });
      }

      // --- CHECK C: HOMOGLYPHS (Visual Tricks) ---
      // Replacing 'o' with '0', 'l' with '1', 'i' with '1'
      if (!typoFound) {
          if (domainBody.includes('0') || domainBody.includes('1')) {
              trustedBrands.forEach(brand => {
                  const normalized = domainBody
                    .replace(/0/g, 'o')
                    .replace(/1/g, 'l') // check 1 as l
                    .replace(/1/g, 'i'); // check 1 as i
                  
                  if (normalized === brand) {
                      score += 90;
                      reasons.push(`Visual trick detected (Numbers as letters)! Imitating '${brand}'`);
                  }
              });
          }
      }

      // --- CHECK D: SUSPICIOUS TLDs ---
      const suspiciousTLDs = ['xyz', 'top', 'club', 'info', 'tk', 'online', 'site', 'live', 'shop'];
      if (suspiciousTLDs.includes(tld)) {
        score += 30;
        reasons.push(`Uses cheap/suspicious domain ending (.${tld})`);
      }

      // --- CHECK E: PROTOCOL & KEYWORDS ---
      const sensitiveKeywords = ["login", "signin", "bank", "account", "update", "verify", "secure", "confirm", "wallet"];
      const hasKeyword = sensitiveKeywords.some(w => urlStr.includes(w));

      if (protocol === 'http:') {
          score += 25;
          if (hasKeyword) {
              score += 40; // HTTP + Login = Critical
              reasons.push("Not Secure (HTTP) requesting sensitive info");
          } else {
              reasons.push("Connection is not secure (HTTP)");
          }
      } else if (hasKeyword) {
          // HTTPS + Keyword is normal, but if combined with other flags, it's bad
          if (score > 20) {
              score += 20;
              reasons.push("Suspicious link asking for login/verification");
          }
      }

      // --- CHECK F: HYPHENS ---
      // Ex: secure-login-verify-sbi.com
      const hyphenCount = (hostname.match(/-/g) || []).length;
      if (hyphenCount > 2) {
          score += 30;
          reasons.push("Excessive use of hyphens");
      }

    } catch (e) {
      console.error("Parsing error", e);
      return { score: 0, reasons: ["Invalid URL structure"] };
    }

    // Cap score at 100
    return { score: Math.min(score, 100), reasons };
  };

  /* ---------------- 4. HANDLER: EXECUTE SCAN ---------------- */
  const handleScan = (e) => {
    e.preventDefault();
    if (!urlInput) return;

    if (!isValidUrl(urlInput)) {
      alert("❌ Invalid URL format. Try: https://google.com");
      return;
    }

    setLoading(true);
    setResult(null);

    // Simulate scanning delay for effect
    setTimeout(() => {
      const { score, reasons } = analyzeUrlClientSide(urlInput);

      // --- DETERMINE VERDICT ---
      const isPhishing = score >= 50;
      
      let riskLevelText = "Low";
      let riskColorClass = "text-emerald-400";
      let containerClass = "border-emerald-500/30 bg-emerald-900/10";
      
      if (score >= 80) {
        riskLevelText = "Critical";
        riskColorClass = "text-red-500";
        containerClass = "border-red-500/30 bg-red-900/10";
      } else if (score >= 50) {
        riskLevelText = "High";
        riskColorClass = "text-orange-400";
        containerClass = "border-orange-500/30 bg-orange-900/10";
      } else if (score >= 20) {
        riskLevelText = "Moderate";
        riskColorClass = "text-yellow-400";
        containerClass = "border-yellow-500/30 bg-yellow-900/10";
      }

      // Pick the most important reason
      const mainReason = reasons.length > 0 
        ? reasons[0] 
        : "Standard URL patterns detected.";

      const finalResult = {
        isPhishing,
        riskLevel: riskLevelText,
        riskColor: riskColorClass,
        containerClass,
        reason: mainReason,
        score,
        confidence: isPhishing ? 90 + Math.random() * 5 : 95, // Simulated confidence
      };

      setResult(finalResult);

      // Trigger callback if parent component needs it
      onNewScan?.({
        id: Date.now(),
        url: urlInput,
        timestamp: Date.now(),
        summary: mainReason,
        threatLevel: isPhishing ? "DANGEROUS" : "SAFE",
      });

      setLoading(false);
    }, 1200);
  };

  /* ---------------- 5. UI RENDER ---------------- */
  return (
    <div
      className={`min-h-screen transition-colors duration-1000 ${
        result?.isPhishing
          ? "bg-red-950/30"
          : result
          ? "bg-emerald-950/30"
          : "bg-gray-950"
      }`}
    >
      <div className="max-w-5xl mx-auto px-6 py-12 font-sans">
        {/* HEADER */}
        <header className="mb-12">
          <h1 className="text-3xl font-bold mb-2 text-white tracking-wide">Threat Dashboard</h1>
          <p className="text-gray-400">Secure Analysis Engine • Active</p>
        </header>

        {/* INPUT FORM */}
        <div className="bg-gray-900/50 p-1 rounded-3xl border border-gray-800 shadow-2xl mb-12">
          <form onSubmit={handleScan} className="relative">
            <input
              type="text"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              className="w-full bg-transparent text-white text-lg px-8 py-6 rounded-3xl focus:outline-none placeholder-gray-600"
              placeholder="Paste URL to analyze (e.g., http://my-bank-verify.xyz)"
            />
            <button
              type="submit"
              disabled={loading}
              className={`absolute right-2 top-2 bottom-2 px-8 rounded-2xl font-bold text-white transition-all duration-300 ${
                loading
                  ? "bg-gray-700 cursor-not-allowed"
                  : "bg-blue-600 hover:bg-blue-500 shadow-lg hover:shadow-blue-500/50"
              }`}
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"></span>
                  Scanning
                </span>
              ) : (
                "Scan URL"
              )}
            </button>
          </form>
        </div>

        {/* RESULTS SECTION */}
        {result && (
          <div className={`p-8 rounded-3xl border backdrop-blur-sm animate-fade-in-up ${result.containerClass}`}>
            <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
              
              {/* Icon */}
              <div className={`p-4 rounded-full ${result.isPhishing ? 'bg-red-500/20 text-red-400' : 'bg-emerald-500/20 text-emerald-400'}`}>
                {result.isPhishing ? (
                    <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
                ) : (
                    <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                )}
              </div>

              {/* Text Info */}
              <div className="flex-1">
                <h2 className={`text-2xl font-bold mb-1 ${result.isPhishing ? "text-red-400" : "text-emerald-400"}`}>
                  {result.isPhishing ? "Phishing Threat Detected" : "Likely Legitimate Website"}
                </h2>
                <p className="text-gray-300 text-lg">
                  {result.reason}
                </p>
              </div>

              {/* Stats Box */}
              <div className="bg-black/20 p-4 rounded-xl min-w-[150px]">
                <div className="text-sm text-gray-400 mb-1">Risk Level</div>
                <div className={`text-xl font-bold ${result.riskColor}`}>
                  {result.riskLevel}
                </div>
                <div className="w-full bg-gray-700 h-1.5 mt-2 rounded-full overflow-hidden">
                  <div 
                    className={`h-full ${result.isPhishing ? 'bg-red-500' : 'bg-emerald-500'}`} 
                    style={{ width: `${result.score}%` }}
                  ></div>
                </div>
              </div>

            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardPage;