export const formatPhoneNumber = (value: string): string => {
  // Remove all non-digits
  const digits = value.replace(/\D/g, '');
  
  // Apply mask: 0XXX XXX XXX
  if (digits.length === 0) return '';
  if (digits.length <= 1) return digits;
  if (digits.length <= 4) return `${digits.slice(0, 1)}${digits.slice(1)}`;
  if (digits.length <= 7) return `${digits.slice(0, 1)}${digits.slice(1, 4)} ${digits.slice(4)}`;
  return `${digits.slice(0, 1)}${digits.slice(1, 4)} ${digits.slice(4, 7)} ${digits.slice(7, 10)}`;
};

export const validatePhoneNumber = (phone: string): boolean => {
  const digits = phone.replace(/\D/g, '');
  return digits.length === 10 && digits.startsWith('0');
};