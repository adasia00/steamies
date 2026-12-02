export type DivisionSlug =
  | "baby"
  | "learning"
  | "play"
  | "wellness"
  | "grow"
  | "create";

export type Division = {
  slug: DivisionSlug;
  name: string;
  path: string;
  tagline: string;
  accent: string;
  intro: string;
  summary: string;
  collections: { title: string; description: string }[];
  featureEyebrow: string;
  featureTitle: string;
  featureCopy: string;
  secondaryTitle: string;
  secondaryCopy: string;
};

export const divisions: Division[] = [
  {
    slug: "baby",
    name: "Baby",
    path: "/baby",
    tagline: "Diaper. Heal. Cherish.",
    accent: "#edb64a",
    intro:
      "A gentler start for little ones and the people who love them. STEAMIES Baby is exploring thoughtful essentials, reusable cloth diapering, and more sustainable everyday care.",
    summary: "Small beginnings, cared for with intention.",
    collections: [
      {
        title: "Reusable diapering",
        description:
          "A future collection exploring reusable cloth diaper options and the everyday routines around them.",
      },
      {
        title: "Baby essentials",
        description:
          "Considered care essentials for the little moments that make up a baby's day.",
      },
      {
        title: "Care & comfort",
        description:
          "Ideas for nurturing comfort, connection, and well-being from the very beginning.",
      },
    ],
    featureEyebrow: "A little more know-how",
    featureTitle: "Getting started with cloth diapering",
    featureCopy:
      "Reusable diapering can feel like a big first step. We’re developing approachable guidance to help families learn the basics, find a routine that works for them, and make informed choices at their own pace.",
    secondaryTitle: "A brighter idea, in development",
    secondaryCopy:
      "We’re exploring a planned wetness-indicator diaper innovation designed to make diaper changes easier to recognize. It’s still in development; more details will be shared as the idea evolves.",
  },
  {
    slug: "learning",
    name: "Learning",
    path: "/learning",
    tagline: "Read. Learn. Dream.",
    accent: "#159bd7",
    intro:
      "Stories open doors to big ideas. STEAMIES Learning brings together children’s books, playful resources, and opportunities to explore the world with curiosity.",
    summary: "A curious mind is always growing.",
    collections: [
      {
        title: "Children’s books",
        description:
          "A home for stories that invite children to wonder, discover, and dream.",
      },
      {
        title: "Learning resources",
        description:
          "Activities and ideas for bringing discovery into everyday family life.",
      },
      {
        title: "STEAM explorations",
        description:
          "Early introductions to science, technology, engineering, arts, and math through play.",
      },
    ],
    featureEyebrow: "Stories in the making",
    featureTitle: "Books for big questions and bright ideas",
    featureCopy:
      "We’re shaping a collection of future books and reading experiences to encourage imagination, confidence, and a love of learning.",
    secondaryTitle: "A place for creators",
    secondaryCopy:
      "The featured author and creator program is being developed. We look forward to sharing the people and ideas behind STEAMIES Learning as the collection takes shape.",
  },
  {
    slug: "play",
    name: "Play",
    path: "/play",
    tagline: "Explore. Imagine. Have Fun.",
    accent: "#72a642",
    intro:
      "Play is a child’s way of testing ideas, making discoveries, and turning “what if?” into a whole new world. STEAMIES Play is being built around hands-on fun and open-ended imagination.",
    summary: "Big discoveries start with play.",
    collections: [
      {
        title: "Discovery play",
        description:
          "Future play experiences that make room for trying, testing, and finding out.",
      },
      {
        title: "Imaginative worlds",
        description:
          "Ideas for storytelling, pretend play, and creating worlds of your own.",
      },
      {
        title: "STEM activities",
        description:
          "Hands-on activity concepts that bring early STEM ideas within reach.",
      },
    ],
    featureEyebrow: "Make room for wonder",
    featureTitle: "Learning happens when little hands get busy",
    featureCopy:
      "Our future play collections are being shaped to encourage experimentation, creative problem-solving, and the freedom to play in more than one way.",
    secondaryTitle: "Open-ended by nature",
    secondaryCopy:
      "From make-believe to first experiments, we’re exploring ways to help families turn everyday moments into invitations to play.",
  },
  {
    slug: "wellness",
    name: "Wellness",
    path: "/wellness",
    tagline: "Feel Good. Be Kind. Thrive.",
    accent: "#9139a6",
    intro:
      "Family wellness includes caring for parents, too. STEAMIES Wellness is being shaped to offer support and encouragement for mothers, useful information for fathers, and thoughtful resources that help the whole family feel connected and cared for.",
    summary: "Care for parents and children, together.",
    collections: [
      {
        title: "Support for mothers",
        description:
          "Future content centered on mothers’ well-being, everyday care, and the many seasons of motherhood.",
      },
      {
        title: "Information for fathers",
        description:
          "Practical, approachable information to help fathers stay informed and involved in family life.",
      },
      {
        title: "Family well-being",
        description:
          "Ideas for emotional intelligence, healthy habits, kindness, and stronger parent-child connection.",
      },
    ],
    featureEyebrow: "Wellness for the whole family",
    featureTitle: "Care for parents is family wellness, too.",
    featureCopy:
      "We’re shaping a family wellness space with support for mothers, clear and practical information for fathers, and resources that nurture connection and well-being across the family.",
    secondaryTitle: "One family, many kinds of support.",
    secondaryCopy:
      "Families have different needs and routines. STEAMIES Wellness will make room for mothers’ experiences, help fathers find useful information, and encourage care and connection for parents and children alike.",
  },
  {
    slug: "grow",
    name: "Grow",
    path: "/grow",
    tagline: "Plant. Nurture. Flourish.",
    accent: "#4b9b36",
    intro:
      "There’s a lot to learn in a handful of soil. STEAMIES Grow brings children closer to nature through gardening ideas, environmental learning, and the joy of watching something grow.",
    summary: "Rooted in curiosity and care for the earth.",
    collections: [
      {
        title: "Growing kits",
        description:
          "Future gardening kit concepts for small spaces, little hands, and first sprouts.",
      },
      {
        title: "Nature learning",
        description:
          "Ways to notice the seasons, explore habitats, and ask questions outdoors.",
      },
      {
        title: "Care for our planet",
        description:
          "Age-friendly ideas for talking about sustainability through everyday choices.",
      },
    ],
    featureEyebrow: "Hands in the soil",
    featureTitle: "Nature makes a wonderful classroom",
    featureCopy:
      "We’re gathering ideas for hands-on growing activities that help children notice change, care for living things, and see how small actions can add up.",
    secondaryTitle: "Growing with intention",
    secondaryCopy:
      "Sustainability is part of how we think about the future. STEAMIES Grow is being developed to make nature-based learning feel joyful, practical, and close to home.",
  },
  {
    slug: "create",
    name: "Create",
    path: "/create",
    tagline: "Design. Express. Be You.",
    accent: "#e52e3b",
    intro:
      "Every child has a way of seeing the world that belongs only to them. STEAMIES Create celebrates the process of making, experimenting, and expressing ideas in all kinds of ways.",
    summary: "Make something that feels like you.",
    collections: [
      {
        title: "Creative kits",
        description:
          "Future activity kit ideas to get the imagination moving and the hands creating.",
      },
      {
        title: "Art & making",
        description:
          "Room for color, materials, trying things out, and discovering what feels right.",
      },
      {
        title: "Creative prompts",
        description:
          "Open-ended invitations to draw, design, build, and express a new idea.",
      },
    ],
    featureEyebrow: "A space to make",
    featureTitle: "The process is part of the magic",
    featureCopy:
      "Our future creative experiences will encourage children to explore materials, follow their ideas, and enjoy making something that is truly their own.",
    secondaryTitle: "Express yourself",
    secondaryCopy:
      "There’s no single right way to create. We’re building a collection that celebrates imagination, curiosity, and the confidence to try.",
  },
];
