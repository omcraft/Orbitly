const express = require('express');
const {
  createInquiry,
  getInquiries,
  getInquiryById,
  deleteInquiry,
} = require('../controllers/inquiryController');
const validateInquiry = require('../middleware/validateInquiry');

const router = express.Router();

router.route('/').post(validateInquiry, createInquiry).get(getInquiries);

router.route('/:id').get(getInquiryById).delete(deleteInquiry);

module.exports = router;
