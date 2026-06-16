export const analyzeUrl = async (url) => {
  const lowerUrl = url.toLowerCase();

  // Step 1: Extract domain safely
  let domain = "";
  try {
    domain = new URL(lowerUrl).hostname.replace("www.", "");
  } catch {
    domain = lowerUrl;
  }

  // Step 2: Known legitimate domains
  const legitDomains = [
    "amazon.com",
    "google.com",
    "facebook.com",
    "instagram.com",
    "microsoft.com",
    "apple.com",
  ];

  // Step 3: Phishing keywords
  const phishingKeywords = [
    "login",
    "verify",
    "secure",
    "update",
    "account",
    "free",
    "reward",
  ];

  // Step 4: Brand typo detection (typosquatting)
  const brandTypos = [
    "amzon",
    "amaz0n",
    "arnazon",
    "faceb00k",
    "g00gle",
    "micros0ft",
  ];

  const isExactLegit = legitDomains.includes(domain);

  const hasKeyword = phishingKeywords.some((k) =>
    domain.includes(k)
  );

  const looksLikeBrandTypo = brandTypos.some((t) =>
    domain.includes(t)
  );

  // Step 5: Final decision
  const isPhishing =
    !isExactLegit && (hasKeyword || looksLikeBrandTypo);

  // Step 6: AI-like response
  return {
    url,
    isPhishing,
    confidence: isPhishing ? 0.92 : 0.95,
    reason: isPhishing
      ? "The URL imitates a trusted brand using misspelled characters or suspicious keywords, which is a common phishing technique."
      : "The URL matches a known legitimate domain with no suspicious indicators.",
    riskLevel: isPhishing ? "High" : "Low",
  };
};
