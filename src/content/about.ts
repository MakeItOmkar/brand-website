import type { TeamMember, ValueItem } from "@/types";

/** Story section image on the about page. */
export const aboutStory = {
  image:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuAy5tIcQuSHMXZwf-LfY8eEuWbDIq74uc7gfilNElr89DT94Y2jFxjBkEU4QFLzfeKmPWKOGjzkU5BBNmXomOC4FtetZhScaqylSSmI2d7ANivtHnnxoxCIHfuR3HKqhevUmGz-x8MSiM3x_7EqiQlpNmvpgsZbcL-k_xILW1aSofxxXmfmc6DX3E6bOKArSbnc2_4lorbJnDfAhwHvkZAhDhpzNNZSb61Xw3bQQUoEgDaLhQ3M_ITh",
  alt: "A cinematic, high-contrast shot of a modern, minimalist tech agency workspace with deep obsidian desks illuminated by ethereal, soft purple and cool blue light sources.",
} as const;

export const values: readonly ValueItem[] = [
  {
    title: "Engineering Precision",
    description:
      "Every line of code is an architectural decision. We build robust, scalable systems that perform under pressure, valuing structural integrity as much as surface aesthetics.",
    icon: "◆",
  },
  {
    title: "Visionary Aesthetics",
    description:
      "Design is not just how it looks, but how it feels. We craft immersive, minimalist interfaces using light, depth, and motion to create profound user connections.",
    icon: "◈",
  },
  {
    title: "Relentless Velocity",
    description:
      "A small team moves faster. We iterate rapidly, stripping away bureaucracy to deliver high-impact solutions with unprecedented speed and focus.",
    icon: "◇",
  },
];

export const team: readonly TeamMember[] = [
  {
    name: "Vikas Kole",
    role: "Technical Director",
  skills: ["Founder", "Architecture"],
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDvWWrthn__zQSo4bmoelgmVl6337brJx6w4ZQ6nnWvRE3m_ipAhPyjhSWKaD3MzMsMmrJrFVL1hEg6wqElDelwkQRei64ERQU1gm_Yo3CmvB555tRsB1xDiF6f8o8D1NTBQJTtdSMMxOGDV0saRijfz4SRQB3Ri6ZhrXAoSKMvVysKEbW4AXDG8w0iPP40bFONUX9Nu41lk4I64jsCqVPImavGAPxGYMrJzg_FH_Eau5W-GO0C-rox",
    alt: "A professional, moody portrait of a young male tech founder illuminated by subtle rim lighting in cool blue and soft purple tones against a dark grey background.",
  },
  {
    name: "Omkar Kumbhar",
    role: "Creative Lead",
    skills: ["Full Stack Developer","UI/UX"],
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuApZXUfmnFZE-3gH_ET4ZWt77g_jYBKaSzqwpw2pm5aNtaiAwGmd8GiInCAlPW_wouJ-2yaAtnzX0eazxpChgi9i2YSOrS_-NrhaVvHP12lOgD8L4fBfmccjIXjTTBj6XbuGYwcSPRhAS_4mJa5gLMyfahJAPNCv_15M9tGGnpK1gidlljHHHIyYWxXr5pNUp30d-C8R4beY_CeYKdCHFURXc-EwjZQ66MsCbXsEoKl09fzWCrlnJb5",
    alt: "A striking, professional portrait of a young female lead designer illuminated by high-contrast, moody lighting with neon purple reflections against a pure black background.",
  },
  {
    name: "Harshad Hirave",
    role: "Senior Engineer",
    skills: ["Frontend", "WebGL"],
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuApZXUfmnFZE-3gH_ET4ZWt77g_jYBKaSzqwpw2pm5aNtaiAwGmd8GiInCAlPW_wouJ-2yaAtnzX0eazxpChgi9i2YSOrS_-NrhaVvHP12lOgD8L4fBfmccjIXjTTBj6XbuGYwcSPRhAS_4mJa5gLMyfahJAPNCv_15M9tGGnpK1gidlljHHHIyYWxXr5pNUp30d-C8R4beY_CeYKdCHFURXc-EwjZQ66MsCbXsEoKl09fzWCrlnJb5",
    alt: "A dramatic portrait of a male senior engineer with low-key lighting, stark shadows and a single streak of cyan light across the side of his face against a deep obsidian background.",
  },
  {
    name: "Madhuri Galande",
    role: "Product Strategy",
    skills: ["Research", "Growth"],
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDzbj3q3OCPy0IDKYrFxOq7yqblnM39tvQHdSVPMwfSLQVyjldle9n6UCbdji3c0gcIq_159MuOdFyPxdldBDfl5Vmg7Zp43owQzkSuaA3z68sVBIp03at4Gy7-QIYVoCMuD2hbTaNc8pUnWEHxXwg1-S8nXMTnNqbMIC3FpfacvG7cy0WWUU4pnhLGqt87rA6q9e4YklTcQQkYvO6n-mthUmlgbaKgBwyHcUOuoJwBZ_uy4i4GTGqi",
    alt: "An atmospheric portrait of a young female product strategist silhouetted slightly against a soft, glowing gradient of dark violet and black.",
  },
];
