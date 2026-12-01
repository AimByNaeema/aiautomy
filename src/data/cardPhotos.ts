/**
 * Real photography for cards (Unsplash License — free for commercial use, no
 * attribution required). Served from Unsplash's image CDN, like the photos in
 * components/StockPhoto.tsx. Each id was checked by eye before being added.
 *
 * No photo is used for two different things anywhere on the site. Pages that
 * repeat a section shown on the home page (/services, /industries) use the
 * studio 3D renders in public/images/renders instead, so nothing repeats.
 */
export interface CardPhoto {
  id: string;
  alt: string;
}

export const CARD_PHOTOS: Record<string, CardPhoto> = {
  // Services
  'web-3d-development': { id: '1551434678-e076c223a692', alt: 'Web developers building a website at their desks' },
  'ai-agents': { id: '1737644467636-6b0053476bb2', alt: 'White humanoid AI robot in profile against a dark background' },
  'business-automation': { id: '1716191299980-a6e8827ba10b', alt: 'Industrial robotic arm automating work on a production line' },
  'ai-marketing': { id: '1557804506-669a67965ba0', alt: 'Marketing team planning a campaign on a whiteboard' },
  'ai-video': { id: '1611784728558-6c7d9b409cdf', alt: 'Videographer filming with a cinema camera under red light' },
  'ai-seo': { id: '1684369175833-4b445ad6bfb5', alt: 'Friendly AI robot working on a laptop' },
  'lead-generation': { id: '1622675363311-3e1904dc1885', alt: 'Sales team meeting around a table with laptops' },
  'ecommerce-ai': { id: '1770013413878-2530e2c3d82b', alt: 'Online store owner checking orders on her phone among parcels' },
  'data-intelligence': { id: '1460925895917-afdab827c52f', alt: 'Laptop showing a business analytics dashboard' },
  'custom-engineering': { id: '1629904853893-c2c8981a1dc5', alt: 'Software engineers writing code at their monitors' },

  // Industries
  'ecommerce-retail': { id: '1753161029695-f1d1e6881257', alt: 'Retailer checking stock on a tablet in a clothing store' },
  'real-estate': { id: '1580587771525-78b9dba3b914', alt: 'Modern house with a pool' },
  'restaurants-hospitality': { id: '1788999422915-81246819a93e', alt: 'Barista at the counter of a cafe' },
  'healthcare-admin': { id: '1758691462848-31a39258dbd8', alt: 'Doctor handling admin on the phone and laptop in her office' },
  'professional-services': { id: '1517245386807-bb43f82c33c4', alt: 'Consultant explaining a plan in a meeting with laptops' },
  'marketing-advertising': { id: '1573167507387-6b4b98cb7c13', alt: 'Team watching a presentation in a conference room' },
  education: { id: '1758270705518-b61b40527e76', alt: 'Students learning together around a laptop' },
  'saas-technology': { id: '1555066931-4365d14bab8c', alt: 'Laptop showing application code' },
  'finance-operations': { id: '1762427354051-a9bdb181ae3b', alt: 'Calculator, charts and binders on a finance desk' },
  startups: { id: '1568658176307-bfbd2873abda', alt: 'Two founders smiling while working on a laptop' },
  'local-businesses': { id: '1687422808191-93810cd07ab0', alt: 'Shop owner standing proudly outside his store' },

  // Projects (each project has its own photo)
  'project-ecommerce-growth-ai': { id: '1666597107756-ef489e9f1f09', alt: 'Group of white humanoid robots representing a multi-agent AI system' },
  'project-cafebot': { id: '1554118811-1e0d58224f24', alt: 'Interior of a busy coffee shop' },
  'project-reel-lab': { id: '1612544409025-e1f6a56c1152', alt: 'Film crew at work on a studio soundstage' },
  'project-orbit-3d-launch': { id: '1599669454699-248893623440', alt: 'Black wireless headphones on a dark surface, styled for a product launch' },
  'project-flowline-automation': { id: '1766066014237-00645c74e9c6', alt: 'Support agent with a headset handling incoming enquiries' },
  'project-pulse-dashboard': { id: '1551288049-bebda4e38f71', alt: 'Performance analytics graphs on a laptop screen' },

  // Home page "Selected work" (different photos from the /projects page)
  'home-ecommerce-growth-ai': { id: '1507146153580-69a1fe6d8aa1', alt: 'Service robot helping a young shopper in a store' },
  'home-cafebot': { id: '1545418314-7ce0b9b53901', alt: 'Chalkboard coffee menu above the counter of a cafe' },
  'home-orbit-3d-launch': { id: '1520170350707-b2da59970118', alt: 'Premium black headphones in dramatic product lighting' },
  'home-flowline-automation': { id: '1553775282-20af80779df7', alt: 'Support headset resting beside a laptop' },
};

/** 16:10 crop from Unsplash's CDN at the requested width. */
export const cardPhotoUrl = (id: string, w: number) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&h=${Math.round(w / 1.6)}&fit=crop&auto=format&q=70`;
