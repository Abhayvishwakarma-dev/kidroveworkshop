const Enquiry = require('../models/Enquiry');

const createEnquiry = async (req, res) => {
  try {
    const { name, email, phone } = req.body;

    const enquiry = new Enquiry({ name, email, phone });
    await enquiry.save();

    res.status(201).json({
      success: true,
      message: 'Registration successful',
    });
  } catch (error) {
    console.error('Enquiry creation error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
    });
  }
};

module.exports = { createEnquiry };