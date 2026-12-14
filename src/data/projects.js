/*
  Portfolio projects.

  category   'short-form' | 'motion' | 'long-form'   which group it appears in
  formatType 'vertical' | 'landscape'  shape of the original video (used by the player)
  bento      'tall' | 'wide'           optional, motion grid only: a 'tall' card spans two
                                       rows, a 'wide' card spans two columns
  thumbnail  poster image shown before the preview plays
  videoUrl   the full video, used for the hover preview and the player.
             Omit it for a piece hosted on YouTube.
  youtubeId  optional: the YouTube id. When set, the player shows a YouTube
             embed instead of a local file, and the card shows its poster
             with no hover preview.
*/

const projects = [
  // Short-form (9:16)
  {
    id: 'sf-1',
    title: 'Direct-to-camera commercial',
    client: 'Commercial client',
    type: 'Short-form ad',
    category: 'short-form',
    formatType: 'vertical',
    aspect: '9:16',
    duration: '0:31',
    platform: 'Instagram Reels and TikTok',
    description:
      'A presenter-led commercial cut for vertical feeds. A fast opening hook, speed ramps on the transitions, layered sound design and a custom grade keep it moving for the full thirty seconds.',
    tools: ['Premiere Pro', 'After Effects', 'DaVinci Resolve'],
    thumbnail: '/colorlab-client2.jpg',
    videoUrl: '/client2 final.mp4',
  },
  {
    id: 'sf-2',
    title: 'Adventure montage',
    client: 'Travel and adventure',
    type: 'Short-form montage',
    category: 'short-form',
    formatType: 'vertical',
    aspect: '9:16',
    duration: '0:19',
    platform: 'Instagram Reels',
    description:
      'Snow, sky and road footage pulled into one high-energy reel. Masked collage transitions and matched movement carry each shot into the next, timed tightly to the music.',
    tools: ['Premiere Pro', 'CapCut', 'DaVinci Resolve'],
    thumbnail: '/thumb_tour.jpg',
    videoUrl: '/tour.mp4',
  },
  {
    id: 'sf-3',
    title: 'Hair clinic campaign',
    client: 'Hair transplant clinic',
    type: 'Short-form ad',
    category: 'short-form',
    formatType: 'vertical',
    aspect: '9:16',
    duration: '0:21',
    platform: 'Instagram Reels and TikTok',
    description:
      'An Amharic-language clinic ad built around a presenter, with animated Amharic captions, picture-in-picture cutaways and street b-roll from Addis Ababa.',
    tools: ['Premiere Pro', 'After Effects', 'DaVinci Resolve'],
    thumbnail: '/thumb_hair.jpg',
    videoUrl: '/hair transplant.mp4',
  },

  // Motion design
  {
    id: 'mg-1',
    title: 'Hello, dear client',
    client: 'Creative studio',
    type: 'Kinetic title sequence',
    category: 'motion',
    formatType: 'landscape',
    bento: 'wide',
    aspect: '16:9',
    duration: '0:10',
    platform: 'Motion showcase',
    description:
      'A kinetic type sequence. A quiet “Hello” opens into light-beam wipes and an oversized “Dear client” title, closing on a full-frame color wipe.',
    tools: ['After Effects', 'Premiere Pro'],
    thumbnail: '/thumb_ae.jpg',
    videoUrl: '/main.mp4',
  },
  {
    id: 'mg-2',
    title: 'Light',
    client: 'Brand campaign',
    type: 'Text animation',
    category: 'motion',
    formatType: 'landscape',
    aspect: '16:9',
    duration: '0:05',
    platform: 'Campaign title',
    description:
      'A neon-outline title lit by a moving light source, with glow and timing tuned to a five-second loop.',
    tools: ['After Effects'],
    thumbnail: '/thumb_light.jpg',
    videoUrl: '/Light text animation.mp4',
  },
  {
    id: 'mg-3',
    title: 'YouTube channel intro',
    client: 'Creator channel',
    type: 'Logo sting',
    category: 'motion',
    formatType: 'landscape',
    aspect: '16:9',
    duration: '0:03',
    platform: 'YouTube',
    description:
      'A three-second channel intro. Concentric rings pulse outward from the center and resolve on the logo in a single, clean beat.',
    tools: ['After Effects', 'Premiere Pro'],
    thumbnail: '/thumb_yt.jpg',
    videoUrl: '/Youtube log.mp4',
  },

];

export default projects;
