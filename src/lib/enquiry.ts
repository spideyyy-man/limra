export interface EnquiryInput {
  parentName: string;
  phone: string;
  childClass: string;
  message: string;
}

export type EnquiryErrors = Partial<Record<keyof EnquiryInput, string>>;

/** Accepts 10-digit Indian mobile numbers, with an optional +91 or leading 0. */
export function normalisePhone(raw: string): string | null {
  const digits = raw.replace(/[\s()-]/g, '').replace(/^(\+91|0091|91(?=\d{10}$)|0)/, '');
  return /^[6-9]\d{9}$/.test(digits) ? digits : null;
}

export function validateEnquiry(input: EnquiryInput): EnquiryErrors {
  const errors: EnquiryErrors = {};
  if (input.parentName.trim().length < 2) {
    errors.parentName = 'Enter your name so the school knows who to ask for.';
  }
  if (!normalisePhone(input.phone)) {
    errors.phone = 'Enter a 10-digit mobile number, such as 98765 43210.';
  }
  if (!input.childClass) {
    errors.childClass = 'Choose a class, or select “Not sure yet”.';
  }
  if (input.message.length > 500) {
    errors.message = 'Keep your message under 500 characters.';
  }
  return errors;
}
