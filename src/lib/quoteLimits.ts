/** Field lengths of the quote form, shared by the browser's native validation and the API route. */
export const quoteLimits = {
  name: { min: 2, max: 100 },
  organization: { max: 120 },
  email: { max: 160 },
  phone: { max: 40 },
  details: { max: 160 },
  message: { min: 10, max: 3000 },
} as const;
