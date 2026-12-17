// Event schedule. Dates are the 1st-Thursday-style OITC Connect dates; 3:30-5:00 pm Central.
// `sponsor: null` = still open to sponsor. `contact` is the person named on the original site;
// `email` is the address the "Contact Sponsor" button uses (falls back to OITC when absent).
export const OITC_EMAIL = 'mrau@fnts.com'

export const events = [
  { month: 'February',  date: '2026-02-05', location: 'TBD', sponsor: null },
  { month: 'March',     date: '2026-03-05', location: 'Brazen Head Irish Pub – 319 N 78th St', sponsor: 'Lightedge',
    site: 'https://www.lightedge.com/it-with-lightedge/?utm_source=google&utm_medium=paid&utm_content=brand&utm_campaign=2024_brand', siteLabel: 'www.lightedge.com',
    contact: 'Matt Rau', email: 'mrau@lightedge.com', logo: 'img/sponsors/s2.png' },
  { month: 'April',     date: '2026-04-02', location: 'Clancy’s Pub – 2905 S 168th St', sponsor: 'PTI Solutions',
    site: 'http://www.ptisolutions.com', siteLabel: 'www.ptisolutions.com',
    contact: 'Cassidy Pospisil', email: 'cpospisil@ptisolutions.com', logo: 'img/sponsors/s10.jpg' },
  { month: 'May',       date: '2026-05-07', location: 'TBD', sponsor: 'OPTK Networks',
    site: 'https://optk.com/', siteLabel: 'www.optk.com',
    contact: 'Jared Thavenet and Ranya Aribi', logo: 'img/sponsors/s5.png' },
  { month: 'June',      date: '2026-06-04', location: 'TBD', sponsor: null },
  { month: 'August',    date: '2026-08-06', location: 'TBD', sponsor: 'ALLO Business',
    site: 'https://www.allocommunications.com/business/', siteLabel: 'https://www.allocommunications.com/business/',
    contact: 'Laren Landgren', logo: 'img/sponsors/s7.png' },
  { month: 'September', date: '2026-09-03', location: 'TBD', sponsor: 'Data Power Technology Group',
    site: 'https://dptgroup.com/', siteLabel: 'www.dptgroup.com',
    contact: 'Luke Miller', email: 'lmiller@dptgroup.com', logo: 'img/sponsors/s6.png' },
  { month: 'October',   date: '2026-10-01', location: 'TBD', sponsor: 'Midwest Cloud Computing',
    site: 'https://midcloudcomputing.com', siteLabel: 'https://midcloudcomputing.com',
    contact: 'Sean McGary', logo: 'img/sponsors/s3.png' },
  { month: 'November',  date: '2026-11-05', location: 'TBD', sponsor: null },
  { month: 'December',  date: '2026-12-03', location: 'TBD', sponsor: null },
]

export const sponsors2025 = [
  { name: 'ECC', logo: 'img/sponsors/s1.webp' },
  { name: 'Lightedge', logo: 'img/sponsors/s2.png' },
  { name: 'Midwest Cloud Computing', logo: 'img/sponsors/s3.png' },
  { name: 'Security Shrimp', logo: 'img/sponsors/s4.png' },
  { name: 'OPTK Networks', logo: 'img/sponsors/s5.png' },
  { name: 'Data Power Technology Group', logo: 'img/sponsors/s6.png' },
  { name: 'ALLO Business', logo: 'img/sponsors/s7.png' },
  { name: 'H.M. Cragg', logo: 'img/sponsors/s8.jpeg' },
  { name: 'First Express Insurance', logo: 'img/sponsors/s9.png' },
  { name: 'PTI Solutions', logo: 'img/sponsors/s10.jpg' },
]
