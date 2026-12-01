/**
 * ============================================================================
 * MindAxis CRM Integration Configuration for Unique Power Solution
 * ============================================================================
 * Central configuration for CRM APIs, company code, and business contact info.
 * Keep the company code in this one central configuration location.
 */

const MINDAXIS_CRM_CONFIG = {
  // MindAxis ASP.NET Core CRM API Base URL (already contains /api - do NOT append /api)
  baseUrl: "https://api.mindaxissoftware.com/api",

  // Assigned Company Code for Unique Power Solution
  // Central location: replace CMP#135 before deploying if company code changes
  companyCode: "CMP#135",

  // Existing business contact info preserved from website
  business: {
    companyName: "Unique Power Solution",
    whatsappNumber: "919372228042", // Primary business WhatsApp
    whatsappNumbers: [
      { number: "919372228042", display: "+91 9372228042", label: "Primary Technical Support & Sales" },
      { number: "919881404838", display: "+91 9881404838", label: "Direct Support & Service" }
    ],
    phones: ["+91 9372228042", "+91 9881404838"],
    email: "uniquepowersolution2017@gmail.com",
    website: "https://uniquepowersolutionllp.com",
    address: "BHAGYALAKSHMI BANGLOW, Plot No-31, Sr.no.-68, Arjun Nagar, Ambegaon bk, near lada organics pvt.ltd. Jambhulwadi, Tal: Haveli, Pune, Maharashtra 411046"
  },

  // Products list for WhatsApp modal & dropdown selectors
  products: [
    "Industrial Online UPS (1 kVA - 500 kVA)",
    "Online Double Conversion UPS",
    "3 Phase Online UPS Systems",
    "Online UPS with Isolation Transformer",
    "Air Cooled Servo Voltage Stabilizers",
    "Oil Cooled Servo Voltage Stabilizers",
    "Digital Voltage Stabilizers",
    "Constant Voltage Transformers (CVT)",
    "3-Phase CVT Systems",
    "SMPS Power Supply Units",
    "Electronic Water Conditioners & Softeners",
    "Industrial Transformers",
    "UPS AMC & Maintenance Support",
    "General Technical Inquiry / Quotation"
  ],

  // API Endpoints supported by MindAxis CRM (baseUrl already includes /api, do not add /api)
  endpoints: {
    websiteEnquiries: "/website-enquiries",
    whatsappEnquiries: "/whatsapp-enquiries",
    websiteInteractions: "/website-interactions"
  },

  // Supported interaction types verified against the MindAxis backend
  interactionTypes: {
    whatsapp: "WhatsAppClick",
    call: "CallClick",
    email: "EmailClick",
    quote: "QuoteClick",
    enquiry: "EnquiryClick"
  },

  // Network timeout in milliseconds
  timeoutMs: 12000
};

// Allow runtime environment or test overrides via window or localStorage
if (typeof window !== "undefined") {
  if (window.__MINDAXIS_CONFIG__) {
    Object.assign(MINDAXIS_CRM_CONFIG, window.__MINDAXIS_CONFIG__);
  }
  try {
    const storedUrl = localStorage.getItem("MINDAXIS_API_URL");
    if (storedUrl && !storedUrl.includes("gtempurl.com")) {
      MINDAXIS_CRM_CONFIG.baseUrl = storedUrl.replace(/\/+$/, "");
    }
    const storedCode = localStorage.getItem("MINDAXIS_COMPANY_CODE");
    if (storedCode && storedCode !== "COMPANY_CODE_PLACEHOLDER") {
      MINDAXIS_CRM_CONFIG.companyCode = storedCode.trim();
    }
  } catch (_) {
    // Graceful fallback if storage restricted
  }
  window.MINDAXIS_CRM_CONFIG = MINDAXIS_CRM_CONFIG;
}
