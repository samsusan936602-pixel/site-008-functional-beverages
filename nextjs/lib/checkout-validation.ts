export function validateCheckoutStep(step: number, values: Record<string, string>): boolean {
  const present = (key: string) => Boolean(values[key]?.trim());
  if (step === 1) return present('firstName') && present('lastName') && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email?.trim() ?? '');
  if (step === 2) return ['street', 'city', 'state'].every(present) && /^\d{5}(-\d{4})?$/.test(values.zip?.trim() ?? '');
  return false;
}
