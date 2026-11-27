export interface ProductFeature {
  id: string;
  index: string;
  name: string;
  description: string;
  icon: 'battery' | 'heart' | 'shield';
  theme: 'sapphire' | 'bronze' | 'emerald';
  image: string;
  imageAlt: string;
}

export interface ProductDetailItem {
  id: string;
  label: string;
  title: string;
  summary: string;
  icon: 'watch' | 'layers' | 'monitor' | 'cpu' | 'battery' | 'package';
}

export const PRODUCT = {
  brand: 'Vespera',
  name: 'Vespera S4',
  subtitle: '42mm Brushed Titanium · Sapphire Crystal · Mist Strap',
  price: 349,
  currency: '$',
  description: [
    'Sculpted from aerospace grade-5 brushed titanium, the Vespera S4 pairs a softly chamfered 42mm case and flush sapphire glass with a contoured mist fluoroelastomer strap balanced for effortless, all-day wear.',
    'Its edge-to-edge LTPO AMOLED dial surfaces crisp timekeeping, daily movement, and quiet haptic alerts at a glance, while a precision-knurled side crown offers tactile control without screen clutter.',
  ],
  image: '/images/vespera-s4.jpg',
  imageAlt:
    'Vespera S4 brushed titanium smartwatch featuring a high-contrast digital dial and mist white strap',
  features: [
    {
      id: 'battery',
      index: '01',
      name: '14-Day Battery Endurance',
      description:
        'An ultra-low-power dual-core architecture delivers up to two full weeks of continuous monitoring on a single 45-minute magnetic charge.',
      icon: 'battery',
      theme: 'sapphire',
      image: '/images/feature-battery.jpg',
      imageAlt:
        'Vespera S4 smartwatch resting beside its braided mist-white magnetic fast charger',
    },
    {
      id: 'biometrics',
      index: '02',
      name: 'Precision Biometric Telemetry',
      description:
        'Multi-wavelength optical sensors sample resting heart rate, blood oxygen, and overnight recovery metrics quietly in the background.',
      icon: 'heart',
      theme: 'bronze',
      image: '/images/feature-biometrics.jpg',
      imageAlt:
        'Macro view of the Vespera S4 sapphire optical sensor array on the brushed titanium caseback',
    },
    {
      id: 'durability',
      index: '03',
      name: 'Sapphire & 100m Water Resistance',
      description:
        'Sealed against dust and engineered to 10 ATM depth ratings with a scratch-resistant sapphire lens built for daily transit and open-water swims.',
      icon: 'shield',
      theme: 'emerald',
      image: '/images/feature-water.jpg',
      imageAlt:
        'Water droplets beaded cleanly across the Vespera S4 sapphire crystal display and titanium bezel',
    },
  ] as ProductFeature[],
  details: [
    {
      id: 'overview',
      label: '01 · Overview',
      title: 'Product Overview',
      summary:
        'Vespera S4 is a 42mm everyday smartwatch crafted for calm, uninterrupted timekeeping and continuous health awareness without distracting phone notifications.',
      icon: 'watch',
    },
    {
      id: 'design',
      label: '02 · Craft',
      title: 'Design and Build Quality',
      summary:
        'Machined from aerospace grade-5 brushed titanium with softly chamfered edges, a tactile knurled rotary crown, and a contoured mist-white fluoroelastomer strap.',
      icon: 'layers',
    },
    {
      id: 'display',
      label: '03 · Optics',
      title: 'Display Information',
      summary:
        'Edge-to-edge LTPO AMOLED digital dial seated beneath a flush, scratch-resistant sapphire crystal lens engineered for high-contrast readability indoors and in sunlight.',
      icon: 'monitor',
    },
    {
      id: 'performance',
      label: '04 · Telemetry',
      title: 'Performance and Functionality',
      summary:
        'Ultra-low-power dual-core coprocessor architecture driving responsive crown navigation, quiet wrist haptics, and continuous optical heart-rate and blood-oxygen sampling.',
      icon: 'cpu',
    },
    {
      id: 'battery',
      label: '05 · Power',
      title: 'Battery Information',
      summary:
        'Up to 14 days of typical autonomy on a single cycle, supported by the included braided magnetic fast-charging puck for a full recharge in approximately 45 minutes.',
      icon: 'battery',
    },
    {
      id: 'included',
      label: '06 · Protection & Box',
      title: 'Water Rating & Included Items',
      summary:
        'Rated to 100 meters (10 ATM) water resistance for rain and open-water swimming. Ships with Vespera S4, Mist strap, magnetic charger, and a 2-year hardware warranty.',
      icon: 'package',
    },
  ] as ProductDetailItem[],
} as const;
