// ============================================================================
// MAVASHI'S KITCHEN — CENTRAL BUSINESS CONFIGURATION
// ----------------------------------------------------------------------------
// Edit values in this ONE file to update details across the entire website:
// phone, WhatsApp, email, address, opening hours, and all ordering links.
// ============================================================================

const business = {
  name: "Mavshi's Kitchen",
  tagline: "घरच्या चवीचं जेवण, आता तुमच्या जवळ.",
  taglineEnglish:
    "Authentic homemade Maharashtrian food prepared with traditional recipes, fresh ingredients and lots of love.",
  subtitle: "Taste of the Konkan Coast",

  // Real number from the restaurant's printed menu. Update here if it ever changes.
  phone: "+918010670494",
  phoneDisplay: "80106 70494",

  // -------------------------------------------------------------------------
  // ⚠️ REPLACE THIS with the real WhatsApp number if different from the call
  // number above (owner action). No "+" and no spaces (WhatsApp API requirement).
  // -------------------------------------------------------------------------
  whatsapp: "918010670494",

  // -------------------------------------------------------------------------
  // ⚠️ REPLACE THIS with a real email address (owner action).
  // -------------------------------------------------------------------------
  email: "hello@example.com",

  address: {
    line1: "Mavshi's Kitchen",
    line2: "Panvel, Navi Mumbai, Maharashtra, India",
    short: "Panvel, Navi Mumbai",
  },

  // Placeholder — update with real opening hours (owner action).
  hours: [
    { day: "Monday – Sunday", time: "11:00 AM – 10:30 PM" },
  ],

  // Exact links supplied — do not modify unless the ordering profile changes.
  links: {
    zomato: "https://link.zomato.com/xqzv/rshare?id=13108633930563793",
    swiggy:
      "https://www.swiggy.com/direct/brand/786141?source=swiggy-direct&subSource=generic",
    googleMaps: "https://maps.app.goo.gl/SpxmsukpYtNDd4iu5?g_st=iw",
  },

  // -------------------------------------------------------------------------
  // ⚠️ Contact form: to make the "Contact Us" form actually deliver emails,
  // sign up free at https://web3forms.com or https://formspree.io, then:
  //   - Web3Forms: paste your Access Key below as formEndpointKey
  //   - Formspree: replace formEndpointUrl with your form's endpoint URL
  // The form will not send anywhere until one of these is filled in —
  // see src/components/ContactForm.jsx for the exact lines to uncomment.
  // -------------------------------------------------------------------------
  formEndpointKey: "", // e.g. Web3Forms access key
  formEndpointUrl: "", // e.g. "https://formspree.io/f/yourFormId"

  social: {
    instagram: "", // e.g. "https://instagram.com/mavashiskitchen"
    facebook: "",
  },
};

export default business;
