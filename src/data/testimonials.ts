export type Testimonial = {
  name: string;
  quote: string;
  avatar: string;
  rating: number;
};

export const testimonials: Testimonial[] = [
  {
    name: "Mercy Ikenye",
    quote:
      "Faith Njogu is the best inspiration I have ever had who has made my union even stronger, healthier, and happier. I would recommend her to anyone for the best advice and guidance where marriage is concerned.",
    avatar: "/images/testimonial-01.png",
    rating: 5,
  },
  {
    name: "Michael M",
    quote:
      "The program has been so helpful to me... Faith has taught me that in marriage there are stages, and she taught me strategies for every stage; now I know how to navigate through successfully winning in every step.",
    avatar: "/images/testimonial-02.png",
    rating: 5,
  },
];

export const whyChooseFaith = [
  {
    title: "Expertise & Experience",
    text: "Certified marriage counselor and relationship coach with over a decade of experience helping couples build stronger, healthier connections.",
  },
  {
    title: "Proven Transformation",
    text: "Helped countless clients move from conflict to genuine connection, creating richer, more fulfilling relationships that stand the test of time.",
  },
  {
    title: "Flexible Support",
    text: "Accessible via face-to-face sessions or virtual coaching sessions — bringing expert guidance to you whenever and wherever you need it most.",
  },
];

export const homeStats = [
  { value: "129+", label: "Happy Clients" },
  { value: "10+", label: "Years of Experience" },
  { value: "18+", label: "Group Sessions" },
  { value: "6", label: "Coaching Programs" },
];

export const aboutStats = [
  {
    value: "92%",
    label: "Improved Communication",
    text: "Couples learn to have difficult conversations without escalating into arguments, creating deeper understanding and connection.",
  },
  {
    value: "87%",
    label: "Reduced Conflict Frequency",
    text: "By identifying and addressing root causes rather than just symptoms, participants break destructive patterns and build healthier relationship dynamics.",
  },
  {
    value: "95%",
    label: "More Emotional Connection",
    text: "Through proven connection rituals and safety-building techniques, couples rediscover intimacy and reignite the love that brought them together.",
  },
];
