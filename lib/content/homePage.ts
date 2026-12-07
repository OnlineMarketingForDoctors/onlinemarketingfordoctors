import type { HomePage, Img, LogoItem } from "./types";

const A = "/assets/home";
const img = (file: string, alt: string, width: number, height: number): Img => ({ src: `${A}/${file}`, alt, width, height });
const logo = (dir: "media" | "media-white" | "clients", file: string, name: string, width: number, height: number): LogoItem => ({
  name,
  src: `${A}/logos/${dir}/${file}`,
  width,
  height,
});

const BOOK = "/discovery-call-booking/";

export const homePage: HomePage = {
  featured: {
    heading: "As featured in",
    logos: [
      logo("media-white", "london-insider.webp", "London Insider", 394, 40),
      logo("media-white", "daily-mail-uk.webp", "Daily Mail", 220, 34),
      logo("media-white", "forbes.webp", "Forbes", 176, 45),
      logo("media-white", "entrepreneur.webp", "Entrepreneur", 214, 43),
      logo("media-white", "Herald-Sun.webp", "Herald Sun", 399, 64),
      logo("media-white", "business-insider.webp", "Business Insider", 158, 55),
      logo("media-white", "globe-mail-canada.webp", "The Globe and Mail", 80, 80),
      logo("media-white", "smart-company.webp", "SmartCompany", 200, 26),
      logo("media-white", "marketing-mag.webp", "Marketing Mag", 220, 52),
      logo("media-white", "spe.webp", "Specialist Practice Excellence", 220, 57),
      logo("media-white", "thrive-global.webp", "Thrive Global", 219, 24),
      logo("media-white", "psp.webp", "Plastic Surgery Practice", 180, 80),
      logo("media-white", "new-york-weekly.webp", "New York Weekly", 399, 38),
      logo("media-white", "ceo-weekly.webp", "CEO Weekly", 106, 80),
      logo("media-white", "mashable.webp", "Mashable", 220, 36),
    ],
  },

  global: {
    heading: "Your Premier Global Medical Marketing Agency with Local Expertise",
    subheading: "Turn Visibility Into Booked Patients - At Scale",
    points: [
      "Attract high-value patients from Google, Social and AI platforms",
      "High-credibility, conversion driven websites that inspire trust",
      "24/7 AI and human follow-up for every enquiry",
      "Delivering a minimum 3X return — every $1 invested, $3+ back",
    ],
    stat: { value: "3X", label: "minimum return on every dollar invested" },
    image: img("conference.webp", "A full room of clinic owners at a medical conference where OMD presented", 1920, 1080),
    clientsLabel: "Trusted by clinics in the UK, Ireland, Australia and beyond",
    clientLogos: [
      logo("clients", "Harley-Street-Eye-Centre.webp", "The Harley Street Eye Centre", 111, 118),
      logo("clients", "mans-matters.webp", "Mans Matters", 260, 100),
      logo("clients", "british_face_clinic.webp", "British Face Clinic", 135, 118),
      logo("clients", "cambridge-clear-beauty.webp", "Cambridge Clear Beauty", 260, 100),
      logo("clients", "Victoria-House-Clinic.webp", "Victoria House Clinic", 150, 150),
      logo("clients", "Ullas-Facial-Plastic-Surgery.svg", "Ullas Facial Plastic Surgery", 193, 53),
      logo("clients", "bb-clinic-uk.webp", "Breast & Body Clinic UK", 260, 100),
      logo("clients", "hr-plastic-surgery.webp", "HR Plastic Surgery", 400, 201),
      logo("clients", "symmetry-clinic.webp", "Symmetry Clinic", 256, 197),
      logo("clients", "delta-clinics.webp", "Delta Clinics", 156, 85),
      logo("clients", "paul-wilson.svg", "Paul Wilson Aesthetics", 1064, 222),
      logo("clients", "manaf-khatib.webp", "Mr Manaf Khatib Plastic Surgeon", 260, 100),
      logo("clients", "uk-hand-wrist-surgery.webp", "UK Hand & Wrist Surgery", 260, 100),
      logo("clients", "fortes-clinic.webp", "Fortes Clinic", 260, 100),
      logo("clients", "head2neck.webp", "Head2Neck", 260, 100),
      logo("clients", "the-vision-surgeon.webp", "The Vision Surgeon", 260, 100),
      logo("clients", "ukaaps-capsco.webp", "UKAAPS CAPSCO", 345, 85),
      logo("clients", "Save-Minds.webp", "Save Minds", 150, 149),
      logo("clients", "Mindful-Space-Ireland.webp", "Mindful Space Ireland", 150, 150),
      logo("clients", "Tajmeel-Clinic.webp", "Tajmeel Clinic", 312, 169),
    ],
  },

  letter: {
    heading: "Growing a clinic shouldn’t feel this hard",
    salutation: "Dear Clinic Builder,",
    intro: [
      "We get it.",
      "Growing a clinic is hard – really hard. You weren’t taught how to run a business in medical school.",
      "It takes more than clinical skill to build a thriving practice.",
      "You’re probably wondering where your next patient will come from. Stressed, restless, and losing sleep like a teething two-year-old. Watching your hair turn fifty shades of grey from all the uncertainty.",
      "And to top it all off… You’re being pulled in a thousand different directions.",
      "Ohmygawd! Should I blog? Be on TikTok? Build a personal brand? Document my entire life on Instagram?",
      "Somehow, you’re expected to be both a clinician and a marketer.",
      "The reality is that most clinic owners are overwhelmed by choice.",
      "Then you look around at other clinics. – their busy schedules, packed operating lists, and polished social media profiles – and wonder, why them?",
    ],
    pullQuote: "We call this the fog of uncertainty.",
    body: [
      "It’s exhausting. It’s distracting. And it makes it incredibly difficult to know where to focus your time, energy, and budget.",
      "But this isn’t about us… It’s about you.",
      "You’re reading this right now because, in some way shape or form, your clinic isn’t where you want it to be.",
      "Or maybe you’re flying… and you simply want more.",
    ],
    wants: [
      "More security.",
      "More money.",
      "More respect from your colleagues.",
      "More freedom.",
      "More memories.",
      "More time with your family.",
      "More business-class flights with your spouse to places that result in more sand between your toes.",
    ],
    outro: [
      "Whatever success looks like to you, it starts with having a clear strategy and a plan to get there.",
      "Choose your path below and let’s explore what’s possible.",
    ],
    photos: [
      img("event-4-v2.webp", "Huyen Truong with a plastic surgeon at the ASAPS gala dinner", 1400, 1514),
      img("event-1-v2.webp", "The OMD team with clinic owners at a medical marketing conference stand", 1400, 1514),
      img("event-2-v2.webp", "The OMD team with surgeons at a conference dinner", 1400, 1514),
      img("event-3-v2.webp", "The OMD team with clients at an aesthetics event", 1400, 1514),
    ],
    mood: img("night-doctor.webp", "A clinic owner working late at night, alone at his desk", 1400, 1875),
    next: {
      heading: "So... what happens next?",
      body: [
        "At this point, you have a choice.",
        "You can continue trying to piece everything together yourself, testing different strategies, platforms and ideas in the hope that something sticks.",
        "Or… You can shortcut years of trial and error and tap into what already works for other similar clinics.",
        "That’s exactly why we’ve created the resources below.",
        "Choose the option that best reflects where your clinic is today, and we’ll point you in the right direction.",
      ],
    },
  },

  paths: {
    heading: "How Would You Like To Grow Your Clinic?",
    intro: [
      "Whether you’d prefer a team to do the heavy lifting for you or you’d rather learn the strategies yourself, we’ve created two paths to help you move forward.",
      "Choose the option that best suits your goals, resources, and stage of growth.",
    ],
    paths: [
      {
        tag: "Done for you",
        title: "Hire Us",
        titleBreak: "To Do it for you",
        body: "Let our team handle everything — from patient lead generation to conversion — so your clinic can focus on what matters most: delivering exceptional care.",
        cta: { label: "Book a discovery call", href: BOOK },
        image: img("hire-us-v2.webp", "OMD strategists working through a clinic's campaign on a laptop", 1600, 1133),
      },
      {
        tag: "Do it yourself",
        title: "Learn How",
        titleBreak: "To Do it Yourself",
        body: "Prefer to take the reins? Access our free books and webinar training to learn the proven systems behind consistent patient growth and streamlined clinic operations.",
        cta: { label: "Access free resources", href: "/resource-centre/" },
        image: img("learn-how-v2.webp", "Huyen Truong holding the 7 Figure Samurai Sword Sales Guide", 1600, 1133),
      },
    ],
  },

  framework: {
    heading: "Do You Want To Generate More Patients & Have a Consistent Flow of New Patient Bookings?",
    body: "What is the easiest way for your medical clinic to generate more patients? Follow our proven 7 step marketing framework. This simple and cost-effective method has helped many clinics; learn how it can help yours!",
    numeralLabel: "Steps marketing framework",
    ask: "Want to know how we do it?",
    cta: { label: "Yes, I’d like to see how", href: BOOK },
    image: img("reception.webp", "A busy, bright clinic reception welcoming a new patient", 2400, 1018),
  },

  testimonial: {
    heading: "Why Online Marketing For Doctors?",
    testimonial: {
      quote:
        "They have methodically transformed my digital presence and my sales have gone through the roof . I have not been disappointed and to be honest, they have exceeded my expectations. I look forward to a long relationship with OMD.",
      name: "Dr Geoff Cashion",
      role: "Owner – Vasectomy Australia",
      link: { label: "www.vasectomyaustralia.com.au", href: "https://vasectomyaustralia.com.au" },
    },
    image: img("clients-say-v2.webp", "Steven Tait and Huyen Truong with Dr Geoff Cashion of Vasectomy Australia", 1600, 1315),
  },

  faq: {
    kicker: "FAQ",
    heading: "You’ve got questions,",
    headingBreak: "We’ve got answers",
    image: img("questions.webp", "The OMD team meeting clinic owners at conference stands", 780, 1039),
    aside: { text: "Still wondering if we’re the right fit?", cta: { label: "Book a strategy call", href: BOOK } },
    items: [
      {
        q: "When can I expect to see results?",
        a: [
          "It depends on your starting point. If you’ve already done some digital marketing, you’ll likely see faster results. However, if you’re starting from scratch, it may take a little longer as we first need to set up the complete patient generation infrastructure. Once your campaign is fully launched, you’ll typically start seeing tangible results from the second month onwards.",
        ],
      },
      {
        q: "How do I know the campaign will work and bring the results we’re looking for?",
        a: [
          "From the start, we’ll establish benchmarks based on your current performance and measure progress every month against both these benchmarks and your targeted KPIs.",
          "You’ll see consistent improvements in your **Google local map rankings**, **Google AI Overviews**, **organic search visibility**, and other **AI search platforms**. These will translate into **more enquiries**, **higher-quality leads**, and **increased bookings** for your main procedures, treatments or products.",
        ],
      },
      {
        q: "What budget do I need to start with?",
        a: [
          "Marketing shouldn’t be seen as a cost — it’s an investment that delivers measurable returns. If the campaign performs well, increasing your budget simply means increasing your profits.",
          "We’ll measure your **ROI monthly**, giving you full transparency on how well the campaign is performing so you can confidently reinvest, knowing your money is working harder than in any other marketing channel.",
          "Typically, you should start with a minimum budget of **$AUD 3,000 (approx. £GBP 1,500 / €EUR 1,700 / $USD 2,000) per digital channel** (e.g., SEO, Paid Per Click Ads, or Social Ads). The final budget depends on the number of procedures/services/treatments you want to promote and the number of channels involved.",
        ],
      },
      {
        q: "How can I make sure the campaign is successful?",
        a: [
          "For your campaigns to be successful, it’s essential to maintain a high conversion rate from enquiry to consultation, and from consultation to procedure booking (ideally at least 50%).",
          "Here are other key success factors:",
        ],
        list: [
          "Build a **strong sales process** with a well-trained team dedicated to handling patient enquiries and consultations.",
          "Showcase **impressive before-and-after results**, **patient case studies**, and **authentic reviews** to boost trust and credibility.",
          "Keep your **online reputation** in great shape by checking Reddit and other review sites, and responding thoughtfully to any negative comments.",
          "Clearly communicate your **unique points of difference** and **value propositions**.",
          "Offer accessible **payment plan options** for patients who need financial flexibility.",
        ],
        after: ["By combining these internal strengths with our proven marketing systems, your campaign will perform at its highest potential."],
      },
      {
        q: "How long is the campaign engagement?",
        a: [
          "We recommend a **minimum 12-month commitment** for the first year. This period is crucial for building the marketing infrastructure including website revamp, social media optimisation, conversion rate improvement, and content development (such as patient reviews and case studies).",
          "Most clients experience **significant, exponential growth from the second year onwards**, once the foundation built in the first year starts compounding results.",
        ],
      },
      {
        q: "What if it doesn’t work out? What happens?",
        a: [
          "Before we launch, we outline clear performance projections and set realistic expectations for your campaign. If you’ve previously run digital marketing campaigns, you’ll likely notice improvements even faster.",
          "Over the past decade, every client who has followed our recommendations precisely has seen measurable results. However, if you’ve implemented all our strategies exactly as advised and still don’t experience any improvement, you may contact us to review your case and request an early termination of the agreement.",
        ],
      },
    ],
  },

  resources: {
    kicker: "How",
    heading: "We Can Help You Grow Your Practice Faster?",
    intro: "Download One of The Most Powerful Guides to Create, Grow and Scale Your Medical Practice",
    items: [
      {
        kind: "Webinar",
        title: "3 Must Use Strategies That Will Generate New Patients & Referrals",
        cta: { label: "Sign up to webinar", href: "/sales-funnel-webinar/" },
        image: img("res-webinar.webp", "Webinar: 3 must use strategies that will generate new patients and referrals", 423, 464),
      },
      {
        kind: "Sales guide",
        title: "7 Figure Samurai Sword Sales Guide For Clinics",
        cta: { label: "Convert more enquiries", href: "/samurai-sales-guide/" },
        image: img("res-sales-guide.webp", "The 7 Figure Samurai Sword Sales Guide for clinics on a tablet", 423, 464),
      },
      {
        kind: "OMD TV",
        title: "The Number 1 Ability You Need To Grow Your Practice",
        cta: { label: "Watch video", href: "/number-1-ability-you-need-to-grow-practice/" },
        image: img("res-omd-tv.webp", "OMD TV episode with Huyen Truong and Steven Tait", 423, 464),
      },
    ],
  },

  founders: {
    kicker: "About",
    hello: "Hi",
    heading: "We’re Huyen Truong & Steven Tait Co-Founders",
    body: "We are leading a star team of digital marketers helping medical clinics all over the world double their new patient enquiries in less than 6 months.",
    cta: { label: "Learn more", href: "/about-us/" },
    image: img("founders-wide.webp", "Steven Tait and Huyen Truong, co-founders of Online Marketing For Doctors", 1920, 1080),
    portrait: img("founders.webp", "Huyen Truong and Steven Tait", 560, 498),
    signatures: [img("sig-huyen.webp", "Huyen Truong", 382, 88), img("sig-steven.webp", "Steven Tait", 356, 81)],
    stat: { value: "2x", label: "new patient enquiries in under 6 months" },
  },

  podcast: {
    kicker: "Podcast",
    heading: "The Place To Be To Grow & Scale Profitable Practices",
    body: "The Online Marketing For Doctors podcast show is laser-focused on helping you, the motivated healthcare practitioners, implement clever, effective marketing ideas that you can use to GROW and SCALE your practice into the empire it deserves to be.",
    cta: { label: "Check out the episodes", href: "/podcast/" },
    guests: [
      img("stories/hodgkinson.webp", "Steven Tait and Huyen Truong with plastic surgeon Dr Darryl Hodgkinson", 1200, 783),
      img("stories/nadin.webp", "Huyen Truong and Steven Tait with James Nadin, CEO of Crown Clinic", 1200, 783),
      img("stories/huyen-naveen.webp", "Huyen Truong in a strategy meeting with plastic surgeon Dr Naveen Somia", 780, 780),
      img("stories/attalla.webp", "Steven Tait and Huyen Truong with cosmetic surgeon Dr Mark Attalla of Chelsea Cosmetics", 1200, 675),
      img("stories/yunaev.webp", "Huyen Truong with cosmetic surgeon Dr Michael Yunaev of Breast & Body Clinic", 1200, 675),
    ],
    phone: img("podcast-phone.webp", "The Online Marketing For Doctors podcast playing on a phone", 360, 760),
  },

  start: {
    heading: "It All Starts With you",
    subheading: "Where Do You Want Your Clinic To Be In 12 Months?",
    body: "Whether you’re looking for more patients, greater financial security, or a clinic that runs without constant firefighting, everything starts with a clear plan.",
    cta: { label: "Book a discovery call", href: BOOK },
    images: [
      img("team-london.webp", "The Online Marketing For Doctors team in London", 560, 420),
      img("surgeon-v3.webp", "A smiling surgeon holding a tablet in the hallway of a modern clinic", 1200, 1600),
      img("team-baaps.webp", "The OMD team at the BAAPS conference stand", 560, 315),
    ],
  },

  locations: {
    heading: "Locations & contact us",
    body: "Our offices are conveniently located across the UK, USA, and Australia — we look forward to hearing from you.",
    email: "contactus@onlinemarketingfordoctors.com",
    offices: [
      {
        city: "Sydney",
        country: "Australia, headquarters",
        lines: ["B407/440 Harris Street", "Ultimo, NSW, 2007"],
        phone: { display: "+61 2 9191 7388", tel: "+61291917388" },
        image: img("city-sydney.webp", "Sydney Harbour at dusk", 1000, 747),
        href: "/au/sydney/",
      },
      {
        city: "London",
        country: "United Kingdom",
        lines: ["3rd Floor, 45 Albemarle Street", "Mayfair, London W1S 4JL"],
        phone: { display: "+44 20 4572 2823", tel: "+442045722823" },
        image: img("city-london.webp", "A Georgian street in Marylebone, London", 1000, 747),
        href: "/uk/london/",
      },
      {
        city: "Melbourne",
        country: "Australia",
        lines: ["58/24-38 Little Bourke St", "Melbourne VIC 3000"],
        phone: { display: "+61 3 9008 6996", tel: "+61390086996" },
        image: img("city-melbourne.webp", "A tram outside Flinders Street Station, Melbourne", 1000, 747),
        href: "/au/melbourne/",
      },
      {
        city: "USA",
        country: "United States",
        lines: ["Serving clinics in New York, Los Angeles,", "Miami, Houston and beyond"],
        image: img("city-usa.webp", "Palm trees and art deco buildings in Miami", 1000, 747),
        href: "/usa/",
      },
    ],
  },

  instagram: {
    kicker: "Follow Us",
    heading: "Follow Us On Instagram For Daily Inspiration & Exclusive Updates!",
    profile: { label: "Follow on Instagram", href: "https://www.instagram.com/onlinemarketingfordoctors/" },
    posts: [
      {
        href: "https://www.instagram.com/p/DgW6MGdxYJ0/",
        kind: "post",
        clinic: "British Face Clinic",
        logo: logo("clients", "british_face_clinic.webp", "British Face Clinic", 135, 118),
        image: img("skin-consult.webp", "A practitioner examining a patient's skin in a bright clinic", 1000, 1000),
        caption: [
          "A fresh new website and around 150% growth in organic traffic. Now that’s a result worth celebrating!",
          "Our client, Mr Mrinal Supriya from British Face Clinic, shares how working with OMD has made a difference to his business.",
          "From redesigning the website to strengthening its SEO and managing Google Ads campaigns, our team has helped British Face Clinic build a stronger digital presence.",
          "And the beauty of growing organic traffic? More opportunities to attract prospective patients without relying entirely on paid advertising.",
          "At OMD, we believe great marketing should keep delivering value over time. That is what our commitment to sustainable, tracked patient growth is all about.",
          "Thank you, Mr Supriya, for your kind words and continued trust in our team. We love being part of your success!",
          "#medicalmarketing #clientresults #seomarketing #plasticsurgerymarketing #omd",
        ],
      },
      {
        href: "https://www.instagram.com/p/DgPHOqDMJrS/",
        kind: "post",
        clinic: "Save Minds",
        logo: logo("clients", "Save-Minds.webp", "Save Minds", 150, 149),
        image: img("laptop-audit.webp", "A laptop showing search visibility results in a clinic office", 1400, 1045),
        caption: [
          "When someone is actively searching for help with treatment-resistant depression, being visible at that exact moment can make a real difference.",
          "For “treatment resistant depression London”, our client Save Minds is appearing prominently across Google Search, helping the business be discovered while people are researching specialist support and comparing treatment options.",
          "This is where SEO goes beyond rankings.",
          "The right visibility can influence who gets noticed, who gets considered and ultimately who receives the enquiry.",
          "For Save Minds, showing up strongly for a highly specific search term means reaching people with clear intent at a critical point in their decision-making journey.",
          "That is the kind of visibility that supports sustainable, tracked patient growth.",
          "#medicalmarketing #seo #googleranking #mentalhealthmarketing #omd",
        ],
      },
      {
        href: "https://www.instagram.com/reel/DgPBlauPdqm/",
        kind: "reel",
        clinic: "Fortes Clinic",
        logo: logo("clients", "fortes-clinic.webp", "Fortes Clinic", 260, 100),
        image: img("team-baaps.webp", "The OMD team meeting clinic owners in person", 560, 315),
        caption: [
          "It's always nice to catch up with our clients in person, especially when we usually work together from different parts of the world.",
          "During our recent trip, we had the chance to visit Dr Saaed, owner of Fortes Clinic, and hear more about his experience working with OMD.",
          "In this reel, he shares a little of that experience, including the improvements he's seen in enquiries and the support he's received from our team.",
          "You can watch his full testimonial on our website or YouTube channel.",
          "And there's more coming! We also sat down with Dr Saaed for a separate interview, so keep an eye out for that one.",
          "#hairtransplantmarketing #medicalmarketing #fortesclinic #omdteam #onlinemarketingfordoctors",
        ],
      },
      {
        href: "https://www.instagram.com/reel/DgMclYvi8QK/",
        kind: "reel",
        clinic: "Dr Mark, facelift surgeon",
        image: img("surgeon.webp", "A smiling surgeon holding a tablet in his clinic", 1400, 1875),
        caption: [
          "What if your biggest problem isn't getting more patients, but making sure they can actually find you?",
          "Dr Mark had 15 years of experience as a facelift surgeon, but his online presence barely reflected his expertise.",
          "So we got to work.",
          "We improved his website, strengthened his Google visibility, introduced a 24/7 AI enquiry system and built a strategy to turn more visitors into consultations.",
          "The result?",
          "Six months later, his patient volume had doubled, and his calendar was fully booked.",
          "He didn't need to become a better surgeon. He needed a marketing system that helped more people discover his work.",
          "That's what we focus on at OMD: Sustainable, Tracked Patient Growth.",
          "Want to find out what's holding your practice back? Book a strategy call with our team.",
          "#medicalmarketing #plasticssurgerymarketing #patientgeneration #clinicgrowth #onlinemarketingfordoctors",
        ],
      },
    ],
  },

  why: {
    kicker: "Why Choose Us",
    heading: "Why Choose Us As Your Medical Marketing Agency",
    body: [
      "We tackle the problem of doctors not having enough patients, by bringing you effective medical marketing strategies to boost your medical practice.",
      "As your goto-medical marketing agency, we can help you reach the prospective patients who need you the most. We’re all about real connections, using strategies that actually work, such as [search engine optimisation (SEO)](/medical-seo-services/), [Google ads](/medical-paid-advertising/), [social media](/facebook-instagram-advertising/) and [content marketing](/medical-content-marketing/) to engage YOUR exact target audience.",
      "Why pick us? Because we get the medical world, and we’ve proven we can bring more patients through your door. We have a ton of industry experience working with medical specialists across the world. Let’s strengthen your online presence and connect you with those who are searching for your medical services.",
    ],
    more: {
      label: "Read more",
      heading: "Achieving Results for Medical Professionals",
      body: [
        "Helping medical professionals succeed is our mission. In today’s fast-moving world, understanding medical marketing is key for your practice to thrive. Without a smart strategy to connect you with the exact people looking for your medical services, your exceptional skills might not lead to success.",
        "Ever heard of Vincent van Gogh? The famous artist who left a big mark on the art world? Surprisingly, he faced money struggles in his life. He made over 2,100 artworks, like the famous “The Starry Night,” but only sold one piece, “The Red Vineyard,” for just $20 when he was alive.",
        "His art only became really valuable years after he passed away. This story shows that having talent isn’t enough if no one knows about you – that’s where marketing comes in.",
        "Working with a medical marketing agency is a game-changer. It’s like having a coach to help you navigate the world of online medical marketing. You’ll save time by not needing to figure it all out on your own. You’ll also save money by avoiding common mistakes.",
        "Our expertise means you don’t need to start from scratch – we have a proven medical marketing strategy that works every time. While you focus on your practice, we’ll handle spreading the word like pros.",
        "Our integrated marketing strategy works! Everything is carefully set up to match your needs. Our effective digital marketing services, boost your online presence, increase patient engagement and turn potential clients into appointments.",
        "So, why not team up with OMD? Together, we can grow your medical practice.",
        "Want to know more? Book a free discovery call with us today.",
      ],
      cta: { label: "Sounds good, please book me in", href: BOOK },
    },
    image: img("easel.webp", "An unfinished painting of sunflowers on an easel in a sunlit studio", 1400, 1738),
    fact: { value: "2,100+", label: "artworks by van Gogh, and one sold in his lifetime" },
  },

  quiz: {
    heading: "Quiz: How Good Is Your Website?",
    body: [
      "This quiz will provide you with an idea of how well your website is currently performing and whether it’s working hard for you?",
      "Please take a 2-minute quiz with your information, and we'll follow up with a comprehensive audit of your website.",
    ],
    cta: { label: "Let’s do the quiz", href: "/quiz-how-good-is-your-website/" },
    image: img("laptop-audit.webp", "A laptop showing a website performance score", 1400, 1045),
  },

  strategy: {
    scarcity: "Spots for {month} are almost gone!",
    heading: "Free 30-Minute Strategy Session",
    body: "Get your 100% FREE no-obligation 30-Minute Strategy Session Call ($500 Value) and we’ll show you our 7-step marketing system framework that help other clinics double their new patients enquiries in less than 12 months.",
    cta: { label: "Book my free session", href: BOOK },
    testimonial: {
      quote:
        "We have been working exclusively with Online Marketing For Doctors for the last eight months, we have seen amazing results with them. They are hands on, they are very approachable and they are very able to do what they promise. They have been delivering what we have agreed on before the start. I have seen an increase of almost 730% in the total number of leads or inquiries that come to the clinic, and this also reflects on the total number of patients that I see for consultations.",
      name: "Mr. Hazem Alfie",
      role: "Consultant Plastic Surgeon, Delta Clinics, London UK",
      photo: img("mr-hazem-alfie.webp", "Mr. Hazem Alfie", 160, 160),
    },
    expectHeading: "What to expect during your one-on-one?",
    expect: [
      { label: "Current Digital Marketing / Website Audit", icon: "audit" },
      { label: "New Patient Generation Blueprint", icon: "blueprint" },
      { label: "Competitor Insights", icon: "competitors" },
      { label: "Expectation Timeline & Exact Pricing", icon: "pricing" },
    ],
    image: img("video-call.webp", "A doctor on a strategy video call with an OMD strategist", 1400, 781),
  },
};
