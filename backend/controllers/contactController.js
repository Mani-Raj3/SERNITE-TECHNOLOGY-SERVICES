import ContactEnquiry from "../models/ContactEnquiry.js";
import asyncHandler from "../utils/asyncHandler.js";

export const createContactEnquiry = asyncHandler(async (req, res) => {
  const { name, email, phone, company, enquiryType, message } = req.body;

  const enquiry = await ContactEnquiry.create({
    user: req.user?.id || null,
    name,
    email,
    phone: phone || "",
    company: company || "",
    enquiryType,
    message
  });

  res.status(201).json({
    success: true,
    message: "Your enquiry has been received. Our team will get back to you soon.",
    data: {
      id: enquiry._id,
      enquiryType: enquiry.enquiryType,
      status: enquiry.status,
      createdAt: enquiry.createdAt
    }
  });
});

export default createContactEnquiry;
