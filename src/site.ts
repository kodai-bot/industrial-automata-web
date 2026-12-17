// Site-wide details. Change them here once; every page reads from this file.
export const SITE = {
  name: 'Industrial Automata',
  tagline: 'Research and engineering in material motion: archaeology, signals and repairable robots.',
  description:
    'Industrial Automata is an Irish research and engineering company. It studies the past as signals of material in motion and builds the software and repairable machines to read them.',
  email: 'dylan@industrial-automata.com',
  github: 'https://github.com/kodai-bot',
  orcid: 'https://orcid.org/0009-0002-1230-4477',
  // ICP ledger account identifier for payments (NNS account "IA_Account"). Checksum verified 2026-10-07.
  icpAccount: '17388037a149b3303838f0ee2f961c7a78c0669bbacfe83188f9b94930416925',
  // Mainnet canister serving this site; the footer links to its public IC dashboard page.
  canisterId: 'ocf4n-cyaaa-aaaag-azdua-cai',
  // Cloudflare Web Analytics site token (public; identifies the site, not an account secret).
  // Empty = no analytics script on any page. The CSP in public/_headers allows Cloudflare's beacon.
  cfAnalyticsToken: '7706256e2b994c7a8244dd942ddc34be',
  location: 'Sligo, Ireland',
};

export const NAV = [
  { href: '/research/', label: 'Research' },
  { href: '/projects/', label: 'Projects' },
  { href: '/principles/', label: 'Principles' },
  { href: '/notes/', label: 'Notes' },
  { href: '/work/', label: 'Work with us' },
  { href: '/about/', label: 'About' },
  { href: '/contact/', label: 'Contact' },
];
