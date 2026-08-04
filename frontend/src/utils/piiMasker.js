// PII (Personally Identifiable Information) Redactor Function
export const maskPII = (text) => {
  if (!text) return "";

  let maskedText = text;

  // Credit Card Numbers (13-19 digits)
  maskedText = maskedText.replace(
    /\b(?:\d[ -]*?){13,19}\b/g,
    "[REDACTED_CARD]"
  );

  // Email Addresses
  maskedText = maskedText.replace(
    /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g,
    "[REDACTED_EMAIL]"
  );

  // Phone Numbers (10-14 digits or formatted)
  maskedText = maskedText.replace(
    /(?:\+?88)?01[3-9]\d{8}|\b\d{3}[-.]?\d{3}[-.]?\d{4}\b/g,
    "[REDACTED_PHONE]"
  );

  // Password keywords
  maskedText = maskedText.replace(
    /(password|pin|otp)\s*(is|=|:)\s*([a-zA-Z0-9!@#$%^&*]+)/gi,
    "$1 $2 [REDACTED_SENSITIVE]"
  );

  return maskedText;
};