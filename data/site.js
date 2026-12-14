/* =========================================================
   SITE SETTINGS: shared by every page.
   Your name, contact details, socials and form links.
   ========================================================= */
window.SITE = {
  name: "Joshua Adeboye",
  handle: "@1thjosh",
  role: "Graphic & product designer",
  city: "Abuja, Nigeria",
  email: "joshuaadeboye5@gmail.com",
  phone: "",                          // e.g. "+234 800 000 0000"; "" to hide
  whatsapp: "",                       // e.g. "2348012345678" (no +). "" to hide

  cvLink: "",                        // link to your CV (PDF or Google Drive). "" hides the button

  /* Check these links. Facebook and LinkedIn need your exact profile URL. */
  socials: [
    { label: "Instagram", url: "https://instagram.com/1thjosh" },
    { label: "X",         url: "https://x.com/pr1mej0sh" },
    { label: "LinkedIn",  url: "https://www.linkedin.com/search/results/all/?keywords=Joshua%20Adeboye" },
    { label: "Facebook",  url: "https://www.facebook.com/search/top?q=Joshua%20Adeboye" },
    { label: "TikTok",    url: "https://www.tiktok.com/@yourhandle" }
  ],

  /* Form links. Create free forms at https://formspree.io and paste the
     URLs here (they look like https://formspree.io/f/abcdwxyz).
     Until then the forms show a "not connected yet" note. */
  forms: {
    luckyNumber: "",   // challenge buyers register their card number
    ideas: "",         // viewers suggest what to sell next
    hire: "",          // clients asking for design work
    partner: ""        // sponsors, ambassadors, brands
  },

  /* Support the challenge (Contact page). Leave a field "" to hide it. */
  support: {
    note: "If you want to back the journey, every bit goes into stock, transport and equipment for the challenge.",
    bankName: "",        // e.g. "Moniepoint"
    accountName: "",
    accountNumber: "",
    payLink: ""          // e.g. a Paystack, Selar or Flutterwave payment link
  }
};
