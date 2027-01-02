import asyncHandler from "../utils/asyncHandler.js";
import ContactEnquiry from "../models/ContactEnquiry.js";
import QuoteRequest from "../models/QuoteRequest.js";
import CareerApplication from "../models/CareerApplication.js";

const MAX_ITEMS = 50;

const ownRecordFilter = (user) => ({
  $or: [
    { user: user.id },
    { user: null, email: user.email }
  ]
});

const mapEnquiry = (doc) => ({
  id: String(doc._id),
  name: doc.name,
  email: doc.email,
  phone: doc.phone || "",
  company: doc.company || "",
  enquiryType: doc.enquiryType,
  message: doc.message,
  status: doc.status,
  createdAt: doc.createdAt
});

const mapQuote = (doc) => ({
  id: String(doc._id),
  name: doc.name,
  email: doc.email,
  phone: doc.phone || "",
  company: doc.company || "",
  projectType: doc.projectType,
  services: Array.isArray(doc.services) ? doc.services : [],
  budget: doc.budget || "",
  timeline: doc.timeline || "",
  requirements: doc.requirements,
  status: doc.status,
  createdAt: doc.createdAt
});

const mapCareerApplication = (doc) => ({
  id: String(doc._id),
  name: doc.name,
  email: doc.email,
  phone: doc.phone || "",
  role: doc.role,
  portfolio: doc.portfolio || "",
  message: doc.message,
  status: doc.status,
  resume: doc.resume
    ? {
        originalName: doc.resume.originalName,
        mimeType: doc.resume.mimeType,
        size: doc.resume.size
      }
    : null,
  createdAt: doc.createdAt
});

export const getDashboardOverview = asyncHandler(async (req, res) => {
  const filter = ownRecordFilter(req.user);

  const [enquiries, quotes, careerApplications] = await Promise.all([
    ContactEnquiry.find(filter).sort({ createdAt: -1 }).limit(MAX_ITEMS),
    QuoteRequest.find(filter).sort({ createdAt: -1 }).limit(MAX_ITEMS),
    CareerApplication.find(filter).sort({ createdAt: -1 }).limit(MAX_ITEMS)
  ]);

  res.status(200).json({
    success: true,
    data: {
      user: req.user,
      enquiries: enquiries.map(mapEnquiry),
      quotes: quotes.map(mapQuote),
      careerApplications: careerApplications.map(mapCareerApplication),
      counts: {
        enquiries: enquiries.length,
        quotes: quotes.length,
        careerApplications: careerApplications.length
      }
    }
  });
});

export default getDashboardOverview;
