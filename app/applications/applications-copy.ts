// The Applications page's text. Deadlines, application links and the curriculum come from
// Cosmic instead (see app/applications/README.md).

export type Faq = {
  question: string;
  answer: string;
};

export const highSchoolCopy = {
  header: "Are you a high school student interested in starting your own business?",
  sectionTitle: "YEP Fall Incubator",
  description: [
    "Let’s build your dream business from scratch, together!",
    "Our semester incubator is an 8-10 week program that teaches entrepreneurship concepts and skills, helping students start their own ventures. We meet every Wednesday evening, bringing in guest speakers and venture support!",
    "Our program culminates in a Sales Night where our students pitch their ventures they worked on in the program!",
  ],
  yep1Prompt: "No prior entrepreneurship experience?",
  yep2Prompt: "Already started a business or completed YEP 1.0 and ready to take it to the next level?",
  faqs: [
    {
      question: "Who can apply to YEP? Do I need a business idea or prior experience?",
      answer:
        "No prior entrepreneurship experience is needed! Any high school student in the Greater Providence area who is curious about entrepreneurship or excited to start their own business is welcome to apply!",
    },
    {
      question: "Is YEP free to join?",
      answer:
        "Yes! YEP is completely free to join, with no tuition fees. We also provide free dinner at 6:30 PM after each weekly session.",
    },
    {
      question: "How can I get to Brown University’s campus for YEP sessions?",
      answer:
        "Students are encouraged to arrange their own transportation to Brown’s campus. RIPTA transportation aid is available for those who need it!",
    },
    {
      question: "How does the application process work?",
      answer:
        "Fill out a short application and tell us about yourself and your passion for entrepreneurship! We’ll send acceptance decisions, waivers, and first-day details approximately 1-2 weeks before the program starts.",
    },
    {
      question: "What’s the difference between YEP! 1.0, YEP! 2.0, and the YEP! Summer?",
      answer:
        "YEP! 1.0 is for beginners looking to turn their ideas into businesses through planning and prototyping. YEP! 2.0 is for students with existing businesses ready to grow, offering more personalized mentorship, hands-on work time, selling opportunities, and grant support. The Summer Program covers the same content as YEP 1.0, condensed into a 4-5 day experience!",
    },
    {
      question: "How much time do I need to commit?",
      answer:
        "YEP meets for 1.5 hours each week, with 1-2 hours of light homework to apply what you learn to build your business. Remember, you get out what you put in! The more passion and effort you bring, the more your business can grow!",
    },
  ] satisfies Faq[],
};

export const collegeCopy = {
  header: "Are you a Brown student interested in teaching and empowering young entrepreneurs?",
  sectionTitle: "The YEP Team",
  description: [
    "No prior entrepreneurship experience required!",
    "We’re recruiting for all frontend and backend positions.",
  ],
  faqs: [{ question: "What roles are available at YEP?", answer: "[Answer to be added]" }] satisfies Faq[],
};
