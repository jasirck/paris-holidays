import type { Destination, TourPackage, Testimonial } from '../types/travel';

export const DESTINATIONS: Destination[] = [
  {
    id: 'dest-1',
    slug: 'paris-france',
    name: 'Paris & The French Riviera',
    country: 'France',
    region: 'Europe',
    tagline: 'Timeless Romance, Haute Cuisine & Côte d’Azur Sunsets',
    description: 'Immerse yourself in Parisian art museums, private Seine yacht cruises, and Michelin-starred dining before escaping to the azure waters of Nice and Cannes.',
    heroImage: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80',
    ],
    startingPrice: 210000,
    duration: '8 Days / 7 Nights',
    bestSeason: 'April – October',
    currency: 'Euro (€)',
    visaInfo: 'Schengen Visa required for non-EU travelers',
    highlights: ['Eiffel Tower VIP Access', 'Louvre Curator-Led Tour', 'Private Riviera Yacht Charter', 'Champagne Cellar Tasting'],
    topAttractions: [
      { name: 'Eiffel Tower & Champ de Mars', description: 'Priority lift access with sunset champagne toasts on the summit terrace.' },
      { name: 'Musée du Louvre & Tuileries', description: 'Curated morning walkthrough of the world’s most celebrated classical art collections.' },
      { name: 'Promenade des Anglais, Nice', description: 'Stroll along the historic waterfront followed by Old Town provencal dining.' }
    ],
    isFeatured: true,
    bentoSpan: 'featured',
    rating: 4.9,
    reviewsCount: 148,
  },
  {
    id: 'dest-2',
    slug: 'swiss-alps',
    name: 'Swiss Alps & Lake Lucerne',
    country: 'Switzerland',
    region: 'Europe',
    tagline: 'Glacial Panoramas, Pristine Lakes & Alpine Elegance',
    description: 'Journey across the majestic Swiss Alps aboard the Glacier Express, explore the storybook bridges of Lucerne, and unwind in world-class alpine spas.',
    heroImage: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
    ],
    startingPrice: 240000,
    duration: '7 Days / 6 Nights',
    bestSeason: 'Year-Round (Summer Hikes / Winter Skiing)',
    currency: 'Swiss Franc (CHF)',
    visaInfo: 'Schengen Visa required for non-EU travelers',
    highlights: ['First-Class Glacier Express Ticket', 'Mount Titlis Rotating Cable Car', 'Lake Lucerne Private Steamer', 'St. Moritz Luxury Chalets'],
    topAttractions: [
      { name: 'Chapel Bridge & Lucerne Old Town', description: '14th-century wooden pedestrian bridge with pictorial ceiling panels.' },
      { name: 'Jungfraujoch - Top of Europe', description: 'High-altitude railway observatory 3,454 meters above sea level.' }
    ],
    isFeatured: true,
    bentoSpan: 'standard',
    rating: 4.95,
    reviewsCount: 112,
  },
  {
    id: 'dest-3',
    slug: 'amalfi-coast',
    name: 'Amalfi Coast & Rome',
    country: 'Italy',
    region: 'Europe',
    tagline: 'Pastel Cliffside Villages, Ancient Antiquity & Mediterranean Savor',
    description: 'Delight in the clifftop glamour of Positano and Ravello paired with private VIP access to the Vatican and Roman Colosseum.',
    heroImage: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80',
    ],
    startingPrice: 198000,
    duration: '7 Days / 6 Nights',
    bestSeason: 'May – September',
    currency: 'Euro (€)',
    visaInfo: 'Schengen Visa',
    highlights: ['Positano Cliffside Suite', 'Capri Blue Grotto Boat Tour', 'Colosseum Underground VIP Tour', 'Limoncello Orchard Tasting'],
    topAttractions: [
      { name: 'Positano Marina Grande', description: 'Scenic pebbled beach with dramatic vertical cliffside architecture.' },
      { name: 'Vatican Museums & Sistine Chapel', description: 'After-hours quiet access to Michelangelo’s masterworks.' }
    ],
    isFeatured: true,
    bentoSpan: 'tall',
    rating: 4.88,
    reviewsCount: 96,
  },
  {
    id: 'dest-4',
    slug: 'kyoto-tokyo',
    name: 'Tokyo & Ancient Kyoto',
    country: 'Japan',
    region: 'Asia',
    tagline: 'Futuristic Metropolises & Serene Zen Sanctuaries',
    description: 'Ride the Shinkansen bullet train between neon-lit Tokyo avenues, imperial temples in Kyoto, and traditional onsen ryokans in Hakone.',
    heroImage: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80',
    ],
    startingPrice: 269000,
    duration: '9 Days / 8 Nights',
    bestSeason: 'March – May & October – November',
    currency: 'Japanese Yen (¥)',
    visaInfo: 'eVisa or Visa Waiver for qualified passports',
    highlights: ['Kyoto Tea Ceremony with Tea Master', 'Hakone Mount Fuji View Ryokan', 'Tokyo Michelin Kaiseki Dinner', 'Bullet Train First-Class Pass'],
    topAttractions: [
      { name: 'Fushimi Inari Taisha', description: 'Iconic path through thousands of vermilion torii gates winding up sacred Mount Inari.' },
      { name: 'Shibuya Crossing & Shinjuku Sky', description: 'Experience the electric pulse and 360-degree skyline views of Tokyo.' }
    ],
    isFeatured: true,
    bentoSpan: 'standard',
    rating: 4.96,
    reviewsCount: 134,
  },
  {
    id: 'dest-5',
    slug: 'maldives-atolls',
    name: 'Maldives Private Atolls',
    country: 'Maldives',
    region: 'Tropical Islands',
    tagline: 'Turquoise Lagoons & Overwater Sanctuary Luxury',
    description: 'Unrivaled tropical serenity featuring private overwater villas, bioluminescent beach dinners, and pristine coral reef diving.',
    heroImage: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=800&q=80',
    ],
    startingPrice: 325000,
    duration: '6 Days / 5 Nights',
    bestSeason: 'November – April',
    currency: 'US Dollar (USD) / Maldivian Rufiyaa',
    visaInfo: '30-Day Free Tourist Visa on Arrival',
    highlights: ['Overwater Pool Villa', 'Seaplane Scenic Transfer', 'Underwater Restaurant Dining', 'Private Dolphin Sunset Cruise'],
    topAttractions: [
      { name: 'North Malé Atoll Coral Gardens', description: 'Vibrant house reefs teeming with sea turtles, manta rays, and tropical fish.' },
      { name: 'Sandbank Stargazing Experience', description: 'Exclusive secluded candlelit dinner on an uninhabited sandbank.' }
    ],
    isFeatured: true,
    bentoSpan: 'wide',
    rating: 4.98,
    reviewsCount: 88,
  },
  {
    id: 'dest-6',
    slug: 'dubai-uae',
    name: 'Dubai & Arabian Deserts',
    country: 'United Arab Emirates',
    region: 'Middle East',
    tagline: 'Ultra-Modern Wonders, Desert Glamour & Arabian Hospitality',
    description: 'Marvel at architectural marvels like Burj Khalifa, embark on a private luxury desert safari, and relax in royal beachside resorts.',
    heroImage: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80',
    ],
    startingPrice: 165000,
    duration: '5 Days / 4 Nights',
    bestSeason: 'October – April',
    currency: 'UAE Dirham (AED)',
    visaInfo: 'Visa on arrival for most passports',
    highlights: ['Burj Khalifa Level 148 Lounge', 'Private Bedouin Desert Camp & Falconry', 'Marina Luxury Dinner Cruise', 'Old Dubai Gold & Spice Souk Walk'],
    topAttractions: [
      { name: 'Burj Khalifa & Dubai Fountain', description: 'The tallest building on earth accompanied by synchronized water and light choreography.' },
      { name: 'Dubai Desert Conservation Reserve', description: 'Dune exploration in vintage Land Rovers followed by fine outdoor dining.' }
    ],
    isFeatured: true,
    bentoSpan: 'wide',
    rating: 4.85,
    reviewsCount: 76,
  }
];

export const TOUR_PACKAGES: TourPackage[] = [
  {
    id: 'pkg-1',
    slug: 'royal-france-swiss-splendor',
    title: 'Royal France & Swiss Splendor',
    destinationId: 'dest-1',
    destinationName: 'Paris & The French Riviera',
    country: 'France & Switzerland',
    region: 'Europe',
    durationDays: 8,
    durationNights: 7,
    price: 210000,
    originalPrice: 240000,
    discountPercent: 12,
    travelTheme: 'Luxury',
    hotelRating: 5,
    flightIncluded: true,
    heroImage: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1000&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=800&q=80',
    ],
    highlights: [
      '3 Nights 5-Star Paris Hotel overlooking the Seine',
      'First-Class TGV High-Speed Rail to Geneva and Zurich',
      'Panoramic Glacier Express Day Journey',
      'All airport transfers in private Mercedes executive sedans'
    ],
    inclusions: [
      'Round-trip international flights in premium cabin economy/business option',
      '7 Nights luxury 5-star hotel accommodations with daily buffet breakfast',
      'Private guided tours of Eiffel Tower, Louvre, and Mount Titlis',
      'First-class rail tickets between Paris and Switzerland',
      '24/7 dedicated PARiS Holidays concierge phone support'
    ],
    exclusions: [
      'Personal discretionary expenses and alcoholic beverages outside scheduled tastings',
      'Optional travel cancellation insurance (available upon request)',
      'City tourist taxes payable directly to hotel (approx. €4/night)'
    ],
    itinerary: [
      {
        dayNumber: 1,
        title: 'Arrival in the City of Light',
        description: 'Private chauffeur meets you at Paris Charles de Gaulle (CDG) and transfers you to your luxury boutique hotel. Evening welcome dinner with views of the illuminated Eiffel Tower.',
        meals: ['Dinner'],
        hotel: 'Hôtel Plaza Athénée or Le Bristol Paris',
        activities: ['Chauffeur VIP Airport Pickup', 'Champagne Welcome Toast', 'Sunset Seine River Cruise']
      },
      {
        dayNumber: 2,
        title: 'Louvre Masterpieces & Bohemian Montmartre',
        description: 'Morning private curator walkthrough of the Louvre before public rush. Afternoon stroll through the winding cobblestone lanes and art ateliers of Montmartre.',
        meals: ['Breakfast', 'Lunch'],
        hotel: 'Hôtel Plaza Athénée',
        activities: ['Private Louvre Museum Entry', 'Montmartre Artists Square Guided Tour', 'Gourmet French Bistro Lunch']
      },
      {
        dayNumber: 3,
        title: 'Palace of Versailles Grandeur',
        description: 'Day excursion in a private sedan to the Palace of Versailles. Explore the Hall of Mirrors, Grand Trianon, and the royal musical gardens.',
        meals: ['Breakfast'],
        hotel: 'Hôtel Plaza Athénée',
        activities: ['Versailles Royal Apartments Access', 'Marie Antoinette Hamlet Walk', 'Evening Leisure in Paris']
      },
      {
        dayNumber: 4,
        title: 'First-Class TGV Rail to Lake Lucerne',
        description: 'Board the high-speed TGV Lyria in First Class through pastoral French countryside into Switzerland. Check in to your lakeside resort overlooking the Alps.',
        meals: ['Breakfast', 'Dinner'],
        hotel: 'Bürgenstock Hotel & Alpine Spa or Grand Hotel National',
        activities: ['First-Class Rail Crossing', 'Lucerne Lakefront Stroll', 'Traditional Swiss Fondue Dinner']
      },
      {
        dayNumber: 5,
        title: 'Mount Titlis Glacier Adventure',
        description: 'Ride the world’s first revolving cable car to the summit of Mount Titlis (3,020m). Walk the exhilarating Titlis Cliff Bridge and explore the glacier cave.',
        meals: ['Breakfast', 'Lunch'],
        hotel: 'Bürgenstock Hotel & Alpine Spa',
        activities: ['Rotair Cable Car Ascent', 'Glacier Ice Cave Walk', 'Panoramic Mountain Dining']
      },
      {
        dayNumber: 6,
        title: 'Glacier Express Scenic Rail to Zermatt',
        description: 'Board the legendary Glacier Express through the Swiss cantons, passing through 91 tunnels and over 291 bridges with panoramic glass roof vistas.',
        meals: ['Breakfast', 'Lunch on Board'],
        hotel: 'Mont Cervin Palace, Zermatt',
        activities: ['Glacier Express Scenic Journey', 'Matterhorn Village Exploration', 'Luxury Spa Relaxation']
      },
      {
        dayNumber: 7,
        title: 'Matterhorn Sunrise & Alpine Leisure',
        description: 'Wake to views of the iconic Matterhorn. Take the Gornergrat cogwheel train up for majestic vistas of 29 four-thousand-meter peaks.',
        meals: ['Breakfast', 'Farewell Gala Dinner'],
        hotel: 'Mont Cervin Palace, Zermatt',
        activities: ['Gornergrat Alpine Train', 'Matterhorn Reflection Photography', 'Celebratory 5-Course Dinner']
      },
      {
        dayNumber: 8,
        title: 'Zurich Departure or Onward Travel',
        description: 'Transfer in comfort to Zurich International Airport (ZRH) for your return flight or personalized itinerary extension.',
        meals: ['Breakfast'],
        hotel: 'Departure',
        activities: ['Private Zurich Airport Transfer', 'Assisted Tax-Free Shopping']
      }
    ],
    availableMonths: ['May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'],
    badgeText: 'Bestseller',
    isBestseller: true,
    rating: 4.96,
    reviewsCount: 84,
  },
  {
    id: 'pkg-2',
    slug: 'amalfi-coast-tuscan-trail',
    title: 'Amalfi Coastline & Tuscan Wine Trail',
    destinationId: 'dest-3',
    destinationName: 'Amalfi Coast & Rome',
    country: 'Italy',
    region: 'Europe',
    durationDays: 7,
    durationNights: 6,
    price: 198000,
    originalPrice: 218000,
    discountPercent: 9,
    travelTheme: 'Honeymoon',
    hotelRating: 5,
    flightIncluded: true,
    heroImage: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1000&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80',
    ],
    highlights: [
      'Private speedboat to Capri and the Blue Grotto',
      'Cliffside sea-view terrace suite in Positano',
      'Exclusive Chianti Classico vineyard tour with estate owners',
      'After-hours Roman Colosseum underground walking tour'
    ],
    inclusions: [
      'Round-trip international flights with seat selection',
      '6 Nights 5-star hotel accommodations with daily Italian breakfast',
      'Private chauffeured Mercedes for Amalfi Coast transfers',
      'Private Capri yacht excursion with skipper and prosecco',
      'Wine tastings and olive oil tasting lunches in Tuscany'
    ],
    exclusions: ['Discretionary gratuities', 'City tourist tax'],
    itinerary: [
      {
        dayNumber: 1,
        title: 'Rome Arrival & Colosseum Sunset',
        description: 'Arrive in Rome, transfer to your hotel near Piazza Navona. Evening private walking tour of the illuminated Forum and Trevi Fountain.',
        meals: ['Dinner'],
        hotel: 'Hotel de Russie Rome',
        activities: ['Rome VIP Transfer', 'Twilight Roman Fountains Walk']
      },
      {
        dayNumber: 2,
        title: 'The Vatican & Journey South to Positano',
        description: 'Morning VIP Vatican tour, followed by a comfortable scenic drive south along the Bay of Naples to your cliffside haven in Positano.',
        meals: ['Breakfast', 'Lunch'],
        hotel: 'Le Sirenuse or Villa Franca Positano',
        activities: ['Vatican Museums', 'Amalfi Drive Panoramic Views']
      },
      {
        dayNumber: 3,
        title: 'Capri Island Yacht Cruise',
        description: 'Full day aboard a private Riva motor yacht exploring the Faraglioni rock formations, White and Green grottos, and Capri harbor.',
        meals: ['Breakfast', 'Gourmet Picnic at Sea'],
        hotel: 'Le Sirenuse Positano',
        activities: ['Private Yacht to Capri', 'Blue Grotto Exploration', 'Anacapri Chairlift Vista']
      },
      {
        dayNumber: 4,
        title: 'Ravello Gardens & Tuscan Transfer',
        description: 'Visit the hanging gardens of Villa Cimbrone in Ravello, followed by high-speed rail transfer into the undulating hills of Tuscany.',
        meals: ['Breakfast', 'Dinner'],
        hotel: 'Castello di Casole, A Belmond Hotel',
        activities: ['Villa Cimbrone Gardens', 'Frecciarossa High-Speed Rail', 'Tuscan Welcome Feast']
      },
      {
        dayNumber: 5,
        title: 'Chianti Wine Masterclass & Truffle Hunt',
        description: 'Morning truffle hunt through private oak forests with certified hounds, followed by a multi-vintage Chianti tasting lunch.',
        meals: ['Breakfast', 'Truffle Lunch'],
        hotel: 'Castello di Casole',
        activities: ['Private Truffle Hunting', 'Cellar Barrel Tasting']
      },
      {
        dayNumber: 6,
        title: 'Florence Renaissance Art Walk',
        description: 'Private guide reveals the secrets of the Uffizi Gallery, Ponte Vecchio, and the Duomo of Florence. Evening leisure for leather shopping.',
        meals: ['Breakfast'],
        hotel: 'Castello di Casole',
        activities: ['Uffizi Gallery Fast-Track', 'Florence Historic Center Walk']
      },
      {
        dayNumber: 7,
        title: 'Departure via Florence / Rome',
        description: 'Private transfer to airport for departure flights or extended European touring.',
        meals: ['Breakfast'],
        hotel: 'Departure',
        activities: ['Private Airport Transfer']
      }
    ],
    availableMonths: ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'],
    badgeText: 'Honeymoon Favorite',
    isBestseller: true,
    rating: 4.98,
    reviewsCount: 62,
  },
  {
    id: 'pkg-3',
    slug: 'tokyo-neon-kyoto-zen',
    title: 'Tokyo Neon to Kyoto Zen: Cultural Odyssey',
    destinationId: 'dest-4',
    destinationName: 'Tokyo & Ancient Kyoto',
    country: 'Japan',
    region: 'Asia',
    durationDays: 9,
    durationNights: 8,
    price: 269000,
    originalPrice: 295000,
    discountPercent: 8,
    travelTheme: 'Cultural',
    hotelRating: 5,
    flightIncluded: true,
    heroImage: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1000&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80',
    ],
    highlights: [
      'Bullet Train Green Car (First Class) Pass between Tokyo, Kyoto, and Osaka',
      'Authentic Onsen Ryokan night with multi-course Kaiseki in Hakone',
      'Private Geisha dinner encounter in Gion, Kyoto',
      'Digital art immersion at teamLab Planets and Tokyo Sky Tree'
    ],
    inclusions: [
      'All flights in premium international carrier',
      '8 Nights luxury accommodations in Tokyo, Hakone, and Kyoto',
      'Green Car Shinkansen bullet train pass with seat reservations',
      'Private licensed English-speaking scholar guides',
      'Daily breakfast and 4 exclusive culinary dinners'
    ],
    exclusions: ['Optional baggage delivery services beyond included 1 piece'],
    itinerary: [
      {
        dayNumber: 1,
        title: 'Welcome to Futuristic Tokyo',
        description: 'Arrive at Haneda or Narita. Chauffeur transfer to your hotel in Ginza. Evening cocktail overlooking the illuminated Tokyo skyline.',
        meals: ['Dinner'],
        hotel: 'The Tokyo Station Hotel or Palace Hotel Tokyo',
        activities: ['Airport VIP Meet & Greet', 'Ginza Orientation Walk']
      },
      {
        dayNumber: 2,
        title: 'Asakusa Shrine & teamLab Digital Art',
        description: 'Contrast ancient Senso-ji Temple with the multisensory digital universe of teamLab Planets in Toyosu.',
        meals: ['Breakfast', 'Lunch'],
        hotel: 'Palace Hotel Tokyo',
        activities: ['Senso-ji Traditional Temple Walk', 'teamLab VIP Entry', 'Tsukiji Outer Market Food Tour']
      },
      {
        dayNumber: 3,
        title: 'Mount Fuji & Hakone Thermal Springs',
        description: 'Travel to Hakone via Romancecar train. Cable car views of steaming volcanic valleys and serene Lake Ashi pirate ship cruise.',
        meals: ['Breakfast', 'Kaiseki Dinner'],
        hotel: 'Gora Kadan Luxury Ryokan',
        activities: ['Lake Ashi Cruise', 'Owakudani Volcanic Valley', 'Natural Thermal Onsen Bath']
      },
      {
        dayNumber: 4,
        title: 'Shinkansen Bullet Train to Ancient Kyoto',
        description: 'Glittering bullet train speeds west to the imperial capital of Kyoto. Afternoon exploration of Kinkaku-ji (Golden Pavilion).',
        meals: ['Breakfast'],
        hotel: 'The Ritz-Carlton Kyoto or Suiran Luxury Collection',
        activities: ['Green Car Bullet Train', 'Golden Pavilion Stroll']
      },
      {
        dayNumber: 5,
        title: 'Arashiyama Bamboo Grove & Tenryu-ji',
        description: 'Walk through whispering green bamboo stalks in early morning silence. Visit the 14th-century Zen gardens of Tenryu-ji.',
        meals: ['Breakfast', 'Traditional Shojin Ryori Lunch'],
        hotel: 'The Ritz-Carlton Kyoto',
        activities: ['Bamboo Grove Exploration', 'Zen Meditation Experience', 'Monkey Mountain Hike']
      },
      {
        dayNumber: 6,
        title: 'Fushimi Inari & Gion Evening Stroll',
        description: 'Hike through 10,000 red Torii gates. In the evening, explore the lantern-lit tea houses of Gion with an exclusive tea ceremony.',
        meals: ['Breakfast', 'Dinner'],
        hotel: 'The Ritz-Carlton Kyoto',
        activities: ['Fushimi Inari Torii Gate Trail', 'Private Gion Geisha Ceremony']
      },
      {
        dayNumber: 7,
        title: 'Nara Deer Park & Giant Bronze Buddha',
        description: 'Short excursion to Nara to encounter sacred free-roaming sika deer and behold Todai-ji Temple, one of the world’s largest wooden buildings.',
        meals: ['Breakfast'],
        hotel: 'The Ritz-Carlton Kyoto',
        activities: ['Nara Deer Sanctuary Interaction', 'Todai-ji Great Buddha Tour']
      },
      {
        dayNumber: 8,
        title: 'Osaka Food Capital Street Safari',
        description: 'Afternoon trip to Osaka’s Dotonbori district. Taste wagyu skewers, takoyaki, and artisanal street delicacies with an expert food curator.',
        meals: ['Breakfast', 'Street Food Tasting Tour'],
        hotel: 'The Ritz-Carlton Kyoto',
        activities: ['Osaka Castle Observation Deck', 'Dotonbori Neon Night Safari']
      },
      {
        dayNumber: 9,
        title: 'Kansai Departure',
        description: 'Private transfer to Kansai International Airport (KIX) for homeward journey.',
        meals: ['Breakfast'],
        hotel: 'Departure',
        activities: ['KIX Airport Chauffeur Drop-off']
      }
    ],
    availableMonths: ['Mar', 'Apr', 'May', 'Sep', 'Oct', 'Nov'],
    badgeText: 'Curated Cultural Experience',
    isBestseller: false,
    rating: 4.95,
    reviewsCount: 54,
  },
  {
    id: 'pkg-4',
    slug: 'maldives-private-lagoon-retreat',
    title: 'Maldives Private Lagoon Retreat',
    destinationId: 'dest-5',
    destinationName: 'Maldives Private Atolls',
    country: 'Maldives',
    region: 'Tropical Islands',
    durationDays: 6,
    durationNights: 5,
    price: 325000,
    originalPrice: 355000,
    discountPercent: 8,
    travelTheme: 'Luxury',
    hotelRating: 5,
    flightIncluded: true,
    heroImage: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1000&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=800&q=80',
    ],
    highlights: [
      'Sunset Water Villa with private infinity plunge pool and direct lagoon slide',
      'Scenic twin-engine seaplane round-trip transfers',
      'All-inclusive premium dine-around plan at 5 international island restaurants',
      'Complimentary non-motorized watersports and daily snorkel gear'
    ],
    inclusions: [
      'Return flights to Malé (MLE)',
      '5 Nights in Luxury Overwater Pool Villa',
      'Round-trip seaplane flight between Malé and resort island',
      'All-Inclusive gourmet meal plan with curated wine cellar access',
      '60-Minute couple signature Ayurvedic spa treatment'
    ],
    exclusions: ['Motorized jet-ski rentals and scuba diving certification courses'],
    itinerary: [
      {
        dayNumber: 1,
        title: 'Seaplane Arrival in Paradise',
        description: 'Arrive at Velana International Airport in Malé. Enter the private resort lounge before boarding your scenic seaplane flight over turquoise atolls.',
        meals: ['Dinner'],
        hotel: 'Soneva Jani or Anantara Kihavah Villas',
        activities: ['Seaplane Flight', 'Villa Welcome Champagne', 'Barefoot Beach Sunset Stroll']
      },
      {
        dayNumber: 2,
        title: 'Lagoon Snorkeling & House Reef Exploration',
        description: 'Step directly from your private sun deck into crystal-clear warm waters to explore untouched coral reefs with our resident marine biologist.',
        meals: ['Breakfast', 'Lunch', 'Dinner'],
        hotel: 'Overwater Pool Villa',
        activities: ['Guided Coral Snorkel', 'Paddleboarding in Calm Lagoon']
      },
      {
        dayNumber: 3,
        title: 'Sandbank Picnic & Dolphin Sunset Cruise',
        description: 'Midday private tender boat to a deserted sandbank for a chef-prepared seafood lunch. In the late afternoon, cruise alongside pods of spinner dolphins.',
        meals: ['Breakfast', 'Seafood Sandbank Lunch', 'Dinner'],
        hotel: 'Overwater Pool Villa',
        activities: ['Private Sandbank Excursion', 'Wild Dolphin Sunset Safari']
      },
      {
        dayNumber: 4,
        title: 'Overwater Spa & Stargazing Observatory',
        description: 'Indulge in a holistic restorative spa treatment suspended over ocean waters. In the evening, visit the on-island telescope observatory with an astronomer.',
        meals: ['Breakfast', 'Lunch', 'Dinner'],
        hotel: 'Overwater Pool Villa',
        activities: ['60-Min Marine Collagen Massage', 'Celestial Observatory Session']
      },
      {
        dayNumber: 5,
        title: 'Private Yacht Charter & Beach Cinema',
        description: 'Charter a luxury motor catamaran for an afternoon of deep-sea exploration. As night falls, relax on plush beach daybeds for a cinema screening under the stars.',
        meals: ['Breakfast', 'Lunch', 'Beach BBQ Gala Dinner'],
        hotel: 'Overwater Pool Villa',
        activities: ['Private Catamaran Cruise', 'Silent Cinema on the Sand']
      },
      {
        dayNumber: 6,
        title: 'Farewell Seaplane Flight to Malé',
        description: 'Enjoy a leisurely final breakfast over the water before your scenic seaplane flight back to Malé for your connecting flight home.',
        meals: ['Breakfast'],
        hotel: 'Departure',
        activities: ['Seaplane Transfer to MLE']
      }
    ],
    availableMonths: ['Jan', 'Feb', 'Mar', 'Apr', 'Nov', 'Dec'],
    badgeText: 'Ultimate Luxury',
    isBestseller: true,
    rating: 5.0,
    reviewsCount: 42,
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Eleanor & Marcus Vance',
    location: 'London, United Kingdom',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    packageTitle: 'Royal France & Swiss Splendor',
    rating: 5,
    travelDate: 'September 2026',
    quote: 'PARiS Holidays made our 20th anniversary trip completely flawless. From the private driver waiting at Charles de Gaulle to the first-class Glacier Express tickets, everything was meticulously organized. Truly a 5-star experience.'
  },
  {
    id: 'test-2',
    name: 'David K. Sutherland',
    location: 'Toronto, Canada',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    packageTitle: 'Amalfi Coastline & Tuscan Wine Trail',
    rating: 5,
    travelDate: 'July 2026',
    quote: 'The team handled every single detail with immense professionalism. The private Capri yacht excursion was the highlight of our lives. No hidden fees, no stress—just genuine luxury travel.'
  },
  {
    id: 'test-3',
    name: 'Amina & Tariq Al-Mansoor',
    location: 'Dubai, UAE',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80',
    packageTitle: 'Tokyo Neon to Kyoto Zen',
    rating: 5,
    travelDate: 'May 2026',
    quote: 'Traveling with children through Japan could have been overwhelming, but the private guides and seamless bullet train bookings made it effortless. PARiS Holidays is our go-to agency forever.'
  }
];

