// Email validation
export const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Swedish phone number validation (accepts various formats)
export const phonePattern = /^(\+46|0)[0-9]{6,12}$/

// Swedish personal number (YYYYMMDD-XXXX or YYMMDD-XXXX)
export const personalNumberPattern = /^(\d{6}|\d{8})[-]?\d{4}$/

// Postal code (Swedish format: XXX XX)
export const postalCodePattern = /^\d{3}\s?\d{2}$/

export const validationMessages = {
  required: 'Detta fält är obligatoriskt',
  email: 'Vänligen ange en giltig e-postadress',
  phone: 'Vänligen ange ett giltigt telefonnummer',
  personalNumber: 'Vänligen ange ett giltigt personnummer (ÅÅÅÅMMDD-XXXX)',
  postalCode: 'Vänligen ange ett giltigt postnummer',
  minLength: (min: number) => `Minst ${min} tecken krävs`,
  maxLength: (max: number) => `Max ${max} tecken tillåtet`,
}
