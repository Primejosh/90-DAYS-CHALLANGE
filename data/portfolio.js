/* =========================================================
   PORTFOLIO + ABOUT: edit this to update the About,
   Work and project pages.

   ADDING A PROJECT
   1. Put its images in assets/img/work/ (JPG, PNG or WebP;
      about 1600px wide is plenty).
   2. Copy one project block below, give it a new "slug"
      (lowercase, dashes, no spaces) and fill it in.
   3. Its page appears at project.html?p=your-slug automatically.
   ========================================================= */

window.PORTFOLIO = {

  /* ---------- About page ---------- */
  about: {
    headline: "I design visuals that tell stories and get results.",
    portrait: "assets/img/me.jpg",
    intro: [
      "Hi, I'm Joshua Adeboye. Josh for short. I'm a graphic designer, art director and product designer with over 7 years in advertising.",
      "I work across commercial ads, social media content, print, 3D visuals, web and app design, and video editing, with a soft spot for health and beauty brands. My goal is simple: help brands stand out with design that's strategic, not just pretty.",
      "I tailor every project to the client and the goal behind it. Collaboration and attention to detail are how I work, and I keep learning new tools and trends so the ideas stay fresh."
    ],
    services: [
      { title: "Logo & brand identity", text: "Logos, colour, type and full identity build-outs: stationery, packaging, merch, signage and vehicles." },
      { title: "Social media content", text: "Campaign posts, educational content and monthly graphics that keep a brand consistent and easy to recognise." },
      { title: "UI/UX & product design", text: "Mobile apps and landing pages, from flows to polished screens ready for developers." },
      { title: "Print", text: "Brochures, flyers, menus, product sheets, business cards and ID cards." },
      { title: "Motion & video", text: "Logo animation, video editing and 3D visuals for ads and social." },
      { title: "Creative direction", text: "Presentations, campaign concepts and problem solving for brands that need a clear visual direction." }
    ],
    process: [
      { title: "Listen", text: "We talk through the business, the audience and what success looks like." },
      { title: "Direction", text: "I come back with references, a moodboard and the core idea." },
      { title: "Design", text: "Full design, shared early and often so there are no surprises." },
      { title: "Deliver", text: "Final files, guidelines or live screens, plus a handover so you can run with it." }
    ],
    experience: [
      { org: "Clan Yujo", role: "Intern Volunteer Graphic Designer", dates: "Nov 2025 to present" },
      { org: "Fitech Community", role: "Graphic Designer", dates: "Sep 2024 to present" },
      { org: "Nadnat Creative", role: "Graphics Designer (contract)", dates: "Aug 2024 to Dec 2024" },
      { org: "African Network of Adolescents and Young Persons Development (ANAYD)", role: "Associate Communication Officer (volunteer)", dates: "Sep 2019 to present" }
    ],
    education: [
      { org: "Kaduna Polytechnic, affiliated with Federal University of Technology Minna", role: "B.Tech (Ed) in Computer Education Technology", dates: "2018 to 2024" }
    ],
    tools: ["Photoshop", "Illustrator", "Figma", "InDesign", "Premiere Pro", "After Effects", "DaVinci Resolve"],
    clients: ["ANAYD", "Fitech Community", "Gigymai Nigeria Limited", "Nadnat Creative", "Clan Yujo"]
  },

  /* ---------- Filter tabs on the Work page ---------- */
  categories: ["Branding", "Social", "UI/UX", "Web", "App"],

  /* ---------- Projects (first = top of the Work page) ----------
     featured: true  → shows full width on Work and appears on Home
     layout: "grid"  → shows the images two per row (good for posts)
  */
  projects: [
    {
      slug: "kindle-school",
      title: "The Kindle School",
      client: "The Kindle School, Kaduna",
      year: "",
      categories: ["Web", "UI/UX"],
      featured: true,
      // Replace with a real screenshot, e.g. "assets/img/work/kindle-school.jpg"
      cover: "assets/img/work/cover-kindle-school.svg",
      summary: "Website for a school in Kaduna, covering academics, student life, admissions and the school's story.",
      role: "Web designer",
      services: ["Website design", "Website build"],
      overview: [
        "The Kindle School wanted a site that matched its promise of kindling young minds and educating the whole child.",
        "The site opens with a video header and the school's five pillars, then guides parents through academics from Early Years to Secondary, student life (sports, clubs, performing arts, World Book Day and more), parent testimonials, a gallery and contact details.",
        "Admissions stay one click away throughout, with clear Apply Now and Book a Visit actions."
      ],
      images: [],   // add screenshots here, e.g. ["assets/img/work/kindle-home.jpg", "assets/img/work/kindle-mobile.jpg"]
      link: "https://www.thekindleschool.com.ng/"
    },
    {
      slug: "restora-ai",
      title: "Restora AI",
      client: "Concept project",
      year: "2025",
      categories: ["UI/UX", "App"],
      featured: true,
      cover: "assets/img/work/cover-restora.jpg",
      summary: "A mindful mental health companion app: mood check-ins, a health score, journaling, guided sessions and an AI support chat.",
      role: "Product designer",
      services: ["App design", "UX flows", "UI design"],
      overview: [
        "Restora AI is a concept for a mental health app that feels calm instead of clinical. The tagline: your safe space.",
        "The flow starts with a short onboarding and a seven-step mood assessment that gives each user a Restora score. From there, the home screen pulls everything into one view: mood, mindful hours, sleep quality, journal streak and stress level.",
        "Other screens cover guided meditation courses, activity check-ins, notifications from a therapist, and an AI chat that knows when to suggest real human help. The soft monochrome palette keeps attention on the person, not the interface."
      ],
      images: ["assets/img/work/restora-all.jpg"],
      link: ""
    },
    {
      slug: "gigymai",
      title: "Gigymai Nigeria Limited",
      client: "Gigymai Nigeria Limited",
      year: "",
      categories: ["Branding"],
      featured: true,
      cover: "assets/img/work/cover-gigymai.jpg",
      summary: "Brand identity for an agriculture company: logo, stationery, packaging, merch and vehicle branding.",
      role: "Brand designer",
      services: ["Logo", "Brand identity", "Packaging", "Vehicle branding"],
      overview: [
        "Gigymai needed an identity that felt fresh, healthy and trustworthy, built around their line: sow healthy, reap sustainability.",
        "The mark combines the company's initials into a single hexagon, which works as a stamp, a pattern and a standalone icon. A confident green carries it across business cards, paper bags, cups, tote bags, signage and a full delivery-van wrap."
      ],
      images: ["assets/img/work/gigymai.jpg"],
      link: ""
    },
    {
      slug: "reconxi",
      title: "ReconXi",
      client: "Concept project",
      year: "2025",
      categories: ["UI/UX", "Web"],
      featured: true,
      cover: "assets/img/work/cover-reconxi.jpg",
      summary: "Landing page for an AI-powered financial reconciliation tool for small businesses, schools and freelancers.",
      role: "UI/UX designer",
      services: ["Landing page", "UI design"],
      overview: [
        "ReconXi helps businesses match bank statements against their records without doing it by hand.",
        "The page leads with the problem, shows who the product is for (startups, finance teams, enterprises, schools and freelancers), then walks through a demo video, two simple steps to get started, and an FAQ."
      ],
      images: ["assets/img/work/reconxi.jpg"],
      link: ""
    },
    {
      slug: "telex",
      title: "Telex 1.5",
      client: "Concept project",
      year: "2024",
      categories: ["UI/UX", "Web"],
      featured: false,
      cover: "assets/img/work/cover-telex.jpg",
      summary: "Launch page for a team collaboration app's new version.",
      role: "UI/UX designer",
      services: ["Landing page", "UI design"],
      overview: [
        "A launch page for Telex version 1.5: smarter collaboration with a new look.",
        "It introduces the refreshed app with phone mockups, then covers why teams should choose it: secure instant access, never missing a message, staying in the loop, switching workspaces and full member visibility. It ends with a download call to action and a newsletter sign-up."
      ],
      images: ["assets/img/work/telex.jpg"],
      link: ""
    },
    {
      slug: "fitech-brand",
      title: "Fitech Community brand kit",
      client: "Fitech Community",
      year: "2025",
      categories: ["Branding"],
      featured: false,
      cover: "assets/img/work/cover-fitech-brand.jpg",
      summary: "Brand applications and event flyers for a tech community.",
      role: "Graphic designer",
      services: ["Business cards", "Merch", "Stickers", "Flyers"],
      overview: [
        "Bringing Fitech Community's colourful mark to life across business cards, laptop stickers, mugs, a cap, a sweatshirt and T-shirts, with a QR code on the back of the tee.",
        "Plus campaign flyers, including the call for the Web3 developer cohort."
      ],
      images: ["assets/img/work/fitech-merch.jpg", "assets/img/work/fitech-web3.jpg", "assets/img/work/fitech-crazy.jpg"],
      layout: "grid",
      link: ""
    },
    {
      slug: "anayd-social",
      title: "ANAYD social media",
      client: "African Network of Adolescents and Young Persons Development",
      year: "2024 to 2025",
      categories: ["Social"],
      featured: false,
      cover: "assets/img/work/cover-anayd.jpg",
      summary: "Celebrations, awareness days and recruitment posts for a youth and health NGO.",
      role: "Associate Communication Officer",
      services: ["Social media posts", "Campaign graphics"],
      overview: [
        "As ANAYD's communications volunteer, I design the posts that keep the network's community informed and engaged: team celebrations, International Women's Day, and job openings across FCT, Kano and Taraba."
      ],
      images: ["assets/img/work/social-anayd-iwd.jpg", "assets/img/work/social-anayd-hiring.jpg", "assets/img/work/social-anayd-birthday.jpg"],
      layout: "grid",
      link: ""
    },
    {
      slug: "fitech-social",
      title: "Fitech Community social media",
      client: "Fitech Community",
      year: "2023 to 2025",
      categories: ["Social"],
      featured: false,
      cover: "assets/img/work/cover-fitech-social.jpg",
      summary: "Bootcamp promos, Twitter Spaces, new-month posts and tech tips.",
      role: "Graphic designer",
      services: ["Social media posts", "Educational content"],
      overview: [
        "Content for a growing tech community: promoting the web development bootcamp and Twitter Spaces with partners, marking each new month, and short educational tech tips people actually save."
      ],
      images: ["assets/img/work/social-fitech-bootcamp.jpg", "assets/img/work/social-fitech-twitterspace.jpg", "assets/img/work/social-fitech-newmonth.jpg", "assets/img/work/social-fitech-techtips.jpg"],
      layout: "grid",
      link: ""
    }

    /* Ready to add when you have images:
    { slug: "craft-vendi", title: "Craft Vendi", client: "Craft Vendi", year: "2026",
      categories: ["Branding", "UI/UX", "App"], featured: false,
      cover: "assets/img/work/craft-vendi-cover.jpg",
      summary: "Brand identity and app design for a marketplace connecting customers with craftsmen and vendors.",
      role: "Brand and UI/UX designer", services: ["Brand identity", "Customer app", "Vendor app"],
      overview: ["..."], images: [], link: "" },
    { slug: "culprit-fashion-atelier", title: "Culprit Fashion Atelier", ... },
    */
  ]
};
