// Lightweight request-level validation that runs before hitting the DB layer.
// Mongoose schema validation is the source of truth; this just gives fast,
// field-specific feedback and avoids an unnecessary DB round-trip on bad input.
const REQUIRED_FIELDS = [
  'fullName',
  'companyName',
  'email',
  'phone',
  'country',
  'industry',
  'companySize',
  'message',
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+]?[\d\s()-]{7,20}$/;
const VALID_SIZES = ['1-10', '11-50', '51-200', '201-500', '500+'];

function validateInquiry(req, res, next) {
  const body = req.body || {};
  const errors = {};

  REQUIRED_FIELDS.forEach((field) => {
    if (!body[field] || String(body[field]).trim() === '') {
      errors[field] = `${field} is required`;
    }
  });

  if (body.email && !EMAIL_REGEX.test(body.email)) {
    errors.email = 'Enter a valid email address';
  }

  if (body.phone && !PHONE_REGEX.test(body.phone)) {
    errors.phone = 'Enter a valid phone number';
  }

  if (body.companySize && !VALID_SIZES.includes(body.companySize)) {
    errors.companySize = 'Select a valid company size range';
  }

  if (body.message && body.message.trim().length < 10) {
    errors.message = 'Message must be at least 10 characters';
  }

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({ success: false, errors });
  }

  next();
}

module.exports = validateInquiry;
