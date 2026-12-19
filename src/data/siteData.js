import logo from '../assets/logo.jpg';
import heroDog from '../assets/hero-dog.jpg';
import groomSession from '../assets/groom-session.jpg';
import puppyFirstBath from '../assets/puppy-first-bath.jpg';
import seniorComfort from '../assets/senior-comfort.jpg';
import pomeranian from '../assets/pomeranian.jpg';
import yorkie from '../assets/yorkie.jpg';
import frenchie from '../assets/frenchie.jpg';
import goldendoodle from '../assets/goldendoodle-before.jpg';

export const BUSINESS = {
  name: 'Elite Doggy Spaw Homebase',
  shortName: 'Elite Doggy Spaw',
  tagline: 'Calm, Cage-Free 1-on-1 Pet Grooming',
  phoneDisplay: '(757) 812-1113',
  phoneHref: 'tel:+17578121113',
  smsHref: 'sms:+17578121113',
  locationShort: 'Smithfield, NC',
  locationFull: 'Smithfield, North Carolina · Exact homebase address shared upon confirmation',
  facebookUrl: 'https://www.facebook.com/',
  hours: [
    { day: 'Tuesday – Friday', time: '8:30 AM – 5:30 PM' },
    { day: 'Saturday', time: '9:00 AM – 4:00 PM' },
    { day: 'Sunday & Monday', time: 'Closed (Rest Days)' },
  ],
};

export const IMAGES = {
  logo,
  heroDog,
  groomSession,
  puppyFirstBath,
  seniorComfort,
  pomeranian,
  yorkie,
  frenchie,
  goldendoodle,
};

export const DOG_SIZES = [
  {
    id: 'small',
    label: 'Small',
    shortLabel: 'S',
    weightRange: 'Up to 15 lbs',
    exampleBreeds: 'Yorkie, Maltese, Toy Poodle, Chihuahua, Shih Tzu',
  },
  {
    id: 'medium',
    label: 'Medium',
    shortLabel: 'M',
    weightRange: '16 – 40 lbs',
    exampleBreeds: 'Cavapoo, Bichon, Frenchie, Cocker Spaniel, Mini Doodle',
  },
  {
    id: 'large',
    label: 'Large',
    shortLabel: 'L',
    weightRange: '41 – 75 lbs',
    exampleBreeds: 'Goldendoodle, Golden Retriever, Lab, Standard Poodle',
  },
  {
    id: 'xl',
    label: 'XL',
    shortLabel: 'XL',
    weightRange: '76+ lbs',
    exampleBreeds: 'Bernedoodle, Great Pyrenees, Newfie, German Shepherd',
  },
];

export const PACKAGES = [
  {
    id: 'spa-bath',
    name: 'Signature Spa Bath',
    tagline: 'Fresh, velvety coat & soothing skin reset',
    duration: '60 – 90 min',
    badge: 'Most Relaxing',
    description:
      'Ideal between full haircuts or for short-coated companions. Includes gentle botanical double-wash, warm hand-fluff drying, thorough brush-out, and tidy paw care.',
    image: frenchie,
    prices: { small: 48, medium: 62, large: 78, xl: 98 },
    includes: [
      'Botanical shampoo & hydrating mask',
      'Warm quiet hand-drying (no cage dryers)',
      'Full brush-out & coat conditioning',
      'Gentle nail trim & paw pad tidy',
      'Ear cleaning & freshening',
      'Complimentary linen neckerchief',
    ],
  },
  {
    id: 'full-groom',
    name: 'Full Groom & Style',
    tagline: 'Custom breed-specific haircut from nose to tail',
    duration: '2 – 2.5 hrs',
    badge: 'Client Favorite',
    description:
      'Our signature head-to-paw makeover tailored to your lifestyle and your dog’s coat texture — unhurried, 1-on-1, and completely cage-free from drop-off to pickup.',
    image: groomSession,
    prices: { small: 72, medium: 90, large: 118, xl: 148 },
    includes: [
      'Everything in Signature Spa Bath',
      'Custom scissor & clipper haircut',
      'Sanitary trim & neat eye/face shaping',
      'Rounded teddy paws & pad cleanup',
      'Warm blueberry facial wash',
      'Digital pickup photo update',
    ],
  },
  {
    id: 'puppy-first',
    name: "Puppy's First Spaw",
    tagline: 'Positive, confidence-building introduction (under 6 mo)',
    duration: '45 – 60 min',
    badge: 'Up to 6 Months',
    description:
      'A joyful, zero-pressure first spa experience designed to help young pups love bath time, gentle dryer sounds, brushing, and paw handling for life.',
    image: puppyFirstBath,
    prices: { small: 42, medium: 52, large: 62, xl: 72 },
    includes: [
      'Tearless oatmeal puppy bubble bath',
      'Low-decibel warm fluff dry intro',
      'Gentle face, feet & fanny mini-tidy',
      'Nail tip smoothing & paw comfort',
      'Calm ear check & treat breaks',
      'At-home brushing guidance card',
    ],
  },
  {
    id: 'senior-comfort',
    name: 'Senior Comfort Groom',
    tagline: 'Extra patience, cushioned support & low-stress pacing',
    duration: '90 – 120 min',
    badge: 'Gentle Pace',
    description:
      'Thoughtfully crafted for older dogs or pups with arthritis, anxiety, or limited mobility. Features orthopedic mat breaks, priority scheduling, and comfort-first trims.',
    image: seniorComfort,
    prices: { small: 65, medium: 82, large: 105, xl: 128 },
    includes: [
      'Orthopedic fleece mat rest breaks',
      'Warm joint-soothing massage bath',
      'Practical, low-maintenance comfort trim',
      'Gentle nail grind (low vibration)',
      'Extra-quiet hand-drying pace',
      'Direct check-in updates for parents',
    ],
  },
];

export const ADDONS = [
  {
    id: 'deshed',
    name: 'De-Shedding Treatment',
    price: 20,
    duration: '+20 min',
    description:
      'Loosens and removes excess undercoat with an omega-rich mask and high-velocity blowout.',
  },
  {
    id: 'blueberry-facial',
    name: 'Blueberry Facial Cleanse',
    price: 12,
    duration: '+10 min',
    description:
      'Tearless antioxidant facial that gently lifts tear staining and brightens white or cream muzzles.',
  },
  {
    id: 'paw-balm',
    name: 'Shea Paw & Nose Balm',
    price: 10,
    duration: '+5 min',
    description:
      'Deeply moisturizes dry noses and rough paw pads with organic beeswax and chamomile butter.',
  },
  {
    id: 'nail-grind',
    name: 'Quiet Nail Buff & Grind',
    price: 12,
    duration: '+10 min',
    description:
      'Smooths sharp edges round and close to prevent scratching hardwood floors or skin.',
  },
  {
    id: 'teeth-brush',
    name: 'Fresh Mint Teeth Brush',
    price: 14,
    duration: '+10 min',
    description:
      'Enzymatic canine gel brushing for fresher breath and gentle gum care.',
  },
  {
    id: 'medicated-bath',
    name: 'Oatmeal Soothing Bath',
    price: 16,
    duration: '+15 min',
    description:
      'Veterinary-gentle colloidal oatmeal and aloe soak for itchy, sensitive, or seasonal skin.',
  },
];

export const TIME_SLOTS = [
  '9:00 AM',
  '11:00 AM',
  '1:30 PM',
  '3:30 PM',
];

export const GALLERY_CATEGORIES = [
  'All',
  'Full Cuts',
  'Spa Baths',
  'Puppies',
  'Seniors',
];

export const GALLERY_ITEMS = [
  {
    id: 'teddy-cavapoo',
    pupName: 'Maple',
    breed: 'Cavapoo',
    size: 'Medium',
    category: 'Spa Baths',
    packageId: 'spa-bath',
    packageName: 'Signature Spa Bath',
    duration: '75 min',
    image: heroDog,
    summary: 'Warm waffle-towel fluff dry and hydrating oatmeal coat mask.',
    notes:
      'Maple came in feeling a little nervous around busy salons. With quiet 1-on-1 attention, she snoozed comfortably on the sunlit cushion while drying.',
  },
  {
    id: 'bichon-brushout',
    pupName: 'Cloud',
    breed: 'Bichon Frise',
    size: 'Small',
    category: 'Full Cuts',
    packageId: 'full-groom',
    packageName: 'Full Groom & Style',
    duration: '2 hrs',
    image: groomSession,
    summary: 'Hand-scissored cloud finish with rounded paws and calm table pacing.',
    notes:
      'Zero cage time from start to finish. Hand-fluffed slowly and finished with a light conditioning mist to keep curls bouncy for weeks.',
  },
  {
    id: 'pom-teddy',
    pupName: 'Mochi',
    breed: 'Cream Pomeranian',
    size: 'Small',
    category: 'Full Cuts',
    packageId: 'full-groom',
    packageName: 'Full Groom & Style',
    duration: '90 min',
    image: pomeranian,
    summary: 'Plush double-coat de-shed with a symmetrical round silhouette trim.',
    notes:
      'Paired with the de-shedding treatment to preserve healthy undercoat insulation while giving Mochi an airy, photo-ready teddy shape.',
  },
  {
    id: 'yorkie-puppy-cut',
    pupName: 'Pippa',
    breed: 'Yorkshire Terrier',
    size: 'Small',
    category: 'Full Cuts',
    packageId: 'full-groom',
    packageName: 'Full Groom & Style',
    duration: '95 min',
    image: yorkie,
    summary: 'Silky puppy trim, neat eye clearing, and woven terracotta bow.',
    notes:
      'Pippa loves her monthly spa visit. Kept soft around the muzzle for easy upkeep between trims and finished with organic shea paw balm.',
  },
  {
    id: 'frenchie-spa',
    pupName: 'Louie',
    breed: 'French Bulldog',
    size: 'Medium',
    category: 'Spa Baths',
    packageId: 'spa-bath',
    packageName: 'Signature Spa Bath',
    duration: '55 min',
    image: frenchie,
    summary: 'Deep fold-safe botanical cleanse, quiet towel dry, and nose balm.',
    notes:
      'Sensitive skin treated with colloidal oatmeal wash and wiped gently dry around facial folds — coat came out gleaming and ultra soft.',
  },
  {
    id: 'golden-puppy-bath',
    pupName: 'Honey',
    breed: 'Golden Retriever Puppy',
    size: 'Small',
    category: 'Puppies',
    packageId: 'puppy-first',
    packageName: "Puppy's First Spaw",
    duration: '45 min',
    image: puppyFirstBath,
    summary: 'Happy first bubble bath introducing warm water, brushing & paw care.',
    notes:
      'Lots of patience and gentle reassurance so Honey left wagging her tail and excited for her next full grooming appointment.',
  },
  {
    id: 'senior-spaniel',
    pupName: 'Barnaby',
    breed: 'Senior Spaniel Mix (12 yrs)',
    size: 'Medium',
    category: 'Seniors',
    packageId: 'senior-comfort',
    packageName: 'Senior Comfort Groom',
    duration: '105 min',
    image: seniorComfort,
    summary: 'Unrushed comfort session with orthopedic fleece breaks.',
    notes:
      'Barnaby rests easily between trimming steps. Practical belly and paw clean-up keeps him tidy and comfortable without standing fatigue.',
  },
  {
    id: 'doodle-studio',
    pupName: 'Biscuit',
    breed: 'Apricot Goldendoodle',
    size: 'Large',
    category: 'Full Cuts',
    packageId: 'full-groom',
    packageName: 'Full Groom & Style',
    duration: '2.25 hrs',
    image: goldendoodle,
    summary: 'Fresh pre-pickup studio portrait showing soft, tangle-free curl balance.',
    notes:
      'Regular 6-week maintenance keeps Biscuit’s shaggy doodle coat soft down to the skin with zero painful matting.',
  },
];

export const TESTIMONIALS = [
  {
    id: 1,
    quote:
      'Our anxious Cavapoo used to shake at big-box salons. Here, she walks right in tail wagging because it’s quiet, calm, and completely 1-on-1.',
    owner: 'Hannah & Mark B.',
    pup: 'Maple · Cavapoo',
    neighborhood: 'Smithfield, NC',
  },
  {
    id: 2,
    quote:
      'Being able to pick a time on the calendar and upload the rabies certificate online before drop-off saved us so many back-and-forth text messages.',
    owner: 'Devon Carter',
    pup: 'Louie · French Bulldog',
    neighborhood: 'Selma, NC',
  },
  {
    id: 3,
    quote:
      'The patience shown to our 12-year-old spaniel brings tears to my eyes. He comes home smelling wonderful, relaxed, and looking like a puppy again.',
    owner: 'Linda Thornton',
    pup: 'Barnaby · Spaniel Mix',
    neighborhood: 'West Smithfield, NC',
  },
];

export const FAQS = [
  {
    q: 'What does "cage-free, 1-on-1 grooming" mean for my dog?',
    a: 'Your pup is the only dog on the table during their reserved time slot — no noisy kennel banks, no assembly-line handoffs, and no box dryers. When finished, they relax comfortably on a soft mat until you arrive.',
  },
  {
    q: 'Why do I need to upload a rabies vaccination record online?',
    a: 'North Carolina requires a current rabies vaccination for grooming safety. Uploading your certificate through our portal lets us confirm compliance automatically ahead of drop-off so mornings stay smooth and stress-free.',
  },
  {
    q: 'How long does an appointment take?',
    a: 'Spa Baths typically run 60–90 minutes, Puppy First Spaws are 45–60 minutes, and Full Grooms average 2 to 2.5 hours depending on breed size and coat condition. We text you when your pup is nearly ready.',
  },
  {
    q: 'What if my dog gets nervous or is a senior?',
    a: 'We specialize in sensitive, anxious, and older companions. Leave a note when booking online — we build in extra rest breaks on orthopedic mats and keep dryer volume gentle.',
  },
  {
    q: 'Can I still text or call with quick questions?',
    a: 'Absolutely! You can reach Elite Doggy Spaw Homebase directly at (757) 812-1113 for special coat questions, while using our online booking calendar and vaccine portal for faster scheduling.',
  },
];
