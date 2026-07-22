import type { Faq } from "./services";

export type CurriculumItem = { title: string; text: string };

export type Program = {
  slug: string;
  navTitle: string;
  heroKicker: string;
  heroTitle: string;
  heroSubtitle: string;
  cardTagline: string;
  cardImage: string;
  metaTitle: string;
  metaDescription: string;
  introHeading: string;
  introParagraphs: string[];
  highlights: string[];
  whoForHeading: string;
  whoForIntro: string;
  whoFor: string[];
  curriculumHeading: string;
  curriculum: CurriculumItem[];
  bonuses?: CurriculumItem[];
  midCtaHeading: string;
  midCtaText: string;
  price?: string;
  faqs: Faq[];
  closingHeading: string;
  closingText: string;
};

export const programs: Program[] = [
  {
    slug: "magnetize-your-love",
    navTitle: "Magnetize Your Love",
    heroKicker: "Signature Program",
    heroTitle: "Magnetize Your Love",
    heroSubtitle:
      "The “Magnetize Your Love” program by Faith Njogu is a relationship and marriage coaching program designed to help singles and couples reignite love, making their relationships more exciting and fulfilling.",
    cardTagline: "An 8-week online journey that helps singles and couples spark deep attraction, revive intimacy, and build relationships that feel alive, passionate, and safe.",
    cardImage: "/images/magnetize-your-love-program.gif",
    metaTitle: "Magnetize Your Love | 8-Week Relationship Coaching Program — Faith Njogu",
    metaDescription:
      "Magnetize Your Love is Faith Njogu's 8-week online relationship coaching program helping singles and couples in Kenya reignite passion, resolve conflict, and build safety.",
    introHeading: "Your Path to a Thriving Relationship",
    introParagraphs: [
      "Magnetize Your Love is an 8-week online relationship coaching program by Faith Njogu, designed to help you transform your relationship into one that feels passionate and deeply fulfilling. Whether you're looking to rekindle a spark, strengthen communication, or build a foundation for lasting happiness, this program equips you with actionable strategies to make your love story shine brighter than ever.",
      "Backed by years of experience and a blend of science, empathy, and proven techniques, Magnetize Your Love goes beyond surface-level advice. Each week, you'll dive into personalized exercises, exclusive insights, and community support to address unique challenges and celebrate relationship wins. With Faith's guidance, you'll not only understand what makes your bond strong — you'll learn to magnetize it, ensuring it remains vibrant through life's ups and downs.",
    ],
    highlights: ["Personalized Strategies", "Accountability Checks", "Reignite Passion", "Resolve Communication"],
    whoForHeading: "Who Is This Program For?",
    whoForIntro:
      "Whether you're writing your first love story or rewriting an existing one, this journey meets you exactly where you are. If you've ever wondered whether there's more depth, passion, and connection waiting for you in relationships, you're not alone. This transformative experience is crafted for those who refuse to settle for surface-level connections and are ready to discover what love looks like when it's fully alive, conscious, and magnetic.",
    whoFor: [
      "Couples seeking to deepen their bond and strengthen emotional intimacy",
      "Individuals aiming to attract healthier, more fulfilling relationships",
      "Partners facing communication gaps or recurring conflicts",
      "Those rebuilding after a breakup, ready to heal and redefine their approach to love",
      "Busy professionals who want to prioritize their relationship without sacrificing time",
      "Anyone eager to move beyond “good enough” and cultivate a relationship that feels electrifying",
    ],
    curriculumHeading: "Program Curriculum",
    curriculum: [
      { title: "Week 1: Overview of Sources of Conflict", text: "Learn to differentiate between the root sources and surface symptoms of relationship problems while mastering the “3 Ds” of conflict prevention." },
      { title: "Week 2: Essential Communication Skills", text: "Develop three primary communication keys rarely taught elsewhere to navigate difficult conversations and prevent conflicts from escalating." },
      { title: "Week 3: Creating Relationship Safety", text: "Build practical tools and techniques for establishing a consistently safe emotional space between you and your partner." },
      { title: "Week 4: Uncover Recurring Conflict Patterns", text: "Uncover your recurring conflict cycles, identify emotional triggers, and learn proven methods to heal persistent relationship wounds." },
      { title: "Week 5: Resolution and Reconnection", text: "Master advanced communication and conflict management strategies designed to restore and deepen your partnership connection." },
      { title: "Week 6: Understanding Personality Types", text: "Explore personality typology to understand yourself and your partner's natural patterns of action and reaction in relationships." },
      { title: "Week 7: Power and True Intimacy", text: "Discover your authentic power, cultivate genuine freedom, and learn the secrets to building deep emotional closeness." },
      { title: "Week 8: Intimacy Beyond Physical", text: "Distinguish between intimacy and sex, maintain passionate connection, and harness masculine/feminine energy for relationship vitality." },
    ],
    midCtaHeading: "Ready to Transform Your Relationship?",
    midCtaText:
      "The “Magnetize Your Love” program covers the practical tools couples need: how to identify what's really causing problems, communicate during difficult moments, and build genuine safety together. Over eight weeks, you'll work through the specific skills that help relationships function well.",
    faqs: [
      {
        q: "What's special about Magnetize Your Love?",
        a: "It's an 8-week structured online program with step-by-step solutions. It offers modules on all major relational issues — communication, conflict, intimacy, and more. Even if only one partner joins, the tools are designed to make change possible.",
      },
      {
        q: "Do we need to commit to a certain number of sessions?",
        a: "No fixed upfront commitment beyond the program. While some coaching arrangements require pre-paying for all sessions, this is more flexible.",
      },
      {
        q: "How often do we meet with the coach?",
        a: "Sessions are spaced with gaps so that clients can integrate learning into daily life. The idea is to see clients less frequently but ensure sustained change.",
      },
      {
        q: "What if I don't live in Nairobi?",
        a: "There are Zoom sessions, and recordings are provided so you can follow along. For Nairobi clients there may be in-person options.",
      },
    ],
    closingHeading: "Transform Your Relationship",
    closingText:
      "Your love story deserves to be extraordinary. With Magnetize Your Love, you'll gain the skills, support, and confidence to build a bond that lasts.",
  },
  {
    slug: "spicy-love-masterclass",
    navTitle: "Spicy Love Masterclass",
    heroKicker: "Signature Masterclass",
    heroTitle: "Spicy Love Masterclass",
    heroSubtitle:
      "The Spicy Love Masterclass gives you practical tools to transform how you and your partner connect, communicate, and create excitement together. This isn't about quick fixes — it's about understanding what's really happening beneath the surface and learning skills that create lasting change.",
    cardTagline: "A focused 4-week masterclass to teach you how to draw love in naturally, resolve lingering conflicts, and create a bond that feels thrilling and secure.",
    cardImage: "/images/ignite-your-love-program.gif",
    metaTitle: "Spicy Love Masterclass | Online Relationship Program — Faith Njogu",
    metaDescription:
      "The Spicy Love Masterclass helps couples break destructive patterns, reconnect with passion, and build lasting communication tools. Enroll online from anywhere.",
    introHeading: "Reconnect with Passion and Understanding",
    introParagraphs: [
      "Are you tired of the same arguments going nowhere? Does your relationship feel stuck in patterns of tension, miscommunication, or emotional distance? The Spicy Love Masterclass is designed to help couples break out of destructive patterns and rediscover what makes their relationship thrive. Rather than focusing on surface-level problems, this program addresses the root causes of relationship struggles and provides concrete tools for creating deeper intimacy and understanding.",
      "Through this intensive online masterclass, you'll discover why traditional relationship advice often fails and learn a different approach — one that actually works. Faith Njogu guides you through proven methods that help couples move from blame and criticism to genuine connection and mutual support.",
    ],
    highlights: ["Personalized Strategies", "Accountability Checks", "Reignite Passion", "Resolve Communication"],
    whoForHeading: "Who Is This Program For?",
    whoForIntro:
      "For couples ready to break the cycle — whether you're newlyweds or longtime partners, this masterclass meets you where you are. This program is designed for people who recognize that their current approach to relationship challenges isn't working and are ready to try something different. You don't need to be in crisis to benefit — many participants are simply looking to deepen their connection and prevent small issues from becoming bigger problems.",
    whoFor: [
      "Couples stuck in cycles of criticism, blame, or recurring arguments",
      "Partners who struggle with communication that leads to shutdowns or escalation",
      "People who want to create more excitement and passion in their relationship",
      "Those who feel emotionally distant from their partner and want to reconnect",
      "Anyone tired of “walking on eggshells” and ready for honest, open communication",
      "Couples who love each other but feel like they're speaking different languages",
    ],
    curriculumHeading: "What You'll Learn",
    curriculum: [
      { title: "The Root Cause Discovery", text: "Uncover the surprising reason behind your relationship struggles and learn what actually needs to change." },
      { title: "Opening Up Your Partner", text: "Practical techniques for creating conversations where both people feel safe to be honest and vulnerable." },
      { title: "The Essential Communication Tool", text: "One simple but powerful method that prevents most conflicts from escalating." },
    ],
    bonuses: [
      { title: "Complete Video Library", text: "Access to all masterclass recordings so you can review and implement at your own pace." },
      { title: "Private Community Access", text: "Join a group of like-minded people working on their relationships." },
      { title: "Personal Coaching Call", text: "Direct time with Faith Njogu to address your specific situation." },
    ],
    midCtaHeading: "Transform How You and Your Partner Connect",
    midCtaText:
      "Stop hoping things will get better on their own. The Spicy Love Masterclass gives you the specific tools and understanding you need to create the relationship you actually want — one where conflicts resolve instead of repeat, where you feel heard and understood, and where passion and intimacy continue to grow.",
    price: "KSh 24,000 or USD $149",
    faqs: [
      {
        q: "Is this program conducted live or can I access it on my own schedule?",
        a: "This is an online masterclass that you can access at your convenience. Once you register, you'll receive login details to access all materials, and the video content is yours to keep and review as needed.",
      },
      {
        q: "Do I need my partner to participate with me?",
        a: "While it's beneficial if both partners participate, many people find value in taking the masterclass individually. The communication tools and insights you'll learn can improve your relationship even if only one person is initially engaged.",
      },
      {
        q: "How long does the masterclass take to complete?",
        a: "The core content is designed to be completed in a few focused sessions, but you'll have lifetime access to review and implement the materials at your own pace.",
      },
      {
        q: "What if I live outside Kenya?",
        a: "The masterclass is available internationally. While payment options include M-Pesa for Kenyan participants, international participants can pay via other methods.",
      },
      {
        q: "Is there ongoing support after the masterclass?",
        a: "Yes, you'll gain access to a private community of participants and receive a personal coaching call with Faith to address your specific questions and situations.",
      },
      {
        q: "What's the investment for this program?",
        a: "The Spicy Love Masterclass is available for KSh 24,000 or USD $149. This includes all core content, bonus materials, community access, and your personal coaching call.",
      },
      {
        q: "What if the approach doesn't work for our specific situation?",
        a: "The methods taught in this masterclass are based on proven relationship psychology and have been tested with hundreds of couples. Every situation is unique, which is why the personal coaching call is included to help you apply the concepts to your specific circumstances.",
      },
    ],
    closingHeading: "Fix and Spice Up Your Love Life",
    closingText:
      "Complete the form below to secure your spot and receive instant access to materials that will change how you connect with your partner.",
  },
];

export function getProgram(slug: string) {
  return programs.find((p) => p.slug === slug);
}
