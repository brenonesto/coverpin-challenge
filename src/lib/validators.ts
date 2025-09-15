export function isValidEmail(email: string): boolean {
  // Simple RFC 5322-compliant-ish regex suitable for UI validation
  const emailRegex =
    /^(?:[a-zA-Z0-9_'^&\+\-])+(?:\.(?:[a-zA-Z0-9_'^&\+\-])+)*@(?:(?:[a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}|\[(?:\d{1,3}\.){3}\d{1,3}\])$/;
  return emailRegex.test(email.trim());
}
