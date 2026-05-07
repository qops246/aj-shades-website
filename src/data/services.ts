export interface ServiceData {
  icon: string;
  title: string;
  tagline: string;
  text: string;
  description: string;
  features: string[];
  heroImage: string;
  galleryImages: string[];
  videoUrl?: string;
}

export const SERVICES: ServiceData[] = [
  {
    icon: '/assets/icons/icons_screens.svg',
    title: 'Motorized Screens',
    tagline: 'Seamless Indoor-Outdoor Living',
    text: 'Keep the bugs out and comfort in. Perfect for patios, porches, and large openings.',
    description:
      'Our motorized screens offer seamless indoor-outdoor living. Choose from solar, insect, or privacy screens — all operable by remote, wall switch, or smart home integration. Built with commercial-grade tracks for smooth, quiet operation.',
    features: [
      'Solar, insect, and privacy screen options',
      'Remote, wall switch, or smart home control',
      'Commercial-grade tracks for smooth operation',
      'Custom-sized to fit any opening',
      'Wind-rated for California conditions',
    ],
    heroImage: '/assets/gallery/motorized-screen-installation-tarpon-springs-fl-2-scaled.jpg',
    galleryImages: [
      '/assets/gallery/sld-roll-down-shades2-1024x7682.jpg',
      '/assets/gallery/exterior-patio-shades-by-creative-blinds-exterior-poolside-view Firefly Upscaler 4x scale.jpg',
    ],
  },
  {
    icon: '/assets/icons/icons_awnings.svg',
    title: 'Retractable Awnings',
    tagline: 'Shade on Demand',
    text: 'Instant shade at the touch of a button. Stylish, durable, and built to perform.',
    description:
      'European-engineered retractable awnings with powder-coated aluminum frames and premium Sunbrella fabrics. Available with wind sensors, LED lighting, and remote operation. Customizable to fit any outdoor space.',
    features: [
      'European-engineered aluminum frames',
      'Premium Sunbrella fabric options',
      'Integrated wind sensors and LED lighting',
      'Remote and app-controlled operation',
      'Customizable sizes and colors',
    ],
    heroImage: '/assets/gallery/image31 Firefly Upscaler 4x scale.jpg',
    galleryImages: [
      '/assets/gallery/EPICA-NOTTE-01_23-1-1_b.jpg',
      '/assets/gallery/image22b Firefly Upscaler 2x scale.jpg',
    ],
  },
  {
    icon: '/assets/icons/icons_patio-covers.svg',
    title: 'Patio Covers',
    tagline: 'Permanent Shade, Lasting Value',
    text: 'Permanent shade solutions that add comfort, value, and beauty.',
    description:
      'From insulated aluminum roofs to lattice and solid covers, our patio structures are engineered for Southern California conditions. Every installation includes permits, engineering, and a transferable warranty.',
    features: [
      'Insulated aluminum roof systems',
      'Lattice and solid cover options',
      'Fully permitted and engineered',
      'Transferable warranty included',
      'Powder-coated finishes for durability',
    ],
    heroImage:
      '/assets/gallery/Alumawood-Patio-Cover-Ceiling-Fans-scaled Firefly Upscaler 2x scale.jpg',
    galleryImages: [
      '/assets/gallery/Insulated-Roof-Aluminum-Patio-Cover-Slate_White-Graphite_White-Modern-Downspout-in-Orange-Countyb.jpg',
      '/assets/gallery/image24b.jpg',
    ],
  },
  {
    icon: '/assets/icons/icons_automation.svg',
    title: 'Automation',
    tagline: 'Smart Control, Effortless Comfort',
    text: 'Smart control of your shades and awnings for effortless everyday living.',
    description:
      'Integrate your shades with Somfy, Lutron, or smart home systems. Schedule based on time of day, control via app or voice, and add wind/sun sensors for fully automated comfort.',
    features: [
      'Somfy and Lutron integration',
      'App and voice control (Alexa, Google)',
      'Automated wind and sun sensors',
      'Time-of-day scheduling',
      'Retrofit-compatible with existing installs',
    ],
    heroImage:
      '/assets/gallery/_f829855d-1d5b-487b-98ce-33777b054679 Firefly Upscaler 4x scale.jpg',
    galleryImages: [
      '/assets/gallery/actual-video-15.jpg',
      '/assets/gallery/6480307093832228834b.jpg',
    ],
  },
];
