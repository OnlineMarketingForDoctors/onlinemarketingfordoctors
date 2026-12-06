import type { NavItem } from "./types";

/*
 * Main menu. Same sections and order as the old onlinemarketingfordoctors.com
 * menu, and the old URLs, so that existing links keep working.
 */
export const navigation: NavItem[] = [
  {
    label: "About",
    panel: "sm",
    columns: [
      {
        _type: "groups",
        groups: [
          {
            links: [
              { label: "About Us", href: "/about-us/" },
              {
                label: "Meet Our Directors",
                children: [
                  { label: "About Huyen Truong", href: "/about-huyen-truong/" },
                  { label: "About Steven Tait", href: "/about-steven-tait/" },
                ],
              },
              { label: "Meet Our Team", href: "/meet-our-team/" },
              { label: "How We Roll", href: "/how-we-roll/" },
            ],
          },
        ],
      },
    ],
  },
  {
    label: "Services",
    panel: "wide",
    columns: [
      {
        _type: "groups",
        groups: [
          {
            heading: "Strategy",
            links: [
              { label: "Digital Marketing Strategy", href: "/digital-marketing-strategy/" },
              { label: "Patient Generation Blueprint", href: "/patient-generation-blueprint/" },
              { label: "Online Presence Analysis", href: "/medical-online-presence-analysis/" },
              { label: "Referral Marketing", href: "/referral-marketing/" },
            ],
          },
          {
            heading: "Websites and apps",
            links: [
              {
                label: "Web Design & Development",
                href: "/medical-web-design/",
                children: [
                  { label: "Pricing Proposal", href: "/web-design-quote/" },
                  { label: "Website Audit", href: "/website-audit/" },
                ],
              },
              { label: "App Development", href: "/app-development-services/" },
            ],
          },
        ],
      },
      {
        _type: "groups",
        groups: [
          {
            heading: "Get found",
            links: [
              { label: "Search Engine Optimisation", href: "/medical-seo-services/" },
              { label: "Google Advertising", href: "/medical-paid-advertising/" },
              { label: "Facebook & Instagram Advertising", href: "/facebook-instagram-advertising/" },
              { label: "Content Marketing", href: "/medical-content-marketing/" },
            ],
          },
          {
            heading: "Reputation",
            links: [
              { label: "Reputation Management", href: "/reputation-building/" },
              { label: "PR and Digital Media Services", href: "/pr-and-digital-media-services/" },
            ],
          },
        ],
      },
      {
        _type: "groups",
        groups: [
          {
            heading: "AI and follow-up",
            links: [
              { label: "24/7 AI Patient Coordinator", href: "/ai-assistant-for-medical-clinics/" },
              { label: "AI Marketing Services", href: "/ai-marketing/" },
              { label: "Sales Funnel", href: "/medical-sales-funnel/" },
              { label: "CRM For Medical Practices", href: "/crm-for-medical-practices/" },
              { label: "Email Marketing", href: "/medical-email-marketing/" },
            ],
          },
          {
            heading: "Photo and video",
            links: [
              { label: "Photography", href: "/photography/" },
              { label: "Videography", href: "/videography/" },
            ],
          },
        ],
      },
    ],
    feature: {
      number: "20",
      text: "services, one team, every enquiry tracked to a booking",
      cta: "See all services",
      href: "/services/",
    },
  },
  {
    label: "Who We Help",
    panel: "wide",
    columns: [
      {
        _type: "groups",
        groups: [
          {
            heading: "Surgical and cosmetic",
            links: [
              {
                label: "Plastic Surgeons",
                href: "/plastic-surgeon-marketing/",
                children: [
                  { label: "Web Design For Cosmetic & Plastic Surgeons", href: "/web-design-for-cosmetic-plastic-surgeons/" },
                ],
              },
              {
                label: "Hair Transplant Clinics",
                href: "/hair-transplant-marketing/",
                children: [
                  { label: "Hair Transplant Email Automation", href: "/email-automations-hair-transplant/" },
                  { label: "Hair Transplant Sales Funnel", href: "/hair-transplant-sales-funnel/" },
                ],
              },
              { label: "Aesthetic Clinics", href: "/marketing-for-aesthetic-clinics/" },
              { label: "Dermatologists", href: "/dermatologists/" },
              { label: "Weight Loss Surgery Clinics", href: "/marketing-for-weight-loss-surgery-clinics/" },
            ],
          },
        ],
      },
      {
        _type: "groups",
        groups: [
          {
            heading: "Specialists",
            links: [
              {
                label: "Orthopaedic Surgeons",
                href: "/orthopaedic-surgeons/",
                children: [{ label: "Web Design For Orthopaedic Surgeons", href: "/web-design-for-orthopaedic-surgeons/" }],
              },
              {
                label: "Rheumatologists",
                href: "/rheumatologists/",
                children: [{ label: "Web Design For Rheumatologists", href: "/web-design-for-rheumatologists/" }],
              },
              { label: "Ophthalmologists", href: "/ophthalmology-marketing/" },
              { label: "Vein Clinics", href: "/vein-surgeons/" },
              { label: "Vasectomy Clinics", href: "/vasectomy-marketing/" },
            ],
          },
        ],
      },
      {
        _type: "groups",
        groups: [
          {
            heading: "Health and primary care",
            links: [
              { label: "Mental Health Clinics", href: "/marketing-for-mental-health-clinics/" },
              { label: "Men & Women Health Doctors", href: "/men-women-health-doctors/" },
              { label: "Chiropractors", href: "/chiropractors/" },
              { label: "GP Practices", href: "/gp-practice-marketing/" },
              { label: "Dentists", href: "/dental-marketing/" },
              { label: "Veterinary Practices", href: "/veterinary-seo/" },
            ],
          },
        ],
      },
    ],
  },
  {
    label: "Shop",
    panel: "sm",
    columns: [
      {
        _type: "groups",
        groups: [
          {
            links: [
              { label: "Shop", href: "/shop/" },
              { label: "Practice Acceleration Programs", href: "/practice-acceleration-programs/" },
            ],
          },
        ],
      },
    ],
  },
  {
    label: "OMD Media",
    panel: "sm",
    columns: [
      {
        _type: "groups",
        groups: [
          {
            links: [
              { label: "OMD TV", href: "/omd-tv/" },
              { label: "OMD Podcasts", href: "/podcast/" },
              { label: "OMD Guest Podcasts", href: "/podcast-guests/" },
              { label: "OMD Media Mentions", href: "/media-coverage/" },
              { label: "Event Gallery", href: "/event-gallery/" },
              { label: "Blog / News", href: "/blog/" },
            ],
          },
        ],
      },
    ],
  },
  {
    label: "Our Work",
    panel: "sm",
    columns: [
      {
        _type: "groups",
        groups: [
          {
            links: [
              { label: "Case Studies", href: "/case-studies/" },
              { label: "Project Portfolio", href: "/our-work/" },
              { label: "Success Stories", href: "/testimonials/" },
            ],
          },
        ],
      },
    ],
  },
  {
    label: "Contact",
    panel: "sm",
    columns: [
      {
        _type: "groups",
        groups: [
          {
            links: [
              { label: "Contact Us", href: "/contact-us/" },
              { label: "Book a Discovery Call", href: "/discovery-call-booking/" },
              { label: "Book a Strategy Call", href: "/strategy-call-booking/" },
              { label: "Book a Lunch & Learn Training", href: "/lunch-learn-booking/" },
              { label: "Locations", href: "/contact-us/#locations" },
              { label: "Parking Information", href: "/contact-us/#parking" },
            ],
          },
        ],
      },
    ],
  },
  {
    label: "More",
    panel: "wide",
    columns: [
      {
        _type: "groups",
        groups: [
          {
            heading: "Resource Centre",
            headingHref: "/resource-centre/",
            links: [
              { label: "For Aesthetic Clinics", href: "/resource-centre-for-aesthetic-clinics/" },
              { label: "For Hair Transplant Clinics", href: "/resource-centre-for-hair-transplant-clinics/" },
              { label: "For Medical & Healthcare Clinics", href: "/resource-centre-for-other-medical-clinics/" },
              { label: "For Ophthalmology Clinics", href: "/resource-centre-for-ophthalmology-clinics/" },
              { label: "For Orthopedic Clinics", href: "/resource-centre-for-orthopedic-clinics/" },
              { label: "For Vein Clinics", href: "/resource-centre-for-vein-clinics/" },
            ],
          },
          {
            heading: "Free tools",
            links: [
              { label: "AHPRA Compliance Check Tool", href: "/free-ahpra-compliance-checker/" },
              { label: "Quiz: How Good Is Your Website?", href: "/quiz-how-good-is-your-website/" },
            ],
          },
        ],
      },
      {
        _type: "groups",
        groups: [
          {
            heading: "Learn",
            links: [
              { label: "Ebooks", href: "/resources/" },
              { label: "Webinars", href: "/webinars/" },
              {
                label: "Free Training Events",
                href: "/free-trainings/",
                children: [
                  { label: "For Aesthetic Clinics", href: "/free-trainings/#tab-aesthetic" },
                  { label: "For Hair Transplant Clinics", href: "/free-trainings/#tab-hair-transplant" },
                  { label: "For Vein Clinics", href: "/free-trainings/#tab-vein" },
                  { label: "For Orthopedic Clinics", href: "/free-trainings/#tab-orthopedic" },
                  { label: "For Ophthalmology Clinics", href: "/free-trainings/#tab-ophthalmology" },
                  { label: "For Other Types of Clinics", href: "/free-trainings/#tab-other" },
                ],
              },
            ],
          },
          {
            heading: "Events",
            headingHref: "/events/",
            links: [
              { label: "FUE Europe Conference 2026", href: "/fue-europe-conference/" },
              { label: "ISHRS Conference 2026", href: "/ishrs-conference/" },
              { label: "ISAPS Conference 2026", href: "/isaps-conference/" },
              { label: "ESCRS Congress 2026", href: "/escrs-conference/" },
              { label: "Event Gallery", href: "/event-gallery/" },
            ],
          },
        ],
      },
      {
        _type: "locations",
        locations: {
          heading: "Locations",
          regions: [
            {
              label: "Australia",
              href: "/au/",
              cities: [
                { label: "Sydney", href: "/au/sydney/" },
                { label: "Melbourne", href: "/au/melbourne/" },
                { label: "Brisbane & Gold Coast", href: "/au/brisbane/" },
                { label: "Adelaide", href: "/au/adelaide/" },
                { label: "Perth", href: "/au/perth/" },
              ],
            },
            {
              label: "UK",
              href: "/uk/",
              cities: [
                { label: "London", href: "/uk/london/" },
                { label: "Manchester", href: "/uk/manchester/" },
                { label: "Birmingham", href: "/uk/birmingham/" },
                { label: "Liverpool", href: "/uk/liverpool/" },
                { label: "Leeds", href: "/uk/leeds/" },
                { label: "Newcastle", href: "/uk/newcastle/" },
                { label: "Sheffield", href: "/uk/sheffield/" },
                { label: "Southampton", href: "/uk/southampton/" },
                { label: "Portsmouth", href: "/uk/portsmouth/" },
              ],
            },
            {
              label: "Scotland and Ireland",
              cities: [
                { label: "Glasgow", href: "/scotland/glasgow/" },
                { label: "Dublin", href: "/ireland/dublin/" },
              ],
            },
            {
              label: "USA",
              href: "/usa/",
              cities: [
                { label: "Houston", href: "/usa/houston/" },
                { label: "New York", href: "/usa/new-york/" },
                { label: "Los Angeles", href: "/usa/los-angeles/" },
                { label: "Chicago", href: "/usa/chicago/" },
                { label: "Dallas", href: "/usa/dallas/" },
                { label: "Philadelphia", href: "/usa/philadelphia/" },
                { label: "Washington", href: "/usa/washington/" },
                { label: "Phoenix", href: "/usa/phoenix/" },
                { label: "Atlanta", href: "/usa/atlanta/" },
                { label: "Miami", href: "/usa/miami/" },
              ],
            },
            {
              label: "Canada",
              cities: [
                { label: "Montreal", href: "/canada/montreal/" },
                { label: "Toronto", href: "/canada/toronto/" },
                { label: "Vancouver", href: "/canada/vancouver/" },
              ],
            },
            {
              label: "Asia, Türkiye and Europe",
              cities: [
                { label: "Dubai", href: "/asia/dubai/" },
                { label: "Singapore", href: "/asia/singapore/" },
                { label: "Istanbul", href: "/turkiye/istanbul/" },
                { label: "Europe", href: "/europe/" },
              ],
            },
          ],
        },
      },
      {
        _type: "groups",
        groups: [
          {
            heading: "Company",
            links: [
              { label: "FAQs", href: "/faqs/" },
              { label: "Strategic Partners", href: "/strategic-partners/" },
              { label: "Client Feedback", href: "/client-feedback/" },
              { label: "Leave a Review", href: "/leave-review/" },
              { label: "Careers", href: "/careers/" },
              { label: "Online Payment Portal", href: "/payment/" },
            ],
          },
        ],
      },
    ],
  },
];
