/**
 * Validates an email address format
 * @param email The email address to validate
 * @returns boolean indicating if the email is valid
 */
export const validateEmail = (email: string): boolean => {
  // Basic email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
  // Check for basic format
  if (!emailRegex.test(email)) {
    return false;
  }
  
  // Additional checks could be added here, like checking for specific domains
  // for company emails (e.g., if email.endsWith('@yourcompany.com'))
  
  return true;
};