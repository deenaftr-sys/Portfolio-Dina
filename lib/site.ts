// All copy comes from the Framer design (project "Portofolio Dina (copy)"), with
// spelling and grammar corrected. Its date differences are kept. Media lives in lib/media.ts.

import { media, type ImageMedia, type VideoMedia, type YouTubeMedia } from '@/lib/media'

export const site = {
  name: 'Dina Fitriani',
  title: 'Multidisciplinary Creative Professional',
  location: 'Indonesia',
  email: 'dinafitrianni@gmail.com',
  linkedin: 'https://www.linkedin.com/in/dinafitrianni00/',
  whatsapp: { number: '+6285110547955', display: '+6285110547955' },
  // No CV PDF yet. Empty string = none: the Contact row is hidden. Set to the file URL to show it.
  cv: '' as string,
  /** Not in the Framer design. Kept empty for old imports. */
  tagline: '',
  /** Home "How I work" text. */
  statement:
    'I start by observing, asking questions, and looking for the little things others might miss. Then I turn those observations into ideas, stories, and creative work that make people feel something.',
}

export const whatsappHref = `https://wa.me/${site.whatsapp.number.replace(/\D/g, '')}`
export const whatsappLabel = `WhatsApp · ${site.whatsapp.display}`

export const navItems = [
  { label: 'Home', href: '/' },
  { label: 'Work', href: '/work' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

export const socials = [
  { label: 'LinkedIn', href: site.linkedin },
  { label: 'Email', href: `mailto:${site.email}` },
  { label: 'WhatsApp', href: whatsappHref },
]

export const footerContent = {
  /** Two lines, next to / under the round portrait. */
  heading: ['Let’s grow', 'together!'],
  button: { label: 'Get in touch', href: '/contact' },
  portraitAlt: media.homeHero.alt,
}

/* ------------------------------------------------------------------ pages */

export const homeContent = {
  hero: { eyebrow: site.title, title: site.name, badge: 'Based in Indonesia', media: media.homeHero },
  howIWork: { label: 'How I work', text: site.statement, button: { label: 'About me', href: '/about' } },
  work: {
    heading: ['A LITTLE BIT', 'OF EVERYTHING'],
    allWork: { label: 'All work', href: '/work' },
    cards: [
      { title: 'Brands', text: "Things I've worked on.", href: '/work/milo', media: media.homeBrands },
      {
        title: 'Personal Projects',
        text: "Things I make for myself and what I'm into.",
        href: '/work/color-grading-and-visual-direction',
        media: media.comebackAfter,
      },
      {
        title: 'Films',
        text: 'Stories I get to be part of.',
        href: '/work/short-film-lead',
        media: media.homeFilms,
      },
    ],
  },
  marquee: ['Marketing', 'Brand', 'Strategy', 'Visual Communication'],
}

export const aboutContent = {
  eyebrow: 'About',
  title: 'A LITTLE ABOUT ME',
  metaDescription:
    'I work across marketing, brand development, and visual communication. I enjoy understanding the problem, finding the idea, and figuring out how to make it happen.',
  portrait: media.aboutPortrait,
  lead: [
    "I'm fascinated by the little things that make us feel something.",
    'What makes someone stop and look? What makes a story stay with us long after the screen goes dark? Why do we connect with certain images, sounds, ideas, or even brands?',
    'These are the questions that draw me to the intersection of Visual Arts, Psychology, and Marketing.',
    "I'm currently studying Business Management, which adds another perspective to how I approach creativity, strategy, and the way ideas connect with people.",
  ],
  body: [
    "Since I was 12, creating things has been one of the ways I understand and express what I feel. I really like observing something and sometimes I overthink it, and I'm probably guilty of romanticising the smallest things... But that's also where a lot of my ideas begin.",
    "I enjoy turning my questions, emotions, and abstract ideas into visual arts. I'm interested in more than how something looks. I want to understand how people see it, interpret it, and feel about it. For me, good creative work doesn't simply ask for attention. It gives people something to see, think about, or feel…",
  ],
  capabilitiesLabel: 'Capabilities',
}

export const capabilities = [
  'Marketing',
  'Visual Narratives',
  'Art Direction',
  'Painting',
  'Sculpting',
  'And.. sometimes I play games..',
]

export const contactContent = {
  eyebrow: 'Contact',
  title: 'Got something and wanna talk about it?',
  rows: [
    { label: 'Email', value: site.email, href: `mailto:${site.email}` },
    { label: 'LinkedIn', value: 'Connect on LinkedIn', href: site.linkedin },
    // Hidden until site.cv points at a file.
    ...(site.cv ? [{ label: 'CV', value: 'CV', href: site.cv }] : []),
  ],
}

export const workIntro = {
  eyebrow: 'Work',
  heading: 'A little bit of everything..',
  text: 'Different interests, different projects, and different ways of making things. Here’s a little look at what I do.',
}

export type CategoryId = 'professional' | 'personal' | 'film'

export type Category = {
  id: CategoryId
  number: string
  /** Label in the list under the Work page intro. */
  navLabel: string
  /** Small label beside the big number. */
  label: string
  title: string
  description: string
}

export const categories: Category[] = [
  {
    id: 'professional',
    number: '01',
    navLabel: 'Professional Work',
    label: 'Professional Work',
    title: 'Brands',
    description:
      'A collection of projects and experiences from working with brands and creative agencies.',
  },
  {
    id: 'personal',
    number: '02',
    navLabel: 'Personal Projects',
    label: 'Personal Practice',
    title: 'Things I make for myself.',
    description:
      'Some things start with an idea. Others start with curiosity, boredom, or just wanting to try something new. This is where I experiment, make things, and follow whatever catches my attention.',
  },
  {
    id: 'film',
    number: '03',
    navLabel: 'Film',
    label: 'Film & Acting',
    title: 'Stories I get to be part of.',
    description:
      'Sometimes I tell stories behind the scenes. Sometimes I get to step in front of the camera and become part of the story myself.',
  },
]

export type Experience = {
  id: string
  company: string
  role: string
  period: string
  involvingLabel: string
  involving: string[]
  projectSlugs: string[]
}

export const experiences: Experience[] = [
  {
    id: 'vml-wpp',
    company: 'VML / WPP',
    role: 'Account Executive Intern',
    period: 'June 2025 – November 2025',
    involvingLabel: 'involving',
    involving: [
      'Integrated campaigns',
      'Social Media Management',
      'Creative Coordination',
      'Video editing',
    ],
    projectSlugs: ['milo', 'lactogrow', 'dancow'],
  },
]

/* --------------------------------------------------------- project pages */

/** A piece of text; objects mark inline formatting. `emphasis` = lighter than the muted text around it. */
export type Run = string | { text: string; italic?: boolean; bold?: boolean; emphasis?: boolean }
/** One paragraph. Use an array to mix formats. A "\n" inside a string is a line break. */
export type Paragraph = Run | Run[]

export type Column =
  | { kind: 'text'; label?: string; paragraphs: Paragraph[] }
  /** Sub-headed list (the "Approach" column). */
  | { kind: 'steps'; label: string; steps: { heading: string; body: string }[] }
  | { kind: 'youtube'; media: YouTubeMedia }

export type Block =
  /** Page opener. No `title` = Framer shows only the eyebrow (add a visually hidden h1). */
  | { type: 'hero'; eyebrow: string; title?: string }
  | { type: 'meta'; items: { label: string; value: string }[] }
  /** Small one-line note(s), side by side. */
  | { type: 'caption'; items: string[]; bold?: boolean }
  | { type: 'image'; media: ImageMedia }
  | { type: 'images'; items: ImageMedia[] }
  /** `maxWidth` = Framer's desktop width in px; centred. */
  | { type: 'video'; media: VideoMedia; maxWidth?: number }
  | { type: 'youtube'; media: YouTubeMedia }
  /** Two columns from desktop up, each a stack. Body text left is large, right is muted. */
  | { type: 'split'; left: Column[]; right?: Column[] }
  /** Image beside muted text. */
  | { type: 'imageText'; media: ImageMedia; paragraphs: Paragraph[] }
  | { type: 'contribution'; title: string; columns: { title: string; items: string[] }[] }
  | { type: 'label'; text: string }
  | { type: 'writings'; items: { title: string; blurb: string; href: string }[] }

export type Project = {
  slug: string
  category: CategoryId
  /** Name used in lists, the transition overlay and "Next project". */
  title: string
  meta: { title: string; description: string }
  /** Page content, top to bottom. Render this. */
  blocks: Block[]
  /** Slug for the "Next project" link; only where Framer has one. */
  next?: string
  /** Row on the Work page (brands). */
  listing?: { media: ImageMedia; meta: string; summary: string }

  // Old fields, read by the pre-rebuild components. Delete once nothing imports them.
  discipline: string
  organisation: string
  services: string[]
  cover: string
  details: string[]
  overview: string
  approach: string
  role?: string
  period?: string
  contribution?: { mine: string[]; team: string[] }
  video?: string
  featured?: boolean
}

const brandRole = 'Account Executive Intern'
const brandMeta = `${brandRole} · VML / WPP`

const brandOpening = (
  title: string,
  organisation: string,
  period: string,
  areas: string,
): Block[] => [
  { type: 'hero', eyebrow: `VML / WPP · ${brandRole}`, title },
  {
    type: 'meta',
    items: [
      { label: 'Organisation', value: organisation },
      { label: 'Role', value: brandRole },
      { label: 'Period', value: period },
      { label: 'Areas of involvement', value: areas },
    ],
  },
]

const areas = 'Integrated campaigns, Social media communication, Creative coordination, Video editing'

const legacyBrand = {
  category: 'professional' as const,
  discipline: 'Brand project at VML / WPP',
  organisation: 'VML / WPP',
  role: brandRole,
  services: areas.split(', '),
  overview: '',
  approach: '',
}

export const projects: Project[] = [
  {
    ...legacyBrand,
    slug: 'milo',
    title: 'MILO',
    meta: { title: 'MILO — Dina Fitriani', description: 'Brand project at VML / WPP' },
    listing: {
      media: media.miloListing,
      meta: brandMeta,
      summary:
        "Coordinated monthly social media plans, monitored audience sentiment and engagement, and supported MILO PRO's campaign content through copywriting and video editing.",
    },
    next: 'lactogrow',
    blocks: [
      ...brandOpening(
        'MILO',
        'VML, part of WPP',
        'April 2025 – September 2025',
        'Integrated Campaigns, Social Media, Copywriting, Creative Coordination, Video Editing, Client Servicing',
      ),
      { type: 'youtube', media: media.miloVideo },
      {
        type: 'split',
        left: [
          {
            kind: 'text',
            label: 'Overview',
            paragraphs: [
              "MILO's social media required more than just publishing content.",
              "Being the bridge between clients and creatives doesn't mean simply passing messages. It's about making sure both sides understand each other, challenge ideas when needed, and find a direction that works.",
            ],
          },
        ],
        right: [
          {
            kind: 'steps',
            label: 'Approach',
            steps: [
              {
                heading: 'Reviewing the Monthly EP',
                body: 'I started by reviewing the monthly social media editorial plan prepared by the internal team before sending it to the client for review.',
              },
              {
                heading: 'Social Listening',
                body: 'I tailored the data from MILO-related conversations across Instagram, TikTok, Facebook, and X (Twitter). This included searching for brand and product mentions, tracking relevant keywords, and identifying positive, neutral, or negative conversations.',
              },
              {
                heading: 'Content Performance Monitoring',
                body: "I reviewed post performance and engagement to identify which content performed well and which didn't. I also looked into the comment sections to understand audience reactions and possible reasons behind the performance.",
              },
              {
                heading: 'Reporting Insights',
                body: 'I organised the data findings from social listening and performance monitoring into reports, highlighting audience sentiment, brand conversations, and content observations.',
              },
              {
                heading: 'Video Editing & Content Preparation',
                body: "For MILO Grow's product launch, I edited video footage to meet the required duration, adjusted the pacing, prepared visual overlay frames, and created thumbnails.",
              },
              {
                heading: 'Copywriting & Publishing Preparation',
                body: 'I also wrote platform-specific copy and captions for Instagram, TikTok, and YouTube to accompany the campaign videos, depending on the audience behavior.',
              },
            ],
          },
        ],
      },
      {
        type: 'contribution',
        title: 'Who did what',
        columns: [
          {
            title: 'Done by me',
            items: [
              'Monthly editorial plan coordination',
              'Client feedback follow-up',
              'Social listening and keyword monitoring',
              'Engagement and sentiment analysis',
              'Social listening reports',
              'Video editing and pacing adjustments',
              'Overlay frames and thumbnails',
              'Social media copywriting',
            ],
          },
          {
            title: 'Done with the team',
            items: [
              'Editorial planning and content ideation',
              'Campaign strategy and creative direction',
              'Content production',
              'Client-approved campaign execution',
            ],
          },
        ],
      },
    ],
    period: 'April 2025 – September 2025',
    cover: media.miloListing.src,
    details: [],
    featured: true,
  },
  {
    ...legacyBrand,
    slug: 'lactogrow',
    title: 'LACTOGROW',
    meta: { title: 'LACTOGROW — Dina Fitriani', description: 'Brand project at VML / WPP' },
    listing: {
      media: media.lactogrowListing,
      meta: brandMeta,
      summary:
        'Supported the Figur Tak Tergantikan AI campaign through social media copywriting, content coordination, asset preparation, and video revisions.',
    },
    next: 'dancow',
    blocks: [
      ...brandOpening('LACTOGROW', 'VML / WPP', 'April 2025 – September 2025', areas),
      { type: 'image', media: media.lactogrowBanner },
      {
        type: 'split',
        left: [
          {
            kind: 'text',
            label: 'Overview',
            paragraphs: [
              {
                text: 'Every mom has her own story. What if moms could turn themselves into their own little dolls?',
                bold: true,
              },
              'Figur Tak Tergantikan was an AI-powered campaign by LACTOGROW that invited mothers to create personalised doll figures using their own photos and favourite things.',
              'The campaign turned an AI experience into something fun, personal, and easy to share. I was involved in bringing that experience closer to the audience, particularly through creating the tutorial video that showed people how to make their own Figur Tak Tergantikan.',
            ],
          },
          {
            kind: 'steps',
            label: 'Approach',
            steps: [
              {
                heading: 'Tutorial Video Development',
                body: 'I created the tutorial video that guided audiences through the Figur Tak Tergantikan experience, explaining how they could upload their photos and generate their own personalised AI doll.',
              },
              {
                heading: 'Digital Asset Management',
                body: "I organised and prepared visual assets for the website and social media, making sure the materials were ready for the campaign's digital touchpoints.",
              },
              {
                heading: 'Video Editing & Content Revisions',
                body: 'I also handled minor video revisions and adjustments to prepare campaign content for publication.',
              },
            ],
          },
        ],
        right: [{ kind: 'youtube', media: media.lactogrowVideo }],
      },
    ],
    period: 'April 2025 – September 2025',
    cover: media.lactogrowListing.src,
    details: [],
  },
  {
    ...legacyBrand,
    slug: 'dancow',
    title: 'DANCOW',
    meta: { title: 'DANCOW — Dina Fitriani', description: 'Brand project at VML / WPP' },
    listing: {
      media: media.dancowListing,
      meta: brandMeta,
      summary:
        'Supported campaign strategy through competitor research, campaign monitoring, and website content verification.',
    },
    blocks: [
      ...brandOpening('DANCOW', 'VML / WPP', 'June 2025 – September 2025', areas),
      { type: 'image', media: media.dancowHero },
      {
        type: 'split',
        left: [
          {
            kind: 'text',
            label: 'Overview',
            paragraphs: [
              {
                text: "Behind every competition, there's a lot of information to keep track of.",
                bold: true,
              },
              'DANCOW Indonesia Cerdas is an educational competition that brings together elementary schools from across Indonesia through interactive learning and friendly competition.',
            ],
          },
        ],
        right: [
          {
            kind: 'steps',
            label: 'Approach',
            steps: [
              {
                heading: 'Website Content QA & Data Verification',
                body: 'I compared the campaign website with the master Google Sheets, checking school names, student profiles, winner information, competition locations, and timelines to make sure everything matched.',
              },
              {
                heading: 'Documentation & Update Tracking',
                body: 'I updated the relevant information in Google Sheets and Google Slides, keeping track of changes so the team had a consistent reference.',
              },
              {
                heading: 'IT Coordination & Website Updates',
                body: 'I communicated the required corrections to the IT team and followed up to make sure the website reflected the latest approved information.',
              },
              {
                heading: 'Ongoing Campaign Monitoring',
                body: 'As the competition progressed, I kept an eye on new updates, particularly participant details, school information, winners, and championship locations, to help keep the website current.',
              },
            ],
          },
        ],
      },
    ],
    period: 'June 2025 – September 2025',
    cover: media.dancowListing.src,
    details: [],
  },
  {
    slug: 'writing',
    category: 'personal',
    title: 'Writing & Creative Writing',
    meta: { title: 'Writing & Creative Writing — Dina Fitriani', description: 'Words' },
    blocks: [
      { type: 'hero', eyebrow: 'Personal Projects', title: 'Sometimes I write..' },
      {
        type: 'split',
        left: [
          {
            kind: 'text',
            paragraphs: [
              "I write about things I can't seem to leave alone.",
              "I've always had a lot going on in my head. Sometimes it's a question about the world, sometimes it's a memory I keep coming back to, and sometimes it's just a feeling I don't really know what to do with.",
            ],
          },
        ],
      },
      { type: 'label', text: "Here's some selected writings" },
      {
        type: 'writings',
        items: [
          {
            title: 'How Indonesian Government Call Poverty an “Entrepreneurship”',
            blurb:
              'An observation about my beloved country, and how the government repackages poverty as entrepreneurial success.',
            href: 'https://medium.com/@deournne/how-indonesian-government-learned-to-call-poverty-an-entrepreneurship-742b26a37357',
          },
          {
            title: 'The What If Door',
            blurb:
              'An exploration of missed choices, alternate versions of ourselves, and the lives we almost lived.',
            href: 'https://medium.com/@deournne/the-what-if-door-218a5c12068b',
          },
          {
            title: 'What Do You Think Are the Cruelest Words You Can Say to Someone You Once Loved?',
            blurb: 'Do you really love them if you say something that specifically kills them inside?',
            href: 'https://medium.com/@deournne/what-do-you-think-are-the-cruelest-words-you-can-say-to-someone-you-once-loved-f74d748f835f',
          },
        ],
      },
      { type: 'label', text: 'Sometimes I write songs instead of saying things out loud…' },
      {
        type: 'imageText',
        media: media.songLyric,
        paragraphs: [
          'Some are personal, some are sarcastic, and some are probably a little too specific.',
          [
            { text: 'King of Nothing, Tired of Love', italic: true, emphasis: true },
            ' is one of those pieces.',
          ],
          [
            'A lyrical piece using satire, irony, and metaphor to explore ego, hypocrisy, false authority, and the emptiness behind a carefully constructed image.. And yes, ',
            {
              text: 'sometimes I turn a complicated relationship into a song called……. ah you name it lah.',
              emphasis: true,
            },
          ],
        ],
      },
    ],
    discipline: 'Words',
    organisation: 'Personal',
    services: ['Writing', 'Creative Writing'],
    cover: media.songLyric.src,
    details: [media.songLyric.src, media.songLyric.src],
    overview: '',
    approach: '',
  },
  {
    slug: 'color-grading-and-visual-direction',
    category: 'personal',
    title: 'Color Grading & Visual Arts',
    meta: { title: 'Color Grading & Photo Editing — Dina Fitriani', description: 'Image' },
    blocks: [
      { type: 'hero', eyebrow: 'Personal projects' },
      { type: 'caption', items: ['Sometimes I do color grading for videos and pictures'] },
      { type: 'video', media: media.gradingBefore, maxWidth: 682 },
      { type: 'video', media: media.gradingAfter, maxWidth: 683 },
      { type: 'caption', items: ["Sometimes I'm a visual/art director.."] },
      { type: 'images', items: [media.comebackBefore, media.comebackAfter] },
      {
        type: 'split',
        left: [
          {
            kind: 'text',
            paragraphs: [
              [{ text: 'Comeback', italic: true }, ' by Delorians:'],
              'Explored the idea of young love through the red string theory, the belief that two people are connected by an invisible thread, no matter how far apart they are.',
              'The concept follows someone who refuses to let go of that connection, even when the other person has already moved on.',
            ],
          },
        ],
        right: [
          {
            kind: 'text',
            paragraphs: [
              'I translated the MV concept into visual symbols, using the red string as the central element throughout the story. I explored how visual metaphors could communicate emotions without relying too much on dialogue.',
              'For the Spotify Cover, I took the picture using an iPhone 12. I directed and composed the frame to make the red string and surrounding details work together as one visual story.\nI edited it, adjusting the colours (Lightroom & Snapseed) and overall mood to create a more cohesive visual atmosphere.\nI developed the final Spotify cover using ibis Paint X, combining the edited photograph with layered graphic elements, hand-drawn details, and handwritten typography. I wanted the final artwork to feel personal, slightly imperfect, and connected to the emotion behind the song.',
            ],
          },
        ],
      },
      { type: 'youtube', media: media.comebackVideo },
      { type: 'video', media: media.farGone, maxWidth: 609 },
      {
        type: 'split',
        left: [
          {
            kind: 'text',
            paragraphs: [
              [{ text: 'Far Gone Without You', italic: true }, ' by Delorians:'],
              'I wanted to create a visual atmosphere that felt nostalgic, intimate, and romantic.',
              "Inspired by the look of old Japanese home videos, I explored soft colours, blurry textures, and imperfect visuals to recreate the feeling of looking back at a memory you wish you could revisit.\nThe idea wasn't to make everything look polished. It was about making the visuals feel lived-in, almost like fragments of a love story captured on an old camera.",
            ],
          },
        ],
      },
      { type: 'caption', items: ['Sometimes I also paint or make something..'], bold: true },
      { type: 'image', media: media.sketches },
      { type: 'image', media: media.sculpting },
      {
        type: 'split',
        left: [
          {
            kind: 'text',
            paragraphs: [
              "Most of my art comes from somewhere personal,\nit's a feeling I can't quite put into words.\nSometimes it's something that happened, a memory, or an experience I don't know what to do with.",
              'I use painting, sculpting, sketching, and whatever materials I can get my hands on to give those feelings a shape. Some pieces are pretty. Some are uncomfortable. Some might not make sense unless you know the story behind them.',
            ],
          },
        ],
      },
    ],
    discipline: 'Image',
    organisation: 'Personal',
    services: ['Color Grading', 'Photo Editing'],
    cover: media.comebackAfter.src,
    details: [media.comebackBefore.src, media.sketches.src],
    overview: '',
    approach: '',
    featured: true,
  },
  {
    slug: 'short-film-lead',
    category: 'film',
    title: 'Short Film Projects',
    meta: { title: 'Short Film Projects — Dina Fitriani', description: 'Lead role' },
    blocks: [
      { type: 'hero', eyebrow: 'Film & Acting' },
      { type: 'youtube', media: media.remnantsVideo },
      { type: 'caption', items: ['Short film', 'Main actress / lead character'] },
      {
        type: 'split',
        left: [
          {
            kind: 'text',
            label: 'Overview',
            paragraphs: [
              'REMNANTS (2025)',
              { text: 'BEST FILM — DOSS SHORT FILM FESTIVAL', bold: true },
              'Nominated for Best Production Value & Best Cinematography.',
              'Directed by Mario Maith',
              {
                text: 'A story about intimacy, vulnerability, and the fragile nature of human connection.',
                italic: true,
              },
            ],
          },
        ],
        right: [
          {
            kind: 'text',
            label: 'Notes',
            paragraphs: [
              [
                'I was invited by a group of film students from Universitas Multimedia Nusantara (ASDC PH) to play Letha, the lead character in ',
                { text: 'Remnants', italic: true },
                '.',
              ],
              'I said yes partly because of my background in high school theatre, but mostly because I was drawn to the way the story used symbolic visuals to communicate emotions.',
              "With a runtime of just three minutes, there wasn't much room for dialogue. The story relied on visual metaphors, body language, and transitions to explore intimacy, abandonment, pregnancy, and motherhood.\nWater became one of the central symbols.",
              'An intimate moment gradually shifted into an underwater sequence, representing vulnerability, attachment, and the emotional weight of an experience that cannot simply be undone. Later, water returned as Letha faced abandonment and fear.',
              'More than anything, this project made me appreciate how much a visual can communicate without saying a single word. It also made me want to explore more of the filmmaking process, especially editing and visual storytelling.',
            ],
          },
        ],
      },
      { type: 'images', items: [media.remnantsAward, media.remnantsBts] },
      { type: 'caption', items: ['Short film', 'Main actress / lead character'] },
      { type: 'video', media: media.fireworks },
      {
        type: 'split',
        left: [
          {
            kind: 'text',
            label: 'Overview',
            paragraphs: [
              { text: 'FIREWORKS (2025)\nFor IFF Australia', bold: true },
              'A short film directed by Riovaldo.',
              'A story about emotional walls, childhood experiences, and the courage to let someone in.',
              "Through Adira's journey, the film explores how the things we experience growing up can shape the way we love, trust, and protect ourselves as adults.",
            ],
          },
        ],
        right: [
          {
            kind: 'text',
            label: 'Notes',
            paragraphs: [
              [
                { text: 'Fireworks', italic: true },
                ' follows Adira, a young woman who has grown used to handling everything on her own. Growing up in a troubled household, she learned early that keeping her feelings to herself was a way to stay safe.',
              ],
              "In another project with ASDC PH, I approached Adira as someone who wasn't necessarily cold or unwilling to connect. She was someone who had learned to become self-reliant because relying on others didn't always feel safe. I wanted to understand the difference between what she showed people and what she was actually feeling underneath.",
              "One of the most important parts of the story is the connection between Adira's childhood and her adult behaviour. Her childhood memories, especially the moments involving her parents and Arga, help explain why she struggles with vulnerability. As the story progresses, Adira moves between wanting companionship and pushing it away.",
              "I saw this as an internal conflict rather than simply a relationship problem. She wants to be understood, but she's afraid that being truly seen will eventually make someone leave. The fireworks scene represents a small but meaningful shift. Adira finally allows herself to take Arga's hand and experience a moment without immediately retreating into self-protection.",
              "For me, the ending isn't about someone magically fixing her. It's about her becoming willing to try again, even when vulnerability still feels unfamiliar.",
            ],
          },
        ],
      },
    ],
    discipline: 'Lead role',
    organisation: 'Film & Acting',
    services: ['Short film', 'Main actress / lead character'],
    cover: media.homeFilms.src,
    details: [media.remnantsAward.src, media.remnantsBts.src],
    overview: '',
    approach: '',
    video: media.remnantsVideo.embed,
    featured: true,
  },
]

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug)
}

export function getCategory(id: CategoryId) {
  return categories.find((c) => c.id === id)!
}

export function projectsIn(id: CategoryId) {
  return projects.filter((p) => p.category === id)
}

/** Old helper. New pages should use `project.next`. */
export function getNextProject(slug: string) {
  const current = getProject(slug)
  if (current?.next) return getProject(current.next)!
  const i = projects.findIndex((p) => p.slug === slug)
  return projects[(i + 1) % projects.length]
}

export function labelFor(pathname: string) {
  const path = pathname.length > 1 ? pathname.replace(/\/$/, '') : pathname
  if (path === '/') return 'Home'
  const nav = navItems.find((n) => n.href === path)
  if (nav) return nav.label
  if (path.startsWith('/work/')) {
    return getProject(path.replace('/work/', ''))?.title ?? 'Work'
  }
  return site.name
}
