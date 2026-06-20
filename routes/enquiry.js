const express = require('express');
const { body } = require('express-validator');
const { createEnquiry } = require('../controllers/enquiryController');
const validate = require('../middleware/validate');

const router = express.Router();

router.post(
  '/enquiry',
  [
    body('name').notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Valid email is required'),
    body('phone')
      .matches(/^[0-9]{10}$/)
      .withMessage('Phone number must be 10 digits'),
  ],
  validate,
  createEnquiry
);

module.exports = router;