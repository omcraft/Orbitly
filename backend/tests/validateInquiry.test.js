const validateInquiry = require('../middleware/validateInquiry');

// Minimal req/res/next mocks so this stays a pure unit test with no DB/server needed.
function mockRes() {
  const res = {};
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  return res;
}

const validBody = {
  fullName: 'Jane Doe',
  companyName: 'Acme Inc',
  email: 'jane@acme.com',
  phone: '+1 555-123-4567',
  country: 'United States',
  industry: 'Technology',
  companySize: '11-50',
  message: 'We would like a demo of the platform.',
};

describe('validateInquiry middleware', () => {
  test('calls next() when all fields are valid', () => {
    const req = { body: { ...validBody } };
    const res = mockRes();
    const next = jest.fn();

    validateInquiry(req, res, next);

    expect(next).toHaveBeenCalledTimes(1);
    expect(res.status).not.toHaveBeenCalled();
  });

  test('rejects when required fields are missing', () => {
    const req = { body: { ...validBody, fullName: '', companyName: '' } };
    const res = mockRes();
    const next = jest.fn();

    validateInquiry(req, res, next);

    expect(next).not.toHaveBeenCalled();
    expect(res.status).toHaveBeenCalledWith(400);
    const payload = res.json.mock.calls[0][0];
    expect(payload.success).toBe(false);
    expect(payload.errors.fullName).toBeDefined();
    expect(payload.errors.companyName).toBeDefined();
  });

  test('rejects an invalid email address', () => {
    const req = { body: { ...validBody, email: 'not-an-email' } };
    const res = mockRes();
    const next = jest.fn();

    validateInquiry(req, res, next);

    expect(next).not.toHaveBeenCalled();
    expect(res.json.mock.calls[0][0].errors.email).toBeDefined();
  });

  test('rejects an invalid company size', () => {
    const req = { body: { ...validBody, companySize: '9999' } };
    const res = mockRes();
    const next = jest.fn();

    validateInquiry(req, res, next);

    expect(next).not.toHaveBeenCalled();
    expect(res.json.mock.calls[0][0].errors.companySize).toBeDefined();
  });

  test('rejects a message shorter than 10 characters', () => {
    const req = { body: { ...validBody, message: 'too short' } };
    const res = mockRes();
    const next = jest.fn();

    validateInquiry(req, res, next);

    expect(next).not.toHaveBeenCalled();
    expect(res.json.mock.calls[0][0].errors.message).toBeDefined();
  });
});
