
export const validateIBAN = (iban: string): boolean => iban.length === 34;

export const validateAmount = (amount: string): boolean =>
  parseFloat(amount) > 0;
