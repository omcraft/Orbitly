const Inquiry = require('../models/Inquiry');

// Wraps an async route handler so thrown/rejected errors are forwarded
// to Express's error-handling middleware instead of crashing the process.
const asyncHandler = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

// @desc    Create a new product inquiry
// @route   POST /api/inquiry
// @access  Public
const createInquiry = asyncHandler(async (req, res) => {
  console.log('New inquiry received:', req.body);

  const {
    fullName,
    companyName,
    email,
    phone,
    country,
    industry,
    companySize,
    message,
  } = req.body;

  const inquiry = await Inquiry.create({
    fullName,
    companyName,
    email,
    phone,
    country,
    industry,
    companySize,
    message,
  });

  res.status(201).json({ success: true, data: inquiry });
});

// @desc    Get all inquiries (newest first), with optional search/filter/pagination
// @route   GET /api/inquiry
// @access  Public (would be admin-only behind auth in production)
const getInquiries = asyncHandler(async (req, res) => {
  const { search, industry, companySize, status, page = 1, limit = 20 } = req.query;

  const query = {};

  if (search) {
    const regex = new RegExp(search, 'i');
    query.$or = [{ fullName: regex }, { companyName: regex }, { email: regex }];
  }
  if (industry) query.industry = industry;
  if (companySize) query.companySize = companySize;
  if (status) query.status = status;

  const pageNum = Math.max(parseInt(page, 10) || 1, 1);
  const limitNum = Math.min(Math.max(parseInt(limit, 10) || 20, 1), 100);

  const [inquiries, total] = await Promise.all([
    Inquiry.find(query)
      .sort({ createdAt: -1 })
      .skip((pageNum - 1) * limitNum)
      .limit(limitNum),
    Inquiry.countDocuments(query),
  ]);

  res.status(200).json({
    success: true,
    count: inquiries.length,
    total,
    page: pageNum,
    pages: Math.ceil(total / limitNum) || 1,
    data: inquiries,
  });
});

// @desc    Get a single inquiry by id
// @route   GET /api/inquiry/:id
// @access  Public
const getInquiryById = asyncHandler(async (req, res) => {
  const inquiry = await Inquiry.findById(req.params.id);
  if (!inquiry) {
    return res.status(404).json({ success: false, message: 'Inquiry not found' });
  }
  res.status(200).json({ success: true, data: inquiry });
});

// @desc    Delete an inquiry
// @route   DELETE /api/inquiry/:id
// @access  Public (would be admin-only behind auth in production)
const deleteInquiry = asyncHandler(async (req, res) => {
  const inquiry = await Inquiry.findById(req.params.id);
  if (!inquiry) {
    return res.status(404).json({ success: false, message: 'Inquiry not found' });
  }
  await inquiry.deleteOne();
  res.status(200).json({ success: true, data: { id: req.params.id } });
});

module.exports = {
  createInquiry,
  getInquiries,
  getInquiryById,
  deleteInquiry,
};
