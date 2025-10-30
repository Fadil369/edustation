// Validation utility functions

/**
 * Validate email address
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

/**
 * Validate password strength
 */
export function isStrongPassword(password: string): boolean {
  // At least 8 characters, one uppercase, one lowercase, one number
  return (
    password.length >= 8 &&
    /[A-Z]/.test(password) &&
    /[a-z]/.test(password) &&
    /[0-9]/.test(password)
  )
}

/**
 * Validate grade score (0-100)
 */
export function isValidGrade(score: number): boolean {
  return score >= 0 && score <= 100
}

/**
 * Validate phone number (Saudi format)
 */
export function isValidSaudiPhone(phone: string): boolean {
  // Format: +966XXXXXXXXX or 05XXXXXXXX
  const phoneRegex = /^(\+966|05)[0-9]{8}$/
  return phoneRegex.test(phone.replace(/\s/g, ''))
}

/**
 * Sanitize HTML to prevent XSS
 */
export function sanitizeHTML(html: string): string {
  const div = document.createElement('div')
  div.textContent = html
  return div.innerHTML
}

/**
 * Check if string contains profanity (basic check)
 */
export function containsProfanity(text: string): boolean {
  // TODO: Implement comprehensive profanity filter
  const profanityList = ['badword1', 'badword2'] // Placeholder
  const lowerText = text.toLowerCase()
  return profanityList.some(word => lowerText.includes(word))
}
