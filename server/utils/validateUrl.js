/**
 * Validates and normalizes a given URL string.
 * @param {string} urlString 
 * @returns {{ valid: boolean, normalizedUrl: string|null, error: string|null }}
 */
function validateAndNormalizeUrl(urlString) {
  if (!urlString || typeof urlString !== 'string') {
    return { valid: false, normalizedUrl: null, error: 'URL string is required.' };
  }

  let trimmed = urlString.trim();

  // Prepend https:// if no protocol supplied
  if (!/^https?:\/\//i.test(trimmed)) {
    trimmed = 'https://' + trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    
    // Disallow invalid protocols
    if (!['http:', 'https:'].includes(parsed.protocol)) {
      return { valid: false, normalizedUrl: null, error: 'Only HTTP and HTTPS protocols are supported.' };
    }

    // Basic domain check
    if (!parsed.hostname || !parsed.hostname.includes('.')) {
      // Allow localhost for testing
      if (parsed.hostname !== 'localhost') {
        return { valid: false, normalizedUrl: null, error: 'Please enter a valid domain name (e.g. example.com).' };
      }
    }

    return { valid: true, normalizedUrl: parsed.toString(), error: null };
  } catch (err) {
    return { valid: false, normalizedUrl: null, error: 'Invalid URL format.' };
  }
}

module.exports = { validateAndNormalizeUrl };
