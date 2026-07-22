export type Faq = { q: string; a: string };

export type Service = {
  slug: string;
  navTitle: string;
  heroKicker: string;
  heroTitle: string;
  cardTagline: string;
  cardImage: string;
  detailImage: string;
  metaTitle: string;
  metaDescription: string;
  introHeading: string;
  introParagraphs: string[];
  secondaryHeading: string;
  secondarySubheading: string;
  secondaryParagraphs: string[];
  bullets?: string[];
  faqs: Faq[];
  closingHeading: string;
  closingText: string;
  closingCta: string;
};

export const services: Service[] = [
  {
    slug: "marriage-counseling",
    navTitle: "Marriage Counseling",
    heroKicker: "Marriage Counseling in Nairobi",
    heroTitle: "Rebuild Trust & Connection",
    cardTagline: "Revitalize your marriage and rediscover the joy of being partners in life.",
    cardImage: "/images/marriage-counseling-kenya-faith-njogu-270x300.png",
    detailImage: "/images/marriage-counseling-kenya-faith-njogu-768x853.png",
    metaTitle: "Marriage Counseling in Nairobi | Rebuild Trust & Connection — Faith Njogu",
    metaDescription:
      "Certified marriage counselor in Nairobi, Kenya helping couples resolve conflict, heal from betrayal, and rebuild trust. Book a session with Faith Njogu today.",
    introHeading: "What Is Marriage Counseling?",
    introParagraphs: [
      "Many Kenyan couples believe that if they've stayed together this long, they should be able to “push through” on their own. But marriage isn't meant to be endured in silence — especially when conversations turn to arguments, affection fades into routine, or wounds from betrayal, financial stress, or family pressure go unaddressed. Waiting often deepens the divide, leaving couples feeling more like roommates than partners.",
      "Faith Njogu is a certified marriage counselor in Kenya with over a decade of experience helping couples resolve their marital issues and find a pathway back to each other. She helps married couples uncover what's broken, understand why it hurts, and rebuild — not to perfection, but to authenticity, safety, and renewed commitment.",
    ],
    secondaryHeading: "Rediscover the Love That Brought You Together",
    secondarySubheading: "Because your story isn't over — it's ready for its next chapter",
    secondaryParagraphs: [
      "Marriage counseling with Faith doesn't focus on blame or rehashing the past. Instead, it gently guides you and your partner toward understanding each other's emotional worlds — the fears, hopes, and unspoken needs that fuel your conflicts. You'll learn how to break destructive cycles, speak without escalating, and listen without defensiveness.",
      "Whether you're healing from infidelity, navigating in-law tensions, or simply feeling emotionally distant, these sessions create space for honesty, empathy, and repair — often for the first time in years.",
    ],
    faqs: [
      {
        q: "Is marriage counseling only for couples on the verge of divorce?",
        a: "Not at all. Many couples seek counseling to strengthen a good marriage, improve communication, or navigate life transitions like parenting, job changes, or empty nesting. It's for any couple ready to grow — not just those in crisis.",
      },
      {
        q: "What if my spouse refuses to come?",
        a: "You can still benefit from individual sessions. Often, when one partner begins to change, it creates space for the other to join later. Faith supports you whether you come alone or together.",
      },
      {
        q: "How long does marriage counseling take to show results?",
        a: "Many couples notice positive shifts within 4–8 sessions. Deeper healing may take longer, depending on the issues. Faith creates a personalized plan based on your pace and goals.",
      },
      {
        q: "Will the counselor take sides or blame one partner?",
        a: "No. Faith remains neutral and focuses on the relationship as a system. Her goal is to help both partners feel heard and find solutions that work for the marriage — not to assign fault.",
      },
      {
        q: "Is everything we discuss confidential?",
        a: "Absolutely. All sessions are strictly confidential, following professional ethical standards. Your privacy and emotional safety are always protected.",
      },
      {
        q: "Can we attend if we're from different faiths, or backgrounds?",
        a: "Yes. Faith specializes in helping intercultural and interfaith couples navigate differences with respect, understanding, and practical strategies that honor both partners' values.",
      },
    ],
    closingHeading: "Your Marriage Deserves This Chance — Take the First Step Today",
    closingText: "Take the first step toward a more passionate and fulfilling marriage with Faith Njogu's expert marriage counseling.",
    closingCta: "Start Your Coaching Journey",
  },
  {
    slug: "couples-therapy",
    navTitle: "Couples Therapy",
    heroKicker: "Couples Therapy in Nairobi",
    heroTitle: "Heal & Reconnect",
    cardTagline: "Transform conflict into connection and rebuild the love that brought you together.",
    cardImage: "/images/couples-therapy-kenya-faith-njogu-270x300.png",
    detailImage: "/images/couples-therapy-kenya-faith-njogu-768x853.png",
    metaTitle: "Couples Therapy in Nairobi, Kenya | Heal & Reconnect — Faith Njogu",
    metaDescription:
      "Professional couples therapy in Nairobi with Faith Njogu. Rebuild trust, improve communication, and reconnect emotionally with evidence-based support.",
    introHeading: "What Is Couples Therapy?",
    introParagraphs: [
      "Couples therapy is a professional, evidence-based form of psychotherapy designed to help partners improve communication, resolve conflicts, rebuild intimacy, and strengthen emotional connection. Unlike general counseling, couples therapy focuses on the dynamics between two people — exploring how each partner's behaviors, emotions, and beliefs impact the relationship.",
      "At Faith Njogu Global, we offer compassionate, effective couples therapy rooted in psychological principles and tailored to the unique cultural, social, and spiritual realities of Kenyan families. Whether you're facing marital strain, communication breakdowns, infidelity, or growing apart, our therapy sessions provide a safe space to heal together.",
    ],
    secondaryHeading: "Transforming Relationships Through Professional Therapy",
    secondarySubheading: "Empowering Couples to Heal, Reconnect and Grow Together",
    secondaryParagraphs: [
      "Faith Njogu is a certified marriage counselor and licensed therapist with over a decade of experience helping couples in Kenya rebuild trust, restore intimacy, and rediscover love. Whether you're newly married, have been together for years, or are considering separation, couples therapy can help you:",
    ],
    bullets: [
      "Understand the root causes of conflict",
      "Improve communication and emotional intimacy",
      "Rebuild trust after betrayal or infidelity",
      "Resolve recurring arguments and emotional distance",
    ],
    faqs: [
      {
        q: "What happens in couples therapy?",
        a: "In couples therapy, both partners meet with the therapist to explore relationship patterns, express feelings, and learn tools to improve communication and connection. Sessions are collaborative and focused on solutions.",
      },
      {
        q: "Do we need to be married to attend couples therapy?",
        a: "No. Couples therapy is open to all committed partnerships — whether engaged, cohabiting, or married. The goal is to strengthen the bond between two people who care about each other.",
      },
      {
        q: "Can we attend if only one of us wants therapy?",
        a: "While ideal when both attend, individual therapy can also be helpful. Faith often works with one partner first to build insight and then invites the other into joint sessions.",
      },
      {
        q: "How long does couples therapy take?",
        a: "Most couples see progress within 6–12 sessions, though longer-term work may be needed depending on complexity. Faith creates a personalized plan based on your goals.",
      },
      {
        q: "Is everything we discuss confidential?",
        a: "Yes. All therapy sessions are strictly confidential, following professional ethics and privacy standards. Information shared remains private unless there is risk of harm.",
      },
      {
        q: "Is couples therapy only for couples in crisis?",
        a: "No. Many couples come for prevention — to improve communication before problems escalate, or to deepen intimacy in a stable relationship.",
      },
    ],
    closingHeading: "Your Journey to a More Passionate, Fulfilled Relationship Begins Now",
    closingText: "Take the first step toward a more passionate and fulfilling relationship with Faith Njogu's expert coaching.",
    closingCta: "Start Your Coaching Journey",
  },
  {
    slug: "pre-marital-counseling",
    navTitle: "Pre-Marital Counseling",
    heroKicker: "Pre-Marital Counseling in Nairobi",
    heroTitle: "Start Your Marriage Strong",
    cardTagline: "Lay a strong foundation for your future together by navigating expectations, values, and communication early.",
    cardImage: "/images/pre-marital-counseling-kenya-faith-njogu-270x300.png",
    detailImage: "/images/pre-marital-counseling-kenya-faith-njogu-768x853.png",
    metaTitle: "Pre-Marital Counseling in Nairobi, Kenya | Faith Njogu",
    metaDescription:
      "Prepare for marriage with confidence. Pre-marital counseling in Nairobi covering communication, finances, family, and expectations — with a certificate on completion.",
    introHeading: "What Is Pre-Marital Counseling?",
    introParagraphs: [
      "Pre-marital counseling is a proactive, structured process designed to help engaged couples build a strong, healthy, and lasting marriage — before walking down the aisle. It's not about fixing problems — it's about preventing them.",
      "At Faith Njogu Global, we offer compassionate, practical, and culturally grounded pre-marital counseling tailored to the realities of modern Kenyan couples. Whether you're planning a traditional wedding, a civil union, or blending families, our sessions help you align your values, expectations, and communication styles — so you begin married life with clarity, confidence, and connection.",
    ],
    secondaryHeading: "The Strongest Marriages Are Built on Love and Preparation",
    secondarySubheading: "Start Your Marriage Right — Before the Wedding Day",
    secondaryParagraphs: [
      "Many couples walk into marriage believing that love is all they need to make it last. But the truth is, even the deepest love can be shaken by unspoken expectations, financial stress, cultural pressures, or communication breakdowns that no one warned them about. In Kenya — where family, faith, and tradition play such powerful roles — entering marriage without honest conversations and emotional tools is like building a home on sand. Pre-marital counseling with Faith Njogu gives you the chance to uncover hidden assumptions, align your dreams, and learn how to truly hear and support each other — long before the wedding cake is cut.",
    ],
    faqs: [
      {
        q: "Do we need pre-marital counseling if we're already getting along?",
        a: "Absolutely. Counseling isn't for “broken” couples — it's for smart couples. Even the happiest pairs benefit from learning how to navigate future stressors together.",
      },
      {
        q: "How many sessions are required?",
        a: "Typically 4–8 sessions, depending on your needs. Faith tailors the program to your pace and priorities.",
      },
      {
        q: "Can we attend if we're from different religions?",
        a: "Yes! Faith specializes in helping intercultural and interfaith couples navigate differences with respect, understanding, and practical tools.",
      },
      {
        q: "Is this only for Christian couples?",
        a: "No. Faith works with couples of all faiths and backgrounds. Her approach is inclusive, respectful, and focused on your unique relationship.",
      },
      {
        q: "Will we be judged for living together or having children before marriage?",
        a: "Never. Faith's practice is non-judgmental and focused on helping you build the healthiest possible future — no matter your past.",
      },
      {
        q: "Can we get a certificate for church or legal purposes?",
        a: "Yes. Upon completion, Faith provides a Pre-Marital Counseling Certificate accepted by most churches and institutions in Kenya.",
      },
    ],
    closingHeading: "Start Your Marriage With Confidence",
    closingText: "Invest in your love with professional guidance that prepares you for a lifetime of partnership, joy, and growth.",
    closingCta: "Start Your Coaching Journey",
  },
  {
    slug: "relationship-coaching",
    navTitle: "Relationship Coaching",
    heroKicker: "Relationship Coaching in Nairobi",
    heroTitle: "Build Fulfilling Relationships",
    cardTagline: "Rebuild trust, deepen intimacy, and spark meaningful connection with personalized coaching and support.",
    cardImage: "/images/relationship-coaching-kenya-faith-njogu-270x300.png",
    detailImage: "/images/relationship-coaching-kenya-faith-njogu-768x853.png",
    metaTitle: "Relationship Coach in Nairobi, Kenya | Faith Njogu",
    metaDescription:
      "Work with a certified relationship coach in Nairobi. Practical, forward-focused coaching for singles and couples ready to build passionate, fulfilling relationships.",
    introHeading: "What Is Relationship Coaching?",
    introParagraphs: [
      "Relationship coaching is a transformative approach to building stronger, more fulfilling connections in your love life. Unlike traditional therapy that often explores past wounds and trauma, relationship coaching focuses on where you want to go and how to get there. It's about creating the relationship future you desire through practical skills, clear communication strategies, and actionable steps that produce real results.",
      "Faith Njogu offers expert relationship coaching and marriage counseling designed to help individuals and couples overcome challenges, reignite romance, and create healthy, exciting partnerships. Using practical techniques and personalized support, she guides clients to improve communication, rebuild trust, and strengthen emotional intimacy.",
    ],
    secondaryHeading: "Empower Your Relationship With Expert Coaching",
    secondarySubheading: "Empowering Couples and Individuals to Build Passionate, Fulfilling Relationships",
    secondaryParagraphs: [
      "Faith Njogu's relationship coaching services are designed to meet you exactly where you are in your relationship journey. Her signature programs have helped hundreds of individuals and couples across Kenya create the loving, passionate relationships they've always wanted.",
      "The transformation that occurs through Faith's coaching approach extends far beyond solving immediate problems. Clients develop a deep understanding of relationship dynamics, emotional intelligence, and communication mastery that serves them throughout their lives.",
    ],
    faqs: [
      {
        q: "What is relationship coaching?",
        a: "Relationship coaching helps you set and achieve goals to improve your personal connections and emotional intimacy.",
      },
      {
        q: "Do you offer virtual sessions?",
        a: "Yes! Virtual sessions are just as effective and offer convenience and privacy. We also offer in-person sessions in Nairobi.",
      },
      {
        q: "What if my partner doesn't believe in coaching?",
        a: "This is common. Individual coaching helps you create positive changes that often inspire partner participation. We have strategies specifically for this situation.",
      },
      {
        q: "How much does relationship coaching cost?",
        a: "Investment varies based on your needs. We offer single sessions, program packages, and payment plans. Your free consultation will include clear pricing for your situation.",
      },
      {
        q: "What if my partner is unwilling to attend?",
        a: "Faith provides strategies that can benefit you individually while encouraging partner involvement.",
      },
      {
        q: "Is everything we discuss confidential?",
        a: "Absolutely. All coaching conversations are completely confidential and conducted in a judgment-free, safe environment.",
      },
    ],
    closingHeading: "Your Journey to a More Passionate, Fulfilled Relationship Begins Now",
    closingText: "Take the first step toward a more passionate and fulfilling relationship with Faith Njogu's expert coaching.",
    closingCta: "Start Your Coaching Journey",
  },
  {
    slug: "personal-therapy",
    navTitle: "Personal Therapy",
    heroKicker: "Personal Therapy in Nairobi",
    heroTitle: "Reclaim Your Peace",
    cardTagline: "Heal, grow, and develop the self-awareness that transforms all your relationships.",
    cardImage: "/images/personal-therapy-kenya-faith-njogu-270x300.png",
    detailImage: "/images/personal-therapy-kenya-faith-njogu-768x853.png",
    metaTitle: "Personal Therapy in Nairobi, Kenya | Reclaim Your Peace — Faith Njogu",
    metaDescription:
      "Confidential personal therapy in Nairobi for anxiety, grief, burnout, and self-worth. Heal your story with Faith Njogu — in person or via secure virtual sessions.",
    introHeading: "What Is Personal Therapy?",
    introParagraphs: [
      "Life — with its pressures of work, family, finances, and societal expectations — can leave even the strongest individuals feeling overwhelmed, anxious, or emotionally drained. Personal therapy offers you a sacred, confidential space to unpack what's weighing you down, understand your emotions, and begin to heal — not to become someone else, but to return to yourself.",
      "Whether you're healing from childhood wounds, coping with loss, managing anxiety or depression, or simply feeling lost in the noise of daily life, Faith meets you with warmth, wisdom, and zero judgment. Rooted in professional psychology and deeply aware of Kenyan cultural and spiritual contexts, she helps you untangle your pain, rebuild your inner foundation, and step forward with clarity, courage, and renewed purpose.",
    ],
    secondaryHeading: "Walk Through Life With Confidence, Calm, and Clarity",
    secondarySubheading: "Heal your heart. Reclaim your peace. Live fully — again.",
    secondaryParagraphs: [
      "Personal therapy with Faith Njogu helps you do more than cope — it helps you reclaim your life. You'll uncover the roots of recurring patterns, learn tools for stress, boundaries, and self-worth, and feel more in control of how you respond to life.",
      "Clients often describe feeling lighter, more confident, and connected to what matters. Therapy isn't about “fixing” you. It's about honoring your story, regaining your voice, and rediscovering the person you were always meant to be.",
    ],
    faqs: [
      {
        q: "Is personal therapy only for people with “serious” mental illness?",
        a: "Not at all. Therapy is for anyone feeling stuck, overwhelmed, or emotionally drained — whether you're facing anxiety, grief, burnout, low self-esteem, or just need space to process life. You don't need a diagnosis to deserve support.",
      },
      {
        q: "What happens in a personal therapy session?",
        a: "Sessions are a safe, confidential conversation where you explore your thoughts, feelings, and experiences at your own pace. Faith listens deeply, asks thoughtful questions, and helps you gain insight and coping tools — all in a judgment-free space.",
      },
      {
        q: "How long does therapy take to work?",
        a: "Many clients feel relief after just a few sessions. Lasting change often takes 6–12 sessions or more, depending on your goals. Faith tailors the journey to your unique needs and pace.",
      },
      {
        q: "Will I be judged for my beliefs, background, or lifestyle?",
        a: "Never. Faith welcomes clients of all faiths, tribes, genders, and lifestyles. Her approach is inclusive, respectful, and focused on your emotional well-being — not conformity.",
      },
      {
        q: "Can I attend therapy if I'm not in Nairobi?",
        a: "Yes. Faith offers secure virtual sessions via Zoom or WhatsApp — perfect for clients in Mombasa, Kisumu, Nakuru, Eldoret, or rural counties across Kenya.",
      },
      {
        q: "Is everything I share really confidential?",
        a: "Absolutely. Your privacy is protected by professional ethics and Kenyan counseling standards. Nothing leaves the room unless there's risk of harm to yourself or others.",
      },
    ],
    closingHeading: "It's Time to Put Your Healing First",
    closingText: "You deserve a space where your story is safe, your pain is understood, and your healing matters. Faith is here to walk with you as you find your way back to peace.",
    closingCta: "Get Started",
  },
  {
    slug: "financial-coaching",
    navTitle: "Financial Coaching",
    heroKicker: "Financial Coaching for Couples in Kenya",
    heroTitle: "Couples Financial Coaching",
    cardTagline: "Create financial harmony that strengthens rather than strains your relationship.",
    cardImage: "/images/finance-coaching-kenya-faith-njogu-270x300.png",
    detailImage: "/images/finance-coaching-kenya-faith-njogu-768x853.png",
    metaTitle: "Couples Financial Coaching in Kenya | Faith Njogu",
    metaDescription:
      "Build financial harmony with your partner. Couples financial coaching in Nairobi helps you align money goals, communicate openly, and reduce financial conflict.",
    introHeading: "What Is Couples' Financial Coaching?",
    introParagraphs: [
      "Couples Financial Coaching is a comprehensive, transformative approach that guides couples from financial stress and conflict to a unified, secure future. It goes beyond simple budgeting, focusing on using money discussions as a gateway to deeper connection, rebuilding trust and emotional intimacy.",
      "This coaching program equips you and your partner with a tailored financial strategy while teaching essential communication tools. You'll learn to navigate financial challenges together, reignite romance, and co-create a thriving partnership that grows stronger over time.",
      "The ultimate goal? A fulfilling, wealthy relationship built on alignment, openness, and shared success — turning potential pitfalls into opportunities for lasting harmony.",
    ],
    secondaryHeading: "Who Is Couples Financial Coaching For?",
    secondarySubheading: "Imagine replacing financial tension with unbreakable unity",
    secondaryParagraphs: [
      "This coaching is ideal for committed partners — married, engaged, or in long-term relationships — who are ready to address money issues with intention and openness. Through this coaching, you'll achieve a sustainable plan rooted in a rock-solid relationship — real, lasting change backed by proven results.",
      "You'll walk away with crystal-clear financial direction, swapping anxiety for an actionable roadmap to your dream future. Money talks evolve into intimate trust-builders, transforming arguments into team victories. Couples consistently report lower stress, deeper emotional connection, and faster wealth-building.",
    ],
    bullets: [
      "Struggling with Financial Conflict — money talks often spark arguments, blame, or avoidance",
      "Misaligned on Goals — differing views on saving, spending, debt, or investments create ongoing confusion",
      "Lacking Trust & Transparency — one partner feels unheard, or there's a history of hidden spending",
      "Seeking a Proactive Start — engaged or newly committed, wanting a solid pre-marital financial base",
      "Committed to Growth — both willing to engage honestly and apply new strategies for long-term security",
    ],
    faqs: [
      {
        q: "What is Couples Financial Coaching, and how is it different from regular financial coaching?",
        a: "Couples Financial Coaching goes beyond individual financial advice by focusing on both partners' goals, communication, and emotional dynamics. While a standard financial coach helps one person with budgeting or investing, a couples financial coach builds a unified plan that strengthens trust, aligns financial goals for couples, and turns money talks into relationship wins.",
      },
      {
        q: "How do we financially plan as a couple without constant arguments?",
        a: "Start with open, judgment-free conversations guided by a couples financial planning framework. A coach helps you identify shared values, set joint financial goals, and create a system (like separate or joint accounts) that respects both personalities.",
      },
      {
        q: "What is the 50/30/20 rule, and how should married couples use it?",
        a: "The 50/30/20 rule means allocating 50% of income to needs (rent, bills), 30% to wants (date nights, travel), and 20% to savings/debt. For couples, adapt it together — decide what counts as “needs” vs. “wants,” then automate contributions.",
      },
      {
        q: "What's the best way for couples to manage finances — joint accounts, separate, or both?",
        a: "There's no one-size-fits-all. Many thriving couples use a hybrid model: a joint account for shared expenses (rent, groceries, savings goals) and separate accounts for personal spending.",
      },
      {
        q: "What are the 5 steps in financial planning for couples?",
        a: "Align on values & vision, track income & spending with full transparency, set shared short-, mid- and long-term goals, build a flexible plan using tools like 50/30/20, and review & adjust monthly.",
      },
      {
        q: "Can financial advice for couples really improve our relationship?",
        a: "Yes — money is the #1 source of stress in relationships. Financial coaching doesn't just fix numbers; it rebuilds trust, reduces resentment, and creates shared wins.",
      },
    ],
    closingHeading: "Ready to Build Financial Harmony Together?",
    closingText: "Book your Couples Financial Coaching discovery call today — unlock a unified money plan, deeper trust, and the thriving partnership you both deserve.",
    closingCta: "Start Your Coaching Journey",
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
