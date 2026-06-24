// Hobbies section content. Media without a real asset (drone/bike are too large
// to vendor into the site, reading has no photo) falls back to a placeholder card.

const hobbies = [
  {
    id: "drone",
    label: "Drone Piloting",
    icon: "Plane",
    description: "Flying and capturing aerial footage, with an eye for framing and stable, deliberate flight paths.",
    media: { type: "placeholder" },
  },
  {
    id: "biking",
    label: "Bike Riding",
    icon: "Bike",
    description: "Long-distance rides as a way to disconnect and reset between project deadlines.",
    media: { type: "placeholder" },
  },
  {
    id: "gokarting",
    label: "Go Karting",
    icon: "Gauge",
    description: "Competitive go-karting — chasing clean lines and shaving tenths off lap times.",
    media: { type: "video", src: "/assets/hobbies/gokart.mp4" },
  },
  {
    id: "reading",
    label: "Reading",
    icon: "BookOpen",
    description: "Mystery and thriller novels, usually a few chapters at a time between projects.",
    media: { type: "placeholder" },
    books: [
      "Pretend You Don't See Her — Mary Higgins Clark",
      "Amos Decker series — David Baldacci",
      "Chinese Whispers",
      "Small Talk",
      "Tunzi",
      "How I Came Out",
    ],
  },
  {
    id: "hiking",
    label: "Hiking",
    icon: "Mountain",
    description: "Summit hikes around Sarawak, chasing the view at the top as much as the climb itself.",
    media: { type: "image", src: "/assets/profile/me-summit.jpeg" },
    peaks: ["Mt Selabat", "Mt Serapi", "Mt Santubong"],
  },
];

export default hobbies;
