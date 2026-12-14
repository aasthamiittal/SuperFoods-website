/** Testimonials exactly as published on /testimonials.htm. */
export type Testimonial = { id: string; name: string; product: string; date: string; text: string };

export const testimonials: Testimonial[] = [
  { id: "336443", name: "Burning Eyes K9", product: "White Sesame Seeds", date: "2026-05-16", text: "They offer qualitative product range at an affordable prices" },
  { id: "332389", name: "Anshika Agrawal", product: "Black Sesame Seeds", date: "2026-05-10", text: "Very good product range, always a pleasure using their product, keep it up guys" },
  { id: "327514", name: "Rahul Bhille", product: "White Quinoa Seeds", date: "2026-05-04", text: "Thanks for your support and efforts you guys put onto my work" },
  { id: "322645", name: "Naga Mani Tiyyala", product: "Buckwheat Hull", date: "2026-04-28", text: "Nice products" },
  { id: "66428", name: "Mukesh Gupta, Chajju Ram Gupta", product: "White Chia Seeds", date: "2024-03-08", text: "Impressed by the thoughtful design and attention to detail. A must-have for everyone" },
];

/** Rating summary as displayed on the legacy testimonials page. */
export const ratingSummary = {
  average: 4.5,
  count: 30,
  breakdown: [
    { stars: 5, count: 15 },
    { stars: 4, count: 15 },
    { stars: 3, count: 0 },
    { stars: 2, count: 0 },
    { stars: 1, count: 0 },
  ],
  metrics: [
    { label: "User Satisfaction", value: "100%" },
    { label: "Response", value: "100%" },
    { label: "Quality", value: "100%" },
  ],
};
