// Single source for personal details used across the site.
// Facts here must match docs/positioning.md in the workspace.
export const SITE = {
  name: 'Gilbert Botchway',
  role: 'Data & BI Analyst',
  location: 'Accra, Ghana',
  since: 2020,
  email: 'botchwaykojo@gmail.com',
  linkedin: 'https://www.linkedin.com/in/gilbert-botchway', // from the owner's CV
  description:
    'Gilbert Botchway — data and business intelligence analyst in Accra, Ghana. Dashboards, reporting automation and ERP reporting for small and medium-sized businesses.',
};

export const NAV = [
  { href: '/', label: 'Home' },
  { href: '/services/', label: 'Services' },
  { href: '/projects/', label: 'Projects' },
  { href: '/notes/', label: 'Notes' },
  { href: '/about/', label: 'About' },
  { href: '/cv/', label: 'CV' },
  { href: '/contact/', label: 'Contact' },
];

// Cloudflare Web Analytics site token (Cloudflare dashboard > Analytics & Logs >
// Web Analytics > Add a site). Public by design: it is sent to every visitor.
// Leave empty to turn tracking off.
export const CF_ANALYTICS_TOKEN = '';
