import type {
  CategoryInfo,
  FaqItem,
  JournalArticle,
  Product,
  ProjectConcept,
  SampleReview,
} from '../types/furniture';

export const HERO_IMAGE_URL = '/images/hero-living-room.jpg';
export const BEFORE_EMPTY_LIVING_URL = '/images/before-empty-living.jpg';

export const INITIAL_CATEGORIES: CategoryInfo[] = [
  {
    id: 'living-room',
    name: { en: 'Living Room', am: 'የሳሎን ዕቃዎች' },
    subtitle: {
      en: 'Sectionals, sofas, armchairs, coffee & side tables, TV stands',
      am: 'ሶፋዎች፣ አክሰንት ወንበሮች፣ የቡና ጠረጴዛዎች እና የቲቪ ማስቀመጫዎች',
    },
    visualKey: 'photo-curved-sofa',
    photoUrl: '/images/curved-sofa.jpg',
  },
  {
    id: 'bedroom',
    name: { en: 'Bedroom', am: 'የመኝታ ክፍል' },
    subtitle: {
      en: 'King & queen beds, bedside tables, wardrobes & dressing tables',
      am: 'ኪንግና ኩዊን አልጋዎች፣ የጎን ጠረጴዛዎች፣ ቁም ሳጥኖች እና ድሬሲንግ ቴብሎች',
    },
    visualKey: 'photo-luxury-bed',
    photoUrl: '/images/luxury-king-bed.jpg',
  },
  {
    id: 'dining-room',
    name: { en: 'Dining Room', am: 'የመመገቢያ ክፍል' },
    subtitle: {
      en: 'Solid walnut dining tables, chairs & family dining sets',
      am: 'ጠንካራ የዋልነት መመገቢያ ጠረጴዛዎች እና ወንበሮች',
    },
    visualKey: 'photo-walnut-dining',
    photoUrl: '/images/walnut-dining-table.jpg',
  },
  {
    id: 'office-furniture',
    name: { en: 'Office Furniture', am: 'የቢሮ ዕቃዎች' },
    subtitle: {
      en: 'Executive desks, architectural bookshelves & workspace systems',
      am: 'የሥራ አስኪያጅ ጠረጴዛዎች እና የመጽሐፍ መደርደሪያዎች',
    },
    visualKey: 'photo-office-desk',
    photoUrl: '/images/executive-office-desk.jpg',
  },
  {
    id: 'kitchen-furniture',
    name: { en: 'Kitchen Furniture', am: 'የኩሽና ዕቃዎች' },
    subtitle: {
      en: 'Modular kitchen cabinetry, islands & woven oak counter stools',
      am: 'ዘመናዊ የኩሽና ካቢኔቶች እና የመስሪያ ደሴት ወንበሮች',
    },
    visualKey: 'photo-kitchen-cabinetry',
    photoUrl: '/images/kitchen-cabinetry.jpg',
  },
  {
    id: 'kids-furniture',
    name: { en: 'Kids Furniture', am: 'የልጆች ዕቃዎች' },
    subtitle: {
      en: 'Solid beech storage beds crafted for growing rooms',
      am: 'ለልጆች ክፍል የተዘጋጁ ምቹ አልጋዎችና መሳቢያዎች',
    },
    visualKey: 'photo-kids-storage-bed',
    photoUrl: '/images/kids-storage-bed.jpg',
  },
  {
    id: 'storage-accessories',
    name: { en: 'Storage & Cabinets', am: 'ማስቀመጫና ካቢኔቶች' },
    subtitle: {
      en: 'Display cabinetry, open library shelving & room organizers',
      am: 'የማሳያ ካቢኔቶች እና ሰፊ የግድግዳ መደርደሪያዎች',
    },
    visualKey: 'photo-kitchen-display-cabinetry',
    photoUrl: '/images/kitchen-display-cabinetry.jpg',
  },
  {
    id: 'custom-designs',
    name: { en: 'Custom Designs', am: 'ልዩ ዲዛይኖች' },
    subtitle: {
      en: 'Bespoke wall shelves, tailored millwork & made-to-measure units',
      am: 'በክፍል መጠን የሚዘጋጁ ልዩ መደርደሪያዎችና ዲዛይኖች',
    },
    visualKey: 'photo-floating-wall-shelves',
    photoUrl: '/images/floating-wall-shelves.jpg',
  },
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'cff-01',
    slug: 'bethel-boucle-sectional-sofa',
    category: 'living-room',
    name: {
      en: 'Bethel Bouclé Sectional Sofa',
      am: 'ቤቴል ቡክሌ ኤል-ቅርጽ ሶፋ',
    },
    description: {
      en: 'Curved L-shape sectional in ivory bouclé with deep lounge cushions and a kiln-dried hardwood frame.',
      am: 'በክሬም ቡክሌ ጨርቅ እና በጠንካራ እንጨት የተሰራ ሰፊ የሳሎን ኤል-ቅርጽ ሶፋ።',
    },
    material: {
      en: 'Ivory Bouclé & Hardwood Frame',
      am: 'የቡክሌ ጨርቅ እና ጠንካራ እንጨት',
    },
    dimensions: '295 × 175 × 78 cm',
    priceETB: 128500,
    featured: true,
    popularityScore: 99,
    createdAtOrder: 22,
    visualKey: 'photo-hero-sectional',
    photoUrl: '/images/hero-living-room.jpg',
    colors: [
      { id: 'cream', name: { en: 'Warm Cream', am: 'ክሬም' }, hex: '#EFE9DD' },
      { id: 'navy', name: { en: 'Deep Navy', am: 'ጥልቅ ሰማያዊ' }, hex: '#0B2D52' },
      { id: 'stone', name: { en: 'Warm Grey', am: 'ግራጫ' }, hex: '#A8A59E' },
    ],
    inStock: true,
  },
  {
    id: 'cff-02',
    slug: 'entoto-curved-three-seater',
    category: 'living-room',
    name: {
      en: 'Entoto Curved 3-Seater Sofa',
      am: 'እንጦጦ ክብ ባለ 3 መቀመጫ ሶፋ',
    },
    description: {
      en: 'Sculpted arched silhouette anchored on a solid walnut plinth with tailored performance upholstery.',
      am: 'በዋልነት እንጨት መሠረት ላይ የተቀመጠ ለዘመናዊ ሳሎን ተስማሚ ባለ 3 መቀመጫ ሶፋ።',
    },
    material: {
      en: 'Textured Bouclé & Walnut Base',
      am: 'የቡክሌ ጨርቅ እና ዋልነት እንጨት',
    },
    dimensions: '235 × 96 × 79 cm',
    priceETB: 96000,
    compareAtPriceETB: 108000,
    featured: true,
    onSale: true,
    popularityScore: 96,
    createdAtOrder: 21,
    visualKey: 'photo-curved-sofa',
    photoUrl: '/images/curved-sofa.jpg',
    colors: [
      { id: 'cream', name: { en: 'Warm Cream', am: 'ክሬም' }, hex: '#F2ECE1' },
      { id: 'navy', name: { en: 'Deep Navy', am: 'ጥልቅ ሰማያዊ' }, hex: '#0B2D52' },
    ],
    inStock: true,
  },
  {
    id: 'cff-03',
    slug: 'weyra-fluted-walnut-king-bed',
    category: 'bedroom',
    name: {
      en: 'Weyra Fluted Walnut King Bed',
      am: 'ወይራ ባለ-መስመር ዋልነት ኪንግ አልጋ',
    },
    description: {
      en: 'Vertical-fluted solid walnut headboard paired with a tailored oatmeal linen platform frame.',
      am: 'ቀጥ ያለ የዋልነት ራስጌ እና በሊነን ጨርቅ የተሸፈነ ጠንካራ ኪንግ አልጋ።',
    },
    material: {
      en: 'Fluted Walnut & Oatmeal Linen',
      am: 'ዋልነት እንጨት እና ሊነን ጨርቅ',
    },
    dimensions: '215 × 195 × 135 cm',
    priceETB: 112000,
    featured: true,
    popularityScore: 95,
    createdAtOrder: 20,
    visualKey: 'photo-luxury-bed',
    photoUrl: '/images/luxury-king-bed.jpg',
    colors: [
      { id: 'walnut', name: { en: 'Natural Walnut', am: 'ዋልነት' }, hex: '#6B442A' },
      { id: 'cream', name: { en: 'Oatmeal Linen', am: 'ክሬም ሊነን' }, hex: '#E3DACB' },
    ],
    inStock: true,
  },
  {
    id: 'cff-04',
    slug: 'addis-architectural-dining-table',
    category: 'dining-room',
    name: {
      en: 'Addis Solid Walnut Dining Table',
      am: 'አዲስ ጠንካራ የዋልነት መመገቢያ ጠረጴዛ',
    },
    description: {
      en: 'Eight-seat solid walnut dining table with chamfered edges and sculptural trestle legs.',
      am: 'ለ8 ሰዎች የሚበቃ ሰፊና ጠንካራ የቤተሰብ የዋልነት መመገቢያ ጠረጴዛ።',
    },
    material: {
      en: 'Solid Smoked Walnut Timber',
      am: 'ጠንካራ ዋልነት እንጨት',
    },
    dimensions: '240 × 105 × 76 cm',
    priceETB: 84500,
    featured: true,
    popularityScore: 94,
    createdAtOrder: 19,
    visualKey: 'photo-walnut-dining',
    photoUrl: '/images/walnut-dining-table.jpg',
    colors: [
      { id: 'walnut', name: { en: 'Smoked Walnut', am: 'ዋልነት' }, hex: '#5C3A21' },
      { id: 'oak', name: { en: 'Natural Oak', am: 'ኦክ' }, hex: '#B88E5B' },
    ],
    inStock: true,
  },
  {
    id: 'cff-05',
    slug: 'bole-executive-office-desk',
    category: 'office-furniture',
    name: {
      en: 'Bole Executive Walnut & Steel Desk',
      am: 'ቦሌ የሥራ አስኪያጅ የቢሮ ጠረጴዛ',
    },
    description: {
      en: 'Clean architectural workstation combining soft-close walnut drawers with a brushed stainless steel frame.',
      am: 'መሳቢያዎች ያሉት የዋልነት እንጨት እና የብረት ክፈፍ ያለው ዘመናዊ የቢሮ ጠረጴዛ።',
    },
    material: {
      en: 'American Walnut & Stainless Steel',
      am: 'ዋልነት እንጨት እና ብሩሽድ ስቲል',
    },
    dimensions: '180 × 85 × 75 cm',
    priceETB: 72000,
    compareAtPriceETB: 79500,
    featured: true,
    onSale: true,
    popularityScore: 92,
    createdAtOrder: 18,
    visualKey: 'photo-office-desk',
    photoUrl: '/images/executive-office-desk.jpg',
    colors: [
      { id: 'walnut', name: { en: 'Walnut & Silver', am: 'ዋልነት እና ብር' }, hex: '#6B442A' },
      { id: 'navy', name: { en: 'Navy & Silver', am: 'ሰማያዊ እና ብር' }, hex: '#0B2D52' },
    ],
    inStock: true,
  },
  {
    id: 'cff-06',
    slug: 'bespoke-navy-oak-kitchen-cabinet',
    category: 'kitchen-furniture',
    name: {
      en: 'Bethel Matte Navy & Oak Kitchen System',
      am: 'ቤቴል ሰማያዊ እና ኦክ የኩሽና ካቢኔት',
    },
    description: {
      en: 'Modular oak upper cabinets paired with deep navy base cabinetry and a natural stone waterfall island.',
      am: 'ላይኛው ክፍል በኦክ እንጨት ታችኛው በጥልቅ ሰማያዊ የተሰራ ዘመናዊ የኩሽና ካቢኔት።',
    },
    material: {
      en: 'Matte Lacquer & Natural Oak',
      am: 'ማት ቀለም እና ኦክ እንጨት',
    },
    dimensions: '360 × 65 × 240 cm (Modular)',
    priceETB: 165000,
    featured: true,
    popularityScore: 91,
    createdAtOrder: 17,
    visualKey: 'photo-kitchen-cabinetry',
    photoUrl: '/images/kitchen-cabinetry.jpg',
    colors: [
      { id: 'navy', name: { en: 'Deep Navy & Oak', am: 'ሰማያዊ እና ኦክ' }, hex: '#0B2D52' },
      { id: 'cream', name: { en: 'Warm Cream & Oak', am: 'ክሬም እና ኦክ' }, hex: '#F0E9DC' },
    ],
    inStock: true,
  },
  {
    id: 'cff-07',
    slug: 'sheba-slatted-tv-console',
    category: 'living-room',
    name: {
      en: 'Sheba Slatted Media TV Console',
      am: 'ሸባ ባለ-መስመር የቲቪ ኮንሶል',
    },
    description: {
      en: 'Low-profile walnut media stand with fluted doors, concealed cable channels, and brushed metal legs.',
      am: 'ገመዶችን የሚደብቅ እና ባለ-መስመር በሮች ያሉት ዘመናዊ የቲቪ ማስቀመጫ።',
    },
    material: {
      en: 'Walnut Timber & Brushed Steel',
      am: 'ዋልነት እንጨት እና የብረት እግሮች',
    },
    dimensions: '200 × 45 × 52 cm',
    priceETB: 44500,
    featured: true,
    popularityScore: 90,
    createdAtOrder: 16,
    visualKey: 'photo-walnut-tv-console',
    photoUrl: '/images/walnut-tv-console.jpg',
    colors: [
      { id: 'walnut', name: { en: 'Warm Walnut', am: 'ዋልነት' }, hex: '#6B442A' },
      { id: 'navy', name: { en: 'Matte Navy', am: 'ጥልቅ ሰማያዊ' }, hex: '#0B2D52' },
    ],
    inStock: true,
  },
  {
    id: 'cff-08',
    slug: 'aksum-travertine-coffee-table',
    category: 'living-room',
    name: {
      en: 'Aksum Drum Walnut Coffee Table',
      am: 'አክሱም ክብ የቡና ጠረጴዛ',
    },
    description: {
      en: 'Sculptural rounded walnut coffee table with a recessed base, bringing organic warmth to living spaces.',
      am: 'ለሳሎን መቀመጫዎች የተመጣጠነ ውበትን የሚሰጥ ክብ የዋልነት የቡና ጠረጴዛ።',
    },
    material: {
      en: 'Turned Walnut Timber',
      am: 'የተጠረበ ዋልነት እንጨት',
    },
    dimensions: '105 × 105 × 38 cm',
    priceETB: 31500,
    compareAtPriceETB: 36000,
    onSale: true,
    popularityScore: 89,
    createdAtOrder: 15,
    visualKey: 'photo-drum-coffee-table',
    photoUrl: '/images/drum-coffee-table.jpg',
    colors: [
      { id: 'walnut', name: { en: 'Rich Walnut', am: 'ጥቁር ዋልነት' }, hex: '#5A3820' },
      { id: 'oak', name: { en: 'Honey Oak', am: 'ኦክ' }, hex: '#B99262' },
    ],
    inStock: true,
  },
  {
    id: 'cff-09',
    slug: 'kazanchis-four-door-wardrobe',
    category: 'bedroom',
    name: {
      en: 'Kazanchis 4-Door Oak Wardrobe',
      am: 'ካዛንቺስ ባለ 4 በር የኦክ ቁም ሳጥን',
    },
    description: {
      en: 'Full-height four-door solid oak wardrobe with hanging rails, linen shelves, and brushed silver pulls.',
      am: 'ሰፊ የልብስ ማንጠልጠያና መደርደሪያዎች ያሉት ባለ 4 በር ዘመናዊ የኦክ ቁም ሳጥን።',
    },
    material: {
      en: 'Solid Oak & Brushed Hardware',
      am: 'ኦክ እንጨት እና የብረት እጀታዎች',
    },
    dimensions: '210 × 60 × 225 cm',
    priceETB: 92000,
    featured: true,
    popularityScore: 88,
    createdAtOrder: 14,
    visualKey: 'photo-oak-wardrobe',
    photoUrl: '/images/oak-wardrobe.jpg',
    colors: [
      { id: 'oak', name: { en: 'Warm Oak', am: 'ኦክ' }, hex: '#B88E5B' },
      { id: 'cream', name: { en: 'Cream Lacquer', am: 'ክሬም' }, hex: '#EDE6D8' },
    ],
    inStock: true,
  },
  {
    id: 'cff-10',
    slug: 'gullele-sculpted-dining-chair-pair',
    category: 'dining-room',
    name: {
      en: 'Gullele Sculpted Dining Chair (Set of 2)',
      am: 'ጉለሌ የመመገቢያ ወንበር (ጥንድ)',
    },
    description: {
      en: 'Ergonomic curved backrest with cream leatherette cushions resting on a solid walnut wood frame.',
      am: 'ለጀርባ ምቹ ክብ መደገፊያና በክሬም ጨርቅ የተሸፈነ ጥንድ የመመገቢያ ወንበር።',
    },
    material: {
      en: 'Solid Walnut & Cream Leatherette',
      am: 'ዋልነት እንጨት እና ክሬም ቆዳ ጨርቅ',
    },
    dimensions: '54 × 56 × 79 cm (Each)',
    priceETB: 26800,
    popularityScore: 87,
    createdAtOrder: 13,
    visualKey: 'photo-sculpted-dining-chairs',
    photoUrl: '/images/sculpted-dining-chairs.jpg',
    colors: [
      { id: 'cream', name: { en: 'Cream & Walnut', am: 'ክሬም እና ዋልነት' }, hex: '#EFE9DD' },
      { id: 'navy', name: { en: 'Navy & Oak', am: 'ሰማያዊ እና ኦክ' }, hex: '#0B2D52' },
    ],
    inStock: true,
  },
  {
    id: 'cff-11',
    slug: 'tana-architectural-bookshelf',
    category: 'office-furniture',
    name: {
      en: 'Tana Walnut Library Bookshelf',
      am: 'ጣና የቢሮ የመጽሐፍ መደርደሪያ',
    },
    description: {
      en: 'Full-height solid walnut shelving wall with a steel ladder rail and lower cabinet storage.',
      am: 'ሙሉ ግድግዳ የሚሸፍን የዋልነት የመጽሐፍ መደርደሪያ እና የታች ዝግ ካቢኔት።',
    },
    material: {
      en: 'Smoked Walnut & Steel Rail',
      am: 'ዋልነት እንጨት እና የብረት መሰላል',
    },
    dimensions: '220 × 40 × 240 cm',
    priceETB: 86000,
    popularityScore: 86,
    createdAtOrder: 12,
    visualKey: 'photo-walnut-bookshelf-wall',
    photoUrl: '/images/walnut-bookshelf-wall.jpg',
    colors: [
      { id: 'walnut', name: { en: 'Smoked Walnut', am: 'ዋልነት' }, hex: '#6B442A' },
      { id: 'oak', name: { en: 'Natural Oak', am: 'ኦክ' }, hex: '#B88E5B' },
    ],
    inStock: true,
  },
  {
    id: 'cff-12',
    slug: 'selam-kids-storage-bed',
    category: 'kids-furniture',
    name: {
      en: 'Selam Kids Storage Bed',
      am: 'ሰላም የልጆች አልጋ ከመሳቢያ ጋር',
    },
    description: {
      en: 'Rounded-corner beech twin bed with two spacious under-bed storage drawers for toys and bedding.',
      am: 'ክብ ጠርዞች እና ከታች ሁለት ሰፊ መሳቢያዎች ያሉት የልጆች አልጋ።',
    },
    material: {
      en: 'Solid Beech & Matte Safe Finish',
      am: 'ለስላሳ እንጨት እና ደህንነቱ የተጠበቀ ቀለም',
    },
    dimensions: '200 × 100 × 92 cm',
    priceETB: 49500,
    popularityScore: 85,
    createdAtOrder: 11,
    visualKey: 'photo-kids-storage-bed',
    photoUrl: '/images/kids-storage-bed.jpg',
    colors: [
      { id: 'oak', name: { en: 'Natural Beech', am: 'የተፈጥሮ እንጨት' }, hex: '#C79F6C' },
      { id: 'navy', name: { en: 'Navy Accent', am: 'ሰማያዊ' }, hex: '#0B2D52' },
    ],
    inStock: true,
  },
  {
    id: 'cff-13',
    slug: 'yeka-minimalist-dressing-table',
    category: 'bedroom',
    name: {
      en: 'Yeka Oak Dressing Table & Mirror',
      am: 'የካ ዘመናዊ ድሬሲንግ ቴብል ከመስታወት ጋር',
    },
    description: {
      en: 'Minimalist solid oak vanity desk with dual drawers, arched silver mirror, and matching stool.',
      am: 'ቅጥ ያለው መስታወት፣ መሳቢያዎች እና መቀመጫ ያለው የኦክ የመኳኳያ ጠረጴዛ።',
    },
    material: {
      en: 'Solid Oak & Arch Mirror',
      am: 'ኦክ እንጨት እና መስታወት',
    },
    dimensions: '120 × 45 × 145 cm',
    priceETB: 42000,
    compareAtPriceETB: 46500,
    onSale: true,
    popularityScore: 84,
    createdAtOrder: 10,
    visualKey: 'photo-vanity-dressing-table',
    photoUrl: '/images/vanity-dressing-table.jpg',
    colors: [
      { id: 'oak', name: { en: 'Natural Oak', am: 'ኦክ' }, hex: '#B88E5B' },
      { id: 'cream', name: { en: 'Cream & Oak', am: 'ክሬም እና ኦክ' }, hex: '#EFE9DD' },
    ],
    inStock: true,
  },
  {
    id: 'cff-14',
    slug: 'entoto-floating-walnut-shelves',
    category: 'custom-designs',
    name: {
      en: 'Entoto Floating Walnut Wall Shelves (Set of 3)',
      am: 'እንጦጦ የግድግዳ መደርደሪያ (ባለ 3)',
    },
    description: {
      en: 'Concealed-bracket solid walnut wall shelves custom-sized for living rooms, studies, and displays.',
      am: 'ለሳሎንና ለቢሮ ግድግዳ ውበት የተዘጋጁ ባለ 3 ጠንካራ የዋልነት መደርደሪያዎች።',
    },
    material: {
      en: 'Solid Walnut & Steel Brackets',
      am: 'ዋልነት እንጨት እና የብረት መያዣ',
    },
    dimensions: '120 × 26 × 4 cm (Each)',
    priceETB: 23500,
    popularityScore: 80,
    createdAtOrder: 9,
    visualKey: 'photo-floating-wall-shelves',
    photoUrl: '/images/floating-wall-shelves.jpg',
    colors: [
      { id: 'navy', name: { en: 'Walnut on Navy Wall', am: 'ዋልነት እና ሰማያዊ' }, hex: '#0B2D52' },
      { id: 'cream', name: { en: 'Walnut on Cream Wall', am: 'ዋልነት እና ክሬም' }, hex: '#EFE9DD' },
    ],
    inStock: true,
  },
  {
    id: 'cff-15',
    slug: 'lideta-crimson-accent-armchair',
    category: 'living-room',
    name: {
      en: 'Lideta Crimson Accent Armchair',
      am: 'ልደታ የሳሎን አክሰንት ወንበር',
    },
    description: {
      en: 'Deep crimson wool bouclé lounge armchair sculpted with fluid solid walnut armrests.',
      am: 'በጥንቃቄ የተጠረበ የዋልነት እጀታ እና ጥልቅ ቀይ ጨርቅ ያለው የሳሎን ወንበር።',
    },
    material: {
      en: 'Solid Walnut & Crimson Bouclé',
      am: 'ዋልነት እንጨት እና ቀይ ቡክሌ ጨርቅ',
    },
    dimensions: '74 × 80 × 76 cm',
    priceETB: 36500,
    popularityScore: 88,
    createdAtOrder: 8,
    visualKey: 'photo-crimson-armchair',
    photoUrl: '/images/crimson-armchair.jpg',
    colors: [
      { id: 'red', name: { en: 'Brand Crimson', am: 'ቀይ' }, hex: '#C43D36' },
      { id: 'navy', name: { en: 'Deep Navy', am: 'ጥልቅ ሰማያዊ' }, hex: '#0B2D52' },
      { id: 'cream', name: { en: 'Warm Cream', am: 'ክሬም' }, hex: '#EFE9DD' },
    ],
    inStock: true,
  },
  {
    id: 'cff-16',
    slug: 'bole-navy-lounge-chair',
    category: 'living-room',
    name: {
      en: 'Bole Navy Spindled Lounge Chair',
      am: 'ቦሌ ሰማያዊ የሳሎን ላውንጅ ወንበር',
    },
    description: {
      en: 'Slatted timber-back lounge chair finished in brushed walnut with deep navy textured cushions.',
      am: 'በዋልነት እንጨት እና በጥልቅ ሰማያዊ ትራሶች የተሰራ ዘመናዊ የሳሎን ወንበር።',
    },
    material: {
      en: 'Walnut Timber & Navy Linen Weave',
      am: 'ዋልነት እንጨት እና ሰማያዊ ጨርቅ',
    },
    dimensions: '72 × 78 × 75 cm',
    priceETB: 34000,
    popularityScore: 86,
    createdAtOrder: 7,
    visualKey: 'photo-navy-lounge-chair',
    photoUrl: '/images/navy-lounge-chair.jpg',
    colors: [
      { id: 'navy', name: { en: 'Deep Navy', am: 'ጥልቅ ሰማያዊ' }, hex: '#0B2D52' },
      { id: 'cream', name: { en: 'Warm Cream', am: 'ክሬም' }, hex: '#EFE9DD' },
    ],
    inStock: true,
  },
  {
    id: 'cff-17',
    slug: 'kera-round-walnut-side-table',
    category: 'living-room',
    name: {
      en: 'Kera Round Walnut Side Table',
      am: 'ቄራ ክብ የዋልነት የጎን ጠረጴዛ',
    },
    description: {
      en: 'Three-legged beveled solid walnut side table sized cleanly beside armchairs or sofas.',
      am: 'ከሶፋ ወይም ከአክሰንት ወንበር ጎን የሚቀመጥ ባለ 3 እግር ክብ የዋልነት ጠረጴዛ።',
    },
    material: {
      en: 'Solid Turned Walnut',
      am: 'ጠንካራ ዋልነት እንጨት',
    },
    dimensions: '52 × 52 × 56 cm',
    priceETB: 18500,
    popularityScore: 82,
    createdAtOrder: 6,
    visualKey: 'photo-walnut-side-table',
    photoUrl: '/images/walnut-side-table.jpg',
    colors: [
      { id: 'walnut', name: { en: 'Natural Walnut', am: 'ዋልነት' }, hex: '#6B442A' },
      { id: 'oak', name: { en: 'Natural Oak', am: 'ኦክ' }, hex: '#B88E5B' },
    ],
    inStock: true,
  },
  {
    id: 'cff-18',
    slug: 'gerji-oak-queen-platform-bed',
    category: 'bedroom',
    name: {
      en: 'Gerji Solid Oak Queen Platform Bed',
      am: 'ገርጂ ጠንካራ የኦክ ኩዊን አልጋ',
    },
    description: {
      en: 'Warm honey oak queen bed frame paired with a matching single-drawer oak bedside table.',
      am: 'ለስላሳ የኦክ እንጨት ክፈፍ ያለው ምቹ ኩዊን አልጋ።',
    },
    material: {
      en: 'Solid European Oak',
      am: 'ጠንካራ ኦክ እንጨት',
    },
    dimensions: '205 × 165 × 105 cm',
    priceETB: 78500,
    popularityScore: 85,
    createdAtOrder: 5,
    visualKey: 'photo-oak-queen-bed',
    photoUrl: '/images/oak-queen-bed.jpg',
    colors: [
      { id: 'oak', name: { en: 'Natural Oak', am: 'ኦክ' }, hex: '#B88E5B' },
      { id: 'walnut', name: { en: 'Walnut Stain', am: 'ዋልነት' }, hex: '#6B442A' },
    ],
    inStock: true,
  },
  {
    id: 'cff-19',
    slug: 'weyra-walnut-bedside-table',
    category: 'bedroom',
    name: {
      en: 'Weyra Walnut 2-Drawer Bedside Table',
      am: 'ወይራ የዋልነት የአልጋ ጎን ጠረጴዛ',
    },
    description: {
      en: 'Compact walnut nightstand offering an open book niche above two deep soft-close drawers.',
      am: 'ክፍት የመጽሐፍ መደርደሪያና ሁለት መሳቢያዎች ያሉት የዋልነት የአልጋ ጎን ጠረጴዛ።',
    },
    material: {
      en: 'Solid Walnut Timber',
      am: 'ዋልነት እንጨት',
    },
    dimensions: '55 × 44 × 56 cm',
    priceETB: 21500,
    popularityScore: 83,
    createdAtOrder: 4,
    visualKey: 'photo-walnut-bedside-table',
    photoUrl: '/images/walnut-bedside-table.jpg',
    colors: [
      { id: 'walnut', name: { en: 'Natural Walnut', am: 'ዋልነት' }, hex: '#6B442A' },
      { id: 'oak', name: { en: 'Warm Oak', am: 'ኦክ' }, hex: '#B88E5B' },
    ],
    inStock: true,
  },
  {
    id: 'cff-20',
    slug: 'yeka-boucle-vanity-stool',
    category: 'bedroom',
    name: {
      en: 'Yeka Bouclé Vanity Bench Stool',
      am: 'የካ ቡክሌ የመኳኳያ መቀመጫ',
    },
    description: {
      en: 'Double-cushioned cream bouclé stool on turned walnut legs, tailored for dressing tables and bedrooms.',
      am: 'በዋልነት እግሮችና በክሬም ቡክሌ ጨርቅ የተሰራ ምቹ የመኝታ ክፍል መቀመጫ።',
    },
    material: {
      en: 'Ivory Bouclé & Walnut Legs',
      am: 'የቡክሌ ጨርቅ እና ዋልነት እግሮች',
    },
    dimensions: '62 × 42 × 46 cm',
    priceETB: 16800,
    popularityScore: 79,
    createdAtOrder: 3,
    visualKey: 'photo-boucle-vanity-stool',
    photoUrl: '/images/boucle-vanity-stool.jpg',
    colors: [
      { id: 'cream', name: { en: 'Warm Cream', am: 'ክሬም' }, hex: '#EFE9DD' },
      { id: 'stone', name: { en: 'Warm Grey', am: 'ግራጫ' }, hex: '#A8A59E' },
    ],
    inStock: true,
  },
  {
    id: 'cff-21',
    slug: 'kolfe-woven-oak-counter-stools',
    category: 'kitchen-furniture',
    name: {
      en: 'Kolfe Woven Leather & Oak Bar Stools (Set of 3)',
      am: 'ኮልፌ የኦክ የኩሽና ደሴት ወንበሮች (ባለ 3)',
    },
    description: {
      en: 'Solid oak counter-height stools featuring hand-woven saddle leather seats and ergonomic backrests.',
      am: 'በኦክ እንጨት እና በተጠለፈ ቆዳ የተሰሩ 3 የኩሽና ደሴት ወንበሮች።',
    },
    material: {
      en: 'Solid Oak & Woven Leather',
      am: 'ኦክ እንጨት እና የተጠለፈ ቆዳ',
    },
    dimensions: '46 × 48 × 92 cm (Each)',
    priceETB: 48500,
    compareAtPriceETB: 54000,
    onSale: true,
    popularityScore: 84,
    createdAtOrder: 2,
    visualKey: 'photo-kitchen-counter-stools',
    photoUrl: '/images/kitchen-counter-stools.jpg',
    colors: [
      { id: 'oak', name: { en: 'Oak & Tan Leather', am: 'ኦክ እና ቡናማ' }, hex: '#B88E5B' },
      { id: 'walnut', name: { en: 'Walnut & Tan', am: 'ዋልነት እና ቡናማ' }, hex: '#6B442A' },
    ],
    inStock: true,
  },
  {
    id: 'cff-22',
    slug: 'addis-navy-oak-display-cabinetry',
    category: 'storage-accessories',
    name: {
      en: 'Addis Navy & Oak Wall Display Cabinetry',
      am: 'አዲስ ሰማያዊና ኦክ የማሳያ ካቢኔት',
    },
    description: {
      en: 'Full-wall storage system uniting upper oak cabinets, open backlit display ledges, and matte navy drawers.',
      am: 'ክፍት የማሳያ መደርደሪያዎችንና ዝግ የኦክ እና የሰማያዊ ካቢኔቶችን የያዘ የማስቀመጫ ስብስብ።',
    },
    material: {
      en: 'Matte Navy Lacquer & Oak',
      am: 'ማት ሰማያዊ ቀለም እና ኦክ እንጨት',
    },
    dimensions: '300 × 45 × 240 cm (Custom)',
    priceETB: 118000,
    popularityScore: 81,
    createdAtOrder: 1,
    visualKey: 'photo-kitchen-display-cabinetry',
    photoUrl: '/images/kitchen-display-cabinetry.jpg',
    colors: [
      { id: 'navy', name: { en: 'Deep Navy & Oak', am: 'ሰማያዊ እና ኦክ' }, hex: '#0B2D52' },
      { id: 'oak', name: { en: 'Natural Oak', am: 'ኦክ' }, hex: '#B88E5B' },
    ],
    inStock: true,
  },
];

export const BEFORE_AFTER_PAIRS = [
  {
    id: 'pair-courtyard-living',
    beforeUrl: '/images/before-empty-living.jpg',
    afterUrl: '/images/hero-living-room.jpg',
  },
  {
    id: 'pair-curved-lounge',
    beforeUrl: '/images/before-empty-living.jpg',
    afterUrl: '/images/curved-sofa.jpg',
  },
  {
    id: 'pair-media-wall',
    beforeUrl: '/images/before-empty-living.jpg',
    afterUrl: '/images/walnut-tv-console.jpg',
  },
  {
    id: 'pair-dining-suite',
    beforeUrl: '/images/before-empty-living.jpg',
    afterUrl: '/images/walnut-dining-table.jpg',
  },
];

export const PROJECT_CONCEPTS: ProjectConcept[] = [
  {
    id: 'proj-living',
    category: 'living',
    title: {
      en: 'Bethel Courtyard Living Concept',
      am: 'የቤቴል ዘመናዊ ሳሎን ዲዛይን',
    },
    conceptNote: {
      en: 'Deep navy architectural wall paneling balanced by ivory bouclé seating and a walnut drum table.',
      am: 'ጥልቅ ሰማያዊ ግድግዳ ከክሬም ቡክሌ ሶፋና ከዋልነት የቡና ጠረጴዛ ጋር የተዋሃደበት።',
    },
    locationNote: {
      en: 'Visual Concept · Living Room',
      am: 'የዲዛይን ፅንሰ-ሀሳብ · ሳሎን',
    },
    dimensionsNote: '6.2m × 4.8m',
    photoUrl: '/images/hero-living-room.jpg',
  },
  {
    id: 'proj-bedroom',
    category: 'bedroom',
    title: {
      en: 'Weyra Calm Master Suite',
      am: 'የወይራ ዋና መኝታ ክፍል',
    },
    conceptNote: {
      en: 'Fluted walnut headboard paired with warm oatmeal linen and matching bedside storage.',
      am: 'የዋልነት ራስጌ ከሊነን ጨርቆችና የጎን ጠረጴዛዎች ጋር ሰላማዊ መኝታ ቤትን ይፈጥራል።',
    },
    locationNote: {
      en: 'Visual Concept · Master Bedroom',
      am: 'የዲዛይን ፅንሰ-ሀሳብ · መኝታ ቤት',
    },
    dimensionsNote: '4.5m × 4.2m',
    photoUrl: '/images/luxury-king-bed.jpg',
  },
  {
    id: 'proj-kitchen',
    category: 'kitchen',
    title: {
      en: 'Navy & Oak Culinary Island',
      am: 'ሰማያዊና ኦክ ዘመናዊ ኩሽና',
    },
    conceptNote: {
      en: 'Matte navy base cabinetry, warm oak uppers, and a monolithic stone island with woven stools.',
      am: 'ማት ሰማያዊ ካቢኔቶች ከኦክ እንጨትና ከሰፊ የመስሪያ ደሴት ጋር የተቀናጁበት።',
    },
    locationNote: {
      en: 'Visual Concept · Open Kitchen',
      am: 'የዲዛይን ፅንሰ-ሀሳብ · ኩሽና',
    },
    dimensionsNote: '5.0m × 3.8m',
    photoUrl: '/images/kitchen-cabinetry.jpg',
  },
  {
    id: 'proj-office',
    category: 'office',
    title: {
      en: 'Executive Timber & Steel Office',
      am: 'የሥራ አስኪያጅ ቢሮ ዲዛይን',
    },
    conceptNote: {
      en: 'Full-wall walnut library shelving paired with a brushed steel executive workstation.',
      am: 'ሙሉ ግድግዳ የሚሸፍን የዋልነት መደርደሪያ እና የብረት ክፈፍ ያለው የቢሮ ጠረጴዛ።',
    },
    locationNote: {
      en: 'Visual Concept · Executive Study',
      am: 'የዲዛይን ፅንሰ-ሀሳብ · ቢሮ',
    },
    dimensionsNote: '4.8m × 4.0m',
    photoUrl: '/images/executive-office-desk.jpg',
  },
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'art-1',
    slug: 'proportion-and-daylight-in-addis-living-rooms',
    title: {
      en: 'Balancing Proportion & Daylight in Living Rooms',
      am: 'በዘመናዊ ሳሎኖች የክፍል መጠንንና ብርሃንን ማመጣጠን',
    },
    excerpt: {
      en: 'Why low-profile curved seating and warm timber surfaces open up modern floor plans.',
      am: 'ክብ ቅርጽ ያላቸው ሶፋዎችና ሞቅ ያለ እንጨት ክፍልን እንዴት ሰፊ እንደሚያደርጉት።',
    },
    category: { en: 'Space Planning', am: 'የክፍል አደረጃጀት' },
    readTime: { en: '3 min read', am: 'የ3 ደቂቃ ንባብ' },
    photoUrl: '/images/curved-sofa.jpg',
    body: {
      en: [
        'A living room feels welcoming before you sit down when sightlines stay open. Low-profile sofas with curved corners let natural daylight flow across the floor.',
        'Anchor the room with one focal sofa, a single sculptural coffee table, and at least 80 cm of clear walking space between pieces.',
        'Deep navy walls paired with warm cream upholstery create calm architectural contrast from morning sun to evening light.',
      ],
      am: [
        'አንድ ሳሎን ሰፊና ምቹ ሆኖ እንዲሰማ የሚያደርገው የእይታ መስመሩ ክፍት ሲሆን ነው። ክብ ቅርጽ ያላቸው ሶፋዎች ብርሃን በነጻነት እንዲዘዋወር ይረዳሉ።',
        'ክፍሉን በአንድ ዋና ሶፋና በተመጣጣኝ የቡና ጠረጴዛ ማደራጀት በቂ የመተላለፊያ ቦታ ይተዋል።',
        'ጥልቅ ሰማያዊ ቀለሞችን ከክሬም ጨርቅ ጋር ማጣመር በቀንም ሆነ በምሽት የሚያምር ሚዛን ይፈጥራል።',
      ],
    },
  },
  {
    id: 'art-2',
    slug: 'caring-for-solid-walnut-and-oak-furniture',
    title: {
      en: 'Caring for Solid Walnut & Oak Furniture',
      am: 'የዋልነት እና የኦክ ዕቃዎችን መንከባከብ',
    },
    excerpt: {
      en: 'Simple daily habits that preserve timber grain, matte oil finishes, and joinery for decades.',
      am: 'የእንጨት ውበትንና ጥንካሬን ለረጅም ዓመታት ለመጠበቅ የሚረዱ ቀላል ልምዶች።',
    },
    category: { en: 'Material Craft', am: 'የቁሳቁስ እንክብካቤ' },
    readTime: { en: '3 min read', am: 'የ3 ደቂቃ ንባብ' },
    photoUrl: '/images/walnut-dining-table.jpg',
    body: {
      en: [
        'Solid hardwood responds naturally to sunlight and humidity. Keep dining tables out of harsh midday glare for even color.',
        'Wipe surfaces gently with a slightly damp microfiber cloth followed by a dry wipe to protect matte oil finishes.',
        'Always place coasters under hot coffee pots and serving trays to keep natural wood grain spotless.',
      ],
      am: [
        'ጠንካራ እንጨት ለፀሐይ ብርሃን በተፈጥሮ ምላሽ ይሰጣል። ጠረጴዛዎችን ከቀጥታ ኃይለኛ ፀሐይ መከላከል የተፈጥሮ ቀለማቸውን ይጠብቃል።',
        'ለጽዳት በትንሹ የረጠበ ለስላሳ ጨርቅ ካጸዱ በኋላ በደረቅ ጨርቅ ማብሰል ይመከራል።',
        'ከትኩስ ዕቃዎች በታች መከላከያ መጠቀም በእንጨቱ ላይ ምልክት እንዳይቀር ይረዳል።',
      ],
    },
  },
  {
    id: 'art-3',
    slug: 'designing-calm-bedrooms-and-home-offices',
    title: {
      en: 'Designing Calm, Clutter-Free Bedrooms',
      am: 'ሰላማዊና የተደራጀ የመኝታ ክፍል መፍጠር',
    },
    excerpt: {
      en: 'Combining fluted timber beds with full-height oak wardrobes for restful daily routines.',
      am: 'የልብስ ቁም ሳጥኖችንና የእንጨት አልጋዎችን በማቀናጀት የተረጋጋ መኝታ ክፍል መፍጠር።',
    },
    category: { en: 'Bedroom & Storage', am: 'መኝታ እና ማስቀመጫ' },
    readTime: { en: '4 min read', am: 'የ4 ደቂቃ ንባብ' },
    photoUrl: '/images/oak-wardrobe.jpg',
    body: {
      en: [
        'Bedrooms feel calmest when storage integrates cleanly into the wall. Full-height oak wardrobes hide everyday clutter effortlessly.',
        'Pairing natural walnut or oak headboards with oatmeal linens brings warmth without crowding compact rooms.',
        'Leave generous walkway clearance around the bed frame and keep bedside lighting warm and soft.',
      ],
      am: [
        'በመኝታ ክፍል ውስጥ ቁሳቁሶች በተደራጀ ቁም ሳጥን ውስጥ ሲቀመጡ ክፍሉ ሰፊና የተረጋጋ ይሆናል።',
        'የእንጨት ራስጌዎችን ከተፈጥሮ ሊነን አንሶላዎች ጋር ማጣመር ለክፍሉ ሞቅ ያለ ስሜት ይሰጣል።',
        'በአልጋው ዙሪያ በቂ መንቀሳቀሻ ቦታ መተው ለዕለት ተዕለት ኑሮ ምቾትን ይጨምራል።',
      ],
    },
  },
];

export const SAMPLE_REVIEWS: SampleReview[] = [
  {
    id: 'rev-1',
    author: 'Selamawit T. (Sample)',
    context: { en: 'Living Room Concept', am: 'የሳሎን ፅንሰ-ሀሳብ' },
    quote: {
      en: 'The cream bouclé sectional and walnut drum coffee table brought immediate warmth and clear flow to our living area.',
      am: 'ክሬም ሶፋው እና የዋልነት የቡና ጠረጴዛው ለሳሎናችን ሞቅ ያለ ስሜት እና ሰፊ ምቾት ፈጥሯል።',
    },
    piece: { en: 'Bethel Bouclé Sectional Sofa', am: 'ቤቴል ቡክሌ ኤል-ቅርጽ ሶፋ' },
  },
  {
    id: 'rev-2',
    author: 'Dawit M. (Sample)',
    context: { en: 'Dining Room Concept', am: 'የመመገቢያ ክፍል' },
    quote: {
      en: 'Clean solid-walnut joinery and sculpted chairs make weekend family dinners effortless.',
      am: 'ጠንካራው የእንጨት ሥራ እና ምቹ ወንበሮች ለቤተሰብ የእራት ሰዓት ልዩ ምቾት ይሰጣሉ።',
    },
    piece: { en: 'Addis Solid Walnut Dining Table', am: 'አዲስ የዋልነት መመገቢያ ጠረጴዛ' },
  },
  {
    id: 'rev-3',
    author: 'Hanna B. (Sample)',
    context: { en: 'Home Study Concept', am: 'የቢሮ ክፍል' },
    quote: {
      en: 'Pairing the walnut steel desk with full-height library shelving turned a narrow room into an organized workspace.',
      am: 'የቢሮ ጠረጴዛውን ከመጽሐፍ መደርደሪያው ጋር ማጣመር ክፍሉን የተደራጀ የሥራ ቦታ አድርጎታል።',
    },
    piece: { en: 'Bole Executive Walnut & Steel Desk', am: 'ቦሌ የቢሮ ጠረጴዛ' },
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: {
      en: 'Can furniture pieces be customized to my room size?',
      am: 'የቤት ዕቃዎችን በክፍሌ መጠን ልክ ማዘዝ እችላለሁ?',
    },
    answer: {
      en: 'Yes. Through our Custom Design studio in Bethel, Addis Ababa, dimensions, timber finishes, and upholstery fabrics can be tailored to your room.',
      am: 'አዎ። በቤቴል፣ አዲስ አበባ በሚገኘው ስቱዲዮአችን መጠን፣ የእንጨት አይነት እና የጨርቅ ቀለም በፍላጎትዎ ልክ ማዘጋጀት ይቻላል።',
    },
  },
  {
    id: 'faq-2',
    question: {
      en: 'Are prices and checkout figures on this site live?',
      am: 'በድረ-ገጹ ላይ የሚታዩት ዋጋዎች እና የክፍያ ሂደቶች እውነተኛ ናቸው?',
    },
    answer: {
      en: 'All ETB prices, delivery calculations, and checkout steps are illustrative demonstration data prepared to preview the digital showroom.',
      am: 'በዚህ ድረ-ገጽ ላይ የቀረቡት የብር ዋጋዎች እና የክፍያ ሂደቶች የማሳያ ናሙናዎች እንጂ የመጨረሻ የሽያጭ ዋጋ አይደሉም።',
    },
  },
  {
    id: 'faq-3',
    question: {
      en: 'Where is Creative Future Furniture located and when was it founded?',
      am: 'CREATIVE FUTURE FURNITURE የት ይገኛል? መቼ ተመሰረተ?',
    },
    answer: {
      en: 'Creative Future Furniture is based in Bethel, Addis Ababa, Ethiopia, and was established in 2010 E.C. (Ethiopian Calendar).',
      am: 'CREATIVE FUTURE FURNITURE በ2010 ዓ.ም (በኢትዮጵያ አቆጣጠር) በአዲስ አበባ፣ ቤቴል የተመሰረተ ብራንድ ነው።',
    },
  },
  {
    id: 'faq-4',
    question: {
      en: 'Do you design furniture for both homes and offices?',
      am: 'ለመኖሪያ ቤቶችም ሆነ ለቢሮዎች የቤት ዕቃ ዲዛይን ታዘጋጃላችሁ?',
    },
    answer: {
      en: 'Yes. Our collections cover living rooms, bedrooms, dining spaces, kitchens, kids rooms, and modern executive offices.',
      am: 'አዎ። ለሳሎን፣ ለመኝታ፣ ለመመገቢያ፣ ለኩሽና፣ ለልጆች ክፍል እና ለዘመናዊ ቢሮዎች የሚስማሙ ዲዛይኖችን እናቀርባለን።',
    },
  },
];
