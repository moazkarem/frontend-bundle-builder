import { Product } from '../types';

export interface ItemPrice {
  normal: number;
  active: number;
}

export function getProductsByStep(stepId: number): Product[] {
  return products.filter((p) => p.stepId === stepId);
}

export function getItemPrice(productId: string, quantity: number): ItemPrice {
  if (productId === 'cam-pan-v3' && quantity === 2) {
    return { normal: 57.98, active: 47.98 };
  }

  const p = products.find((prod) => prod.id === productId);
  if (!p) return { normal: 0, active: 0 };

  return {
    normal: p.priceNormal * quantity,
    active: p.priceActive * quantity,
  };
}

export const products: Product[] = [
  // STEP 1: CAMERAS
  {
    id: 'cam-v4',
    stepId: 1,
    title: 'Wyze Cam v4',
    description: 'The clearest Wyze Cam ever made.',
    learnMoreUrl: 'https://wyze.com/products/wyze-cam-v4',
    badge: 'Save 22%',
    priceNormal: 35.98,
    priceActive: 27.98,
    imageType: 'v4',
    variants: [
      { id: 'white', name: 'White', colorCode: '#FFFFFF' },
      { id: 'grey', name: 'Grey', colorCode: '#808080' },
      { id: 'black', name: 'Black', colorCode: '#111827' },
    ],
  },
  {
    id: 'cam-pan-v3',
    stepId: 1,
    title: 'Wyze Cam Pan v3',
    description: '360° pan and 180° tilt security camera.',
    learnMoreUrl: 'https://wyze.com/products/wyze-cam-pan-v3',
    badge: 'Save 12%',
    priceNormal: 39.98,
    priceActive: 34.98,
    imageType: 'pan',
    variants: [
      { id: 'white', name: 'White', colorCode: '#FFFFFF' },
      { id: 'black', name: 'Black', colorCode: '#111827' },
    ],
  },
  {
    id: 'cam-floodlight-v2',
    stepId: 1,
    title: 'Wyze Cam Floodlight v2',
    description: '2K floodlight camera with a 160° wide-angle view for your garage.',
    learnMoreUrl: 'https://wyze.com/products/wyze-cam-floodlight-v2',
    badge: 'Save 22%',
    priceNormal: 89.98,
    priceActive: 69.98,
    imageType: 'floodlight',
    variants: [
      { id: 'white', name: 'White', colorCode: '#FFFFFF' },
      { id: 'black', name: 'Black', colorCode: '#111827' },
    ],
  },
  {
    id: 'cam-doorbell',
    stepId: 1,
    title: 'Wyze Duo Cam Doorbell',
    description: 'Two cameras. Two views. Double the porch protection.',
    learnMoreUrl: 'https://wyze.com/products/wyze-duo-cam-doorbell',
    priceNormal: 69.98,
    priceActive: 69.98,
    imageType: 'doorbell',
    variants: [], // No variants
  },
  {
    id: 'cam-battery-pro',
    stepId: 1,
    title: 'Wyze Battery Cam Pro',
    description: 'Protect anywhere. See everything in 2.5K HDR. No power outlet or electrician needed.',
    learnMoreUrl: 'https://wyze.com/products/wyze-battery-cam-pro',
    priceNormal: 89.98,
    priceActive: 89.98,
    imageType: 'battery',
    variants: [
      { id: 'white', name: 'White', colorCode: '#FFFFFF' },
      { id: 'black', name: 'Black', colorCode: '#111827' },
    ],
  },

  // STEP 2: PLANS
  {
    id: 'plan-cam-unlimited',
    stepId: 2,
    title: 'Cam Unlimited',
    description: 'Covers ALL your cameras. Smart notifications, facial recognition, and continuous backup cloud storage.',
    learnMoreUrl: 'https://wyze.com/products/wyze-cam-plus',
    badge: 'Save 23%',
    priceNormal: 12.99,
    priceActive: 9.99,
    imageType: 'plan',
  },
  {
    id: 'plan-cam-plus',
    stepId: 2,
    title: 'Cam Plus',
    description: 'Essential security features with smart detection alerts for a single camera license.',
    learnMoreUrl: 'https://wyze.com/products/wyze-cam-plus',
    priceNormal: 3.99,
    priceActive: 3.99,
    imageType: 'plan',
  },
  {
    id: 'plan-none',
    stepId: 2,
    title: 'No subscription',
    description: 'Live stream feeds only, with motion event screenshots and local card backup options.',
    priceNormal: 0,
    priceActive: 0,
    imageType: 'plan',
  },

  // STEP 3: SENSORS
  {
    id: 'sensor-motion',
    stepId: 3,
    title: 'Wyze Sense Motion Sensor',
    description: 'Small, wall-mountable motion detection. Alerts you instantly when motion is detected in a room.',
    learnMoreUrl: 'https://wyze.com/products/wyze-sense',
    priceNormal: 29.99,
    priceActive: 29.99,
    imageType: 'sensor',
  },
  {
    id: 'sensor-hub',
    stepId: 3,
    title: 'Wyze Sense Hub (Required)',
    description: 'The brain of your security system. Essential bridge to connect all motion and entry sensors.',
    badge: 'free',
    priceNormal: 29.92,
    priceActive: 0, // FREE!
    imageType: 'hub',
  },
  {
    id: 'sensor-entry',
    stepId: 3,
    title: 'Wyze Sense Entry Sensor',
    description: 'Detects open/close events on doors or windows, keeping standard access ways secure.',
    priceNormal: 19.99,
    priceActive: 19.99,
    imageType: 'sensor',
  },

  // STEP 4: ACCESSORIES
  {
    id: 'sd-card-256',
    stepId: 4,
    title: 'Wyze MicroSD Card (256GB)',
    description: 'Class 10 high-speed local storage card for continuous 24/7 video backup without subscription.',
    priceNormal: 20.98,
    priceActive: 20.98,
    imageType: 'sdcard',
  },
  {
    id: 'sd-card-128',
    stepId: 4,
    title: 'Wyze MicroSD Card (128GB)',
    description: 'Standard local storage backup card for up to 14 days of high definition video history.',
    priceNormal: 14.99,
    priceActive: 14.99,
    imageType: 'sdcard',
  },
  {
    id: 'sd-card-64',
    stepId: 4,
    title: 'Wyze MicroSD Card (64GB)',
    description: 'Affordable backup card to record security alert event-clips locally.',
    priceNormal: 9.99,
    priceActive: 9.99,
    imageType: 'sdcard',
  }
];
