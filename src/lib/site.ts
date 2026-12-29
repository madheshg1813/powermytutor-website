/** One source of truth for the site's name, addresses and navigation. */
export const site = {
  name: 'Power My Tutor',
  url: 'https://www.powermytutor.com',
  appUrl: 'https://app.powermytutor.com',
  signupUrl: 'https://app.powermytutor.com/signup',
  loginUrl: 'https://app.powermytutor.com/login',
  title: 'Academy Management Software | Power My Tutor',
  description:
    'One app for tuition centers, schools and sports, music, dance and martial arts academies: attendance, marks, levels, fees and parents. From $9 a month.',
  nav: [
    { label: 'Demo', href: '/demo' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'Guides', href: '/guides' },
    { label: 'Templates', href: '/templates' },
  ],
} as const;
