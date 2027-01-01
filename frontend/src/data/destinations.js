
const destinations = [
  {
    id: 'manali',
    name: 'Manali',
    location: 'Himachal Pradesh, India',
    category: 'Nature',
    description:
      'Explore beautiful mountains, snow-covered landscapes, peaceful valleys and scenic Himalayan views.',
    image:
      'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=1000',
    bestTime: 'March to June and December to February',
    highlights: [
      'Solang Valley',
      'Hadimba Temple',
      'Old Manali',
      'Rohtang Pass',
    ],
    activities: [
      'Snow activities',
      'Trekking',
      'Mountain sightseeing',
      'Paragliding',
    ],
  },

  {
    id: 'kedarnath',
    name: 'Kedarnath',
    location: 'Uttarakhand, India',
    category: 'Monuments',
    description:
      'Discover a famous Himalayan pilgrimage destination surrounded by magnificent snow-covered peaks.',
    image:
      'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=1000',
    bestTime: 'May to June and September to October',
    highlights: [
      'Kedarnath Temple',
      'Gaurikund',
      'Vasuki Tal',
      'Bhairavnath Temple',
    ],
    activities: [
      'Pilgrimage',
      'Trekking',
      'Mountain sightseeing',
      'Photography',
    ],
  },

  {
    id: 'valley-of-flowers',
    name: 'Valley of Flowers',
    location: 'Chamoli, Uttarakhand, India',
    category: 'Trekking',
    description:
      'Walk through a spectacular Himalayan valley filled with seasonal wildflowers and breathtaking natural scenery.',
    image:
      'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=1000',
    bestTime: 'July to September',
    highlights: [
      'Valley of Flowers National Park',
      'Ghangaria',
      'Hemkund Sahib',
      'Pushpawati River',
    ],
    activities: [
      'Trekking',
      'Photography',
      'Nature walks',
      'Bird watching',
    ],
  },

  {
    id: 'spiti-valley',
    name: 'Spiti Valley',
    location: 'Himachal Pradesh, India',
    category: 'Adventure',
    description:
      'Experience dramatic cold-desert landscapes, ancient monasteries, mountain villages and unforgettable road trips.',
    image:
      'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1000',
    bestTime: 'May to October',
    highlights: [
      'Key Monastery',
      'Chandratal Lake',
      'Kibber Village',
      'Dhankar Monastery',
    ],
    activities: [
      'Road trips',
      'Camping',
      'Photography',
      'Mountain exploration',
    ],
  },

  {
    id: 'ladakh',
    name: 'Ladakh',
    location: 'Ladakh, India',
    category: 'Adventure',
    description:
      'Explore high-altitude lakes, rugged mountains, beautiful valleys and spectacular Himalayan roads.',
    image:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1000',
    bestTime: 'May to September',
    highlights: [
      'Pangong Lake',
      'Nubra Valley',
      'Magnetic Hill',
      'Shanti Stupa',
    ],
    activities: [
      'Biking',
      'Camping',
      'Road trips',
      'Photography',
    ],
  },

  {
    id: 'bali',
    name: 'Bali',
    location: 'Indonesia',
    category: 'Beaches',
    description:
      'Enjoy tropical beaches, green rice terraces, beautiful temples and relaxing island experiences.',
    image:
      'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1000',
    bestTime: 'April to October',
    highlights: [
      'Uluwatu Temple',
      'Ubud',
      'Nusa Penida',
      'Tanah Lot Temple',
    ],
    activities: [
      'Beach activities',
      'Snorkelling',
      'Cultural tours',
      'Water sports',
    ],
  },

  {
    id: 'goa',
    name: 'Goa',
    location: 'India',
    category: 'Beaches',
    description:
      'Relax on sunny beaches, explore Portuguese-influenced architecture and enjoy coastal experiences.',
    image:
      'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=1000',
    bestTime: 'November to February',
    highlights: [
      'Baga Beach',
      'Fort Aguada',
      'Old Goa',
      'Palolem Beach',
    ],
    activities: [
      'Beach walks',
      'Water sports',
      'Sightseeing',
      'Dolphin watching',
    ],
  },

  {
    id: 'taj-mahal',
    name: 'Taj Mahal',
    location: 'Agra, Uttar Pradesh, India',
    category: 'Monuments',
    description:
      'Visit one of the world’s most celebrated monuments and admire its remarkable Mughal architecture.',
    image:
      'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=1000',
    bestTime: 'October to March',
    highlights: [
      'Taj Mahal',
      'Agra Fort',
      'Mehtab Bagh',
      'Fatehpur Sikri',
    ],
    activities: [
      'Heritage tours',
      'Photography',
      'Architecture exploration',
      'Historical sightseeing',
    ],
  },

  {
    id: 'rishikesh',
    name: 'Rishikesh',
    location: 'Uttarakhand, India',
    category: 'Adventure',
    description:
      'Discover a riverside destination known for yoga, river rafting, peaceful surroundings and Himalayan scenery.',
    image:
      'https://images.unsplash.com/photo-1793765321137-975858f3daed?w=1000',
    bestTime: 'September to November and February to May',
    highlights: [
      'Triveni Ghat',
      'Ram Jhula',
      'Neer Garh Waterfall',
      'Beatles Ashram',
    ],
    activities: [
      'River rafting',
      'Yoga',
      'Camping',
      'Bungee jumping',
    ],
  },

  {
    id: 'everest-region',
    name: 'Everest Region',
    location: 'Nepal',
    category: 'Trekking',
    description:
      'Experience remarkable Himalayan landscapes, Sherpa culture and trails near the world’s highest mountain.',
    image:
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1000',
    bestTime: 'March to May and September to November',
    highlights: [
      'Namche Bazaar',
      'Everest Base Camp Trail',
      'Tengboche Monastery',
      'Kala Patthar',
    ],
    activities: [
      'High-altitude trekking',
      'Photography',
      'Mountain sightseeing',
      'Cultural exploration',
    ],
  },

  {
    id: 'jaipur',
    name: 'Jaipur',
    location: 'Rajasthan, India',
    category: 'Culture',
    description:
      'Explore colourful markets, royal palaces, historic forts and the beautiful Pink City.',
    image:
      'https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?w=1000',
    bestTime: 'October to March',
    highlights: [
      'Hawa Mahal',
      'Amber Fort',
      'City Palace',
      'Jantar Mantar',
    ],
    activities: [
      'Heritage walks',
      'Shopping',
      'Cultural tours',
      'Food exploration',
    ],
  },
]

export default destinations
