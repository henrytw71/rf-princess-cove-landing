/** Official R&F Princess Cove assets — https://rfprincesscovejb.com */
const base = "https://rfprincesscovejb.com/assets/images/custom";

export const images = {
  hero: `${base}/header_bg2.jpg`,
  openGraph: `${base}/open_graph_image.jpg`,
  location: `${base}/location.jpg`,
  facilities: `${base}/facilities_bg.jpg`,
  developer: `${base}/developer_bg.jpg`,
  contact: `${base}/contact_bg.jpg`,
  proposition: `${base}/proposition/proposition_1.jpg`,
  walkthrough: `${base}/walkthrough/walkthrough_1.jpg`,
  gallery: [
    `${base}/gallery/rfprincesscovejb_gallery1.jpg`,
    `${base}/proposition/proposition_1.jpg`,
    `${base}/walkthrough/walkthrough_1.jpg`,
    `${base}/facilities_bg.jpg`,
    `${base}/video_bg.jpg`,
    `${base}/location.jpg`,
  ],
  layouts: {
    bedroom1: `${base}/layout_plan/layoutplat_a.jpg`,
    bedroom2: `${base}/layout_plan/layoutplat_b.jpg`,
    bedroom3: `${base}/layout_plan/layoutplat_c.jpg`,
    bedroom4: `${base}/layout_plan/layoutplan_d.jpg`,
    master: `${base}/layout_plan/en/g/layout_1.jpg`,
  },
  logo: `${base}/logo.png`,
} as const;
