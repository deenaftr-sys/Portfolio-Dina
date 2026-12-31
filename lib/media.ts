/**
 * Every file in public/media/ and where it came from. Originals in
 * "Website Portofolio Assets" (WPA) are untouched copies unless noted.
 *
 * public/media name                  <- source
 * home-hero.jpg                      <- WPA/Home page/Home hero banner.jpg
 * home-brands.png                    <- WPA/Home page/Home - Brands.png
 * home-films.jpg                     <- WPA/Home page/Home - Films.JPG
 * dancow-banner.png                  <- WPA/Work page/Brands/Nestlé - Dancow/dancow banner .png
 * lactogrow-poster.avif              <- WPA/Work page/Brands/Nestlé - Lactogrow/https_youtu.be_hVVzeIP2YeI….avif
 * lactogrow-banner.avif              <- Framer download qiLYknvGBrJXtZiWttxiVEWMnp8.avif
 * lactogrow-video-poster.jpg         <- download https://i.ytimg.com/vi/hVVzeIP2YeI/maxresdefault.jpg (66492 bytes)
 * milo-poster.png                    <- WPA/Work page/Brands/Nestlé - MILO Indonesia/https_youtu.be_w-OtnwjJRk8….png
 * remnants-poster.jpg                <- WPA/Work page/Films/https_youtu.be_57RhRGeYOA0….jpg
 * remnants-bts.jpg                   <- WPA/Work page/Films/Remnants BTS.JPG (12.8 MB, compress later)
 * remnants-award.jpg                 <- WPA/Work page/Films/Remnants Won 1st Best Short film….PNG (JPEG data)
 * short-film-still.png               <- Framer download EIaydHVePruihDYfhEDTtf42Jk.png
 * fireworks-hero.mp4                 <- WPA/Work page/Films/fireworks Hero.mp4
 * WPA/Work page/Personal Projects/colorgrading & visual arts/ ("CG"):
 * color-grading-before.mp4           <- CG/A. example before.mov, re-encoded H.264 SDR
 * color-grading-after.mp4            <- CG/A. example after.mp4
 * comeback-cover-after.jpg           <- CG/B. Spotify Cover After.jpg
 * comeback-cover-before.jpg          <- CG/B. Spotify Cover Raw Before.jpeg
 * comeback-video-poster.jpg          <- CG/https_youtu.be_MMcsHn4W4qw….jpg
 * far-gone-without-you.mp4           <- CG/C. Far gone without you.mp4 (28 MB, compress later)
 * sculpting.jpg                      <- CG/sculpting.JPEG
 * sketch-and-painting.jpg            <- CG/sketch and painting.jpg.jpeg
 * song-lyric.jpg                     <- WPA/Work page/Personal Projects/Writing/song lyric.jpeg
 * *-poster.jpg for the four .mp4     <- frame at 1s, extracted with ffmpeg
 */

export type ImageMedia = {
  kind: 'image'
  src: string
  /** Intrinsic size of the file. */
  width: number
  height: number
  alt: string
  /** Framer shows a crop of the file: box aspect ratio (w / h) + CSS object-position, with object-fit: cover. */
  aspect?: number
  position?: string
}

export type VideoMedia = {
  kind: 'video'
  src: string
  width: number
  height: number
  alt: string
  poster: string
}

export type YouTubeMedia = {
  kind: 'youtube'
  id: string
  embed: string
  title: string
  alt: string
  /** Local poster image (its own size, not the video's 16:9). */
  poster: string
  posterWidth: number
  posterHeight: number
}

export type Media = ImageMedia | VideoMedia | YouTubeMedia

const image = (
  file: string,
  width: number,
  height: number,
  alt: string,
  crop?: { aspect: number; position: string },
): ImageMedia => ({ kind: 'image', src: `/media/${file}`, width, height, alt, ...crop })

const video = (name: string, width: number, height: number, alt: string): VideoMedia => ({
  kind: 'video',
  src: `/media/${name}.mp4`,
  width,
  height,
  alt,
  poster: `/media/${name}-poster.jpg`,
})

const youtube = (
  id: string,
  title: string,
  file: string,
  posterWidth: number,
  posterHeight: number,
  alt: string,
): YouTubeMedia => ({
  kind: 'youtube',
  id,
  embed: `https://www.youtube.com/embed/${id}`,
  title,
  alt,
  poster: `/media/${file}`,
  posterWidth,
  posterHeight,
})

const portraitAlt = 'Dina Fitriani smiling, wearing a black shirt against a light wall'
const miloAlt = 'MILO PRO and Ramengurl campaign visual: a woman in glasses sipping from a MILO PRO carton'
const lactogrowAlt =
  'LACTOGROW Figur Tak Tergantikan campaign: a mother and daughter playing beside a personalised doll figure'
const dancowAlt = 'DANCOW Indonesia Cerdas poster: three schoolchildren running across a bright green field'
const underwaterAlt = 'A woman in a white dress floating underwater in blue light'
const coverAfterAlt =
  'Come Back cover art: two friends lying head to head with tin-can phones, joined by a red string shaped like a heart'

export const media = {
  homeHero: image('home-hero.jpg', 4096, 2730, portraitAlt),
  /** About page portrait: Framer's crop of the hero photo. */
  aboutPortrait: image('home-hero.jpg', 4096, 2730, portraitAlt, {
    aspect: 2442 / 2730,
    position: '55.7% 50%',
  }),
  homeBrands: image('home-brands.png', 941, 1107, miloAlt),
  homeFilms: image('home-films.jpg', 1060, 1484, underwaterAlt),

  miloListing: image('milo-poster.png', 941, 1672, miloAlt),
  miloVideo: youtube('w-OtnwjJRk8', 'MILO PRO campaign video', 'milo-poster.png', 941, 1672, miloAlt),

  lactogrowListing: image('lactogrow-poster.avif', 750, 1034, lactogrowAlt),
  lactogrowBanner: image('lactogrow-banner.avif', 2880, 800, lactogrowAlt),
  lactogrowVideo: youtube(
    'hVVzeIP2YeI',
    'LACTOGROW Figur Tak Tergantikan video',
    'lactogrow-video-poster.jpg',
    1280,
    720,
    'LACTOGROW PlayWorld screen on a phone: a mother and son playing in a ball pit',
  ),

  dancowListing: image('dancow-banner.png', 1119, 1405, dancowAlt),
  /** DANCOW project hero: Framer's crop of the same banner. */
  dancowHero: image('dancow-banner.png', 1119, 1405, dancowAlt, {
    aspect: 1119 / 918,
    position: '50% 31.6%',
  }),

  gradingBefore: video('color-grading-before', 1920, 1080, 'Night pool scene before colour grading'),
  gradingAfter: video('color-grading-after', 1280, 404, 'The same pool scene after a green colour grade'),
  comebackBefore: image(
    'comeback-cover-before.jpg',
    3970,
    2637,
    'Unedited photo of two friends lying head to head with tin-can phones joined by a red string',
  ),
  comebackAfter: image('comeback-cover-after.jpg', 2637, 2637, coverAfterAlt),
  comebackVideo: youtube(
    'MMcsHn4W4qw',
    'Come Back by Delorians, music video',
    'comeback-video-poster.jpg',
    2637,
    2637,
    coverAfterAlt,
  ),
  farGone: video(
    'far-gone-without-you',
    1280,
    720,
    'Far Gone Without You: soft, home-video style footage of two people running through grass',
  ),
  sketches: image(
    'sketch-and-painting.jpg',
    4093,
    964,
    'A strip of artworks: line sketches, a dancer drawing, painted eyes and stones, and a Mona Lisa study',
  ),
  /** Framer crops this strip vertically. */
  sculpting: image(
    'sculpting.jpg',
    4096,
    1365,
    'Four stages of a face sculpture, from bare clay to a painted eye with a wound holding cigarettes',
    { aspect: 4096 / 1164, position: '50% 50.7%' },
  ),

  shortFilmStill: image(
    'short-film-still.png',
    1529,
    640,
    'A woman sitting on a bed beside a rain-covered window',
  ),
  remnantsVideo: youtube(
    '57RhRGeYOA0',
    'Remnants, short film',
    'remnants-poster.jpg',
    1280,
    720,
    'Remnants film poster: two hands reaching for each other in red light',
  ),
  remnantsAward: image(
    'remnants-award.jpg',
    1206,
    1483,
    'Trophy and certificate naming Remnants the winner of Best Short Film',
  ),
  remnantsBts: image(
    'remnants-bts.jpg',
    6192,
    3480,
    'Behind the scenes of Remnants: Dina in a white top in a pool at night, holding swimming goggles',
  ),
  fireworks: video('fireworks-hero', 1280, 720, 'Fireworks: a man holding sparklers on a beach at night'),

  songLyric: image('song-lyric.jpg', 2921, 3895, 'A hand holding a notebook open to handwritten song lyrics'),
}
