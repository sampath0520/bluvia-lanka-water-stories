export type QuoteErrors = Record<string, string>;
export function validateQuote(data: FormData): QuoteErrors {
  const errors: QuoteErrors = {};
  for (const key of ['name', 'phone', 'location', 'customerType', 'message']) {
    if (!String(data.get(key) || '').trim()) errors[key] = `Please enter your ${key === 'customerType' ? 'customer type' : key}.`;
  }
  const phone = String(data.get('phone') || '').trim();
  if (phone && !/^\+?[\d\s-]{9,16}$/.test(phone)) errors['phone'] = 'Enter a valid Sri Lankan or international phone number.';
  const email = String(data.get('email') || '').trim();
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors['email'] = 'Enter a valid email address.';
  if (data.get('consent') !== 'on') errors['consent'] = 'Please consent to being contacted about this request.';
  return errors;
}
export function prepareQuote(data: FormData): string | null {
  if (Object.keys(validateQuote(data)).length) return null;
  const message = [
    'Hello Natural Lanka Water Solutions, I would like to request a consultation.',
    `Name: ${data.get('name')}`, `Phone: ${data.get('phone')}`,
    data.get('email') ? `Email: ${data.get('email')}` : '',
    `Location: ${data.get('location')}`, `Customer type: ${data.get('customerType')}`,
    data.get('capacity') ? `Required capacity: ${data.get('capacity')}` : '',
    `Requirements: ${data.get('message')}`,
  ].filter(Boolean).join('\n');
  return `https://wa.me/94706202320?text=${encodeURIComponent(message)}`;
}
