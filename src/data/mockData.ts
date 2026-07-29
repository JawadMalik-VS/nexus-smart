import { User, SellerStore, Product, Category, Order, Review, WalletTransaction, FraudAlert, RefundRequest } from '../types';

export const INITIAL_USER: User = {
  id: 'usr_buyer_101',
  name: 'Alexander Wright',
  email: 'alexander.wright@enterprise.com',
  role: 'buyer',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80',
  phone: '+1 (555) 234-5678',
  walletBalance: 1250.00,
  addresses: [
    {
      id: 'addr_1',
      label: 'Home',
      fullName: 'Alexander Wright',
      street: '742 Evergreen Terrace',
      city: 'San Francisco',
      state: 'CA',
      zipCode: '94107',
      country: 'United States',
      isDefault: true,
    },
    {
      id: 'addr_2',
      label: 'Office',
      fullName: 'Alexander Wright',
      street: '100 Montgomery St, Suite 1400',
      city: 'San Francisco',
      state: 'CA',
      zipCode: '94104',
      country: 'United States',
    }
  ]
};

export const CATEGORIES: Category[] = [
  {
    id: 'cat_tech',
    name: 'Electronics & Tech',
    slug: 'electronics-tech',
    icon: 'Laptop',
    image: 'https://images.unsplash.com/photo-1498049860654-af1a5c566876?auto=format&fit=crop&w=600&q=80',
    itemCount: 1420,
    subcategories: [
      { id: 'sub_laptops', name: 'Gaming & Work Laptops' },
      { id: 'sub_audio', name: 'Headphones & Audio' },
      { id: 'sub_phones', name: 'Smartphones & Wearables' },
      { id: 'sub_monitors', name: '4K Monitors & Displays' }
    ]
  },
  {
    id: 'cat_fashion',
    name: 'Fashion & Apparel',
    slug: 'fashion-apparel',
    icon: 'Shirt',
    image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=600&q=80',
    itemCount: 2890,
    subcategories: [
      { id: 'sub_jackets', name: 'Outerwear & Jackets' },
      { id: 'sub_shoes', name: 'Footwear & Sneakers' },
      { id: 'sub_accessories', name: 'Watches & Bags' }
    ]
  },
  {
    id: 'cat_home',
    name: 'Home & Smart Living',
    slug: 'home-smart-living',
    icon: 'Home',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80',
    itemCount: 1850,
    subcategories: [
      { id: 'sub_furniture', name: 'Ergonomic Office' },
      { id: 'sub_smart_home', name: 'Smart Appliances' },
      { id: 'sub_lighting', name: 'Ambient Lighting' }
    ]
  },
  {
    id: 'cat_sports',
    name: 'Sports & Outdoor',
    slug: 'sports-outdoor',
    icon: 'Activity',
    image: 'https://images.unsplash.com/photo-1517649763962-0c623266010b?auto=format&fit=crop&w=600&q=80',
    itemCount: 940,
    subcategories: [
      { id: 'sub_hiking', name: 'Hiking & Trekking' },
      { id: 'sub_fitness', name: 'Gym & Fitness Gear' }
    ]
  },
  {
    id: 'cat_beauty',
    name: 'Beauty & Wellness',
    slug: 'beauty-wellness',
    icon: 'Sparkles',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80',
    itemCount: 1120,
    subcategories: [
      { id: 'sub_skincare', name: 'Organic Skincare' },
      { id: 'sub_fragrance', name: 'Luxury Fragrances' }
    ]
  }
];

export const STORES: SellerStore[] = [
  {
    id: 'store_cybertech',
    ownerId: 'usr_seller_1',
    storeName: 'CyberTech Labs Global',
    slug: 'cybertech-labs',
    logo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=150&q=80',
    banner: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80',
    description: 'Premier supplier of high-performance computing, OLED displays, and spatial audio peripherals.',
    rating: 4.9,
    reviewCount: 3840,
    followersCount: 18900,
    isApproved: true,
    kycVerified: true,
    joinedDate: '2023-01-15',
    policies: {
      shipping: 'Express dispatch within 24 hours. Global courier tracking included.',
      refunds: '30-day money-back guarantee with zero restocking fee.'
    },
    stats: {
      totalSales: 14200,
      totalRevenue: 890000,
      activeProducts: 48,
      completionRate: 99.4
    }
  },
  {
    id: 'store_lumina_style',
    ownerId: 'usr_seller_2',
    storeName: 'Lumina Urban Apparel',
    slug: 'lumina-urban',
    logo: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
    banner: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80',
    description: 'Sustainable techwear, weatherproof coats, and minimalist everyday accessories.',
    rating: 4.8,
    reviewCount: 1920,
    followersCount: 9400,
    isApproved: true,
    kycVerified: true,
    joinedDate: '2023-06-20',
    policies: {
      shipping: 'Standard 2-4 business days express shipping.',
      refunds: 'Easy exchange & instant store credit returns within 14 days.'
    },
    stats: {
      totalSales: 8400,
      totalRevenue: 420000,
      activeProducts: 32,
      completionRate: 98.7
    }
  },
  {
    id: 'store_nordic_home',
    ownerId: 'usr_seller_3',
    storeName: 'Nordic Minimalist Living',
    slug: 'nordic-minimalist',
    logo: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=150&q=80',
    banner: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80',
    description: 'Scandinavian minimalist home office furniture, LED lighting, and acoustic panels.',
    rating: 4.7,
    reviewCount: 890,
    followersCount: 6200,
    isApproved: true,
    kycVerified: true,
    joinedDate: '2024-02-10',
    policies: {
      shipping: 'White-glove delivery available for large ergonomic setups.',
      refunds: 'Full warranty replacement for 2 years.'
    },
    stats: {
      totalSales: 3100,
      totalRevenue: 290000,
      activeProducts: 19,
      completionRate: 97.9
    }
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'prod_1',
    title: 'AeroBook Pro M3 16" OLED Workstation Laptop (32GB RAM, 1TB NVMe)',
    slug: 'aerobook-pro-m3-16-oled',
    storeId: 'store_cybertech',
    storeName: 'CyberTech Labs Global',
    storeLogo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=150&q=80',
    categoryId: 'cat_tech',
    categoryName: 'Electronics & Tech',
    price: 1799.00,
    originalPrice: 2199.00,
    discountPercentage: 18,
    rating: 4.9,
    reviewCount: 428,
    salesCount: 1840,
    stock: 45,
    sku: 'CTL-AB-M3-16',
    brand: 'CyberTech',
    images: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Engineered for power users, creative professionals, and software developers. Features a stunning 120Hz 3.2K OLED HDR display, liquid cooling chamber, and up to 22 hours of battery life.',
    highlights: [
      '16-inch 3.2K 120Hz Ultra-HD OLED HDR Screen',
      'Next-Gen 12-Core Processor with 32GB LPDDR5X RAM',
      'Ultra-fast 1TB PCIe 4.0 NVMe SSD Storage',
      'Thunderbolt 4, HDMI 2.1, SD Express card reader',
      'Magnesium Alloy Unibody Chassis weighing only 1.6kg'
    ],
    specifications: {
      'Display': '16.0" 3200x2000 OLED, 120Hz, 100% DCI-P3',
      'RAM': '32GB LPDDR5X-7500',
      'Storage': '1TB M.2 NVMe SSD',
      'Battery': '99.9Wh (up to 22 hours)',
      'Weight': '1.62 kg (3.57 lbs)',
      'OS': 'Windows 11 Pro / Linux ready'
    },
    tags: ['laptop', 'gaming', 'oled', 'developer', 'workstation', 'ai-ready'],
    variants: [
      {
        id: 'var_1_1',
        name: 'Space Gray / 32GB RAM / 1TB SSD',
        sku: 'CTL-AB-M3-16-32-1',
        price: 1799.00,
        originalPrice: 2199.00,
        stock: 30,
        attributes: { Color: 'Space Gray', RAM: '32GB', Storage: '1TB' }
      },
      {
        id: 'var_1_2',
        name: 'Midnight Black / 64GB RAM / 2TB SSD',
        sku: 'CTL-AB-M3-16-64-2',
        price: 2299.00,
        originalPrice: 2699.00,
        stock: 15,
        attributes: { Color: 'Midnight Black', RAM: '64GB', Storage: '2TB' }
      }
    ],
    status: 'published',
    isFeatured: true,
    isTrending: true,
    isAiEnhanced: true,
    createdAt: '2024-01-10T10:00:00Z'
  },
  {
    id: 'prod_2',
    title: 'PulseANC Wireless Active Noise-Cancelling Headphones with Spatial Audio',
    slug: 'pulse-anc-wireless-headphones',
    storeId: 'store_cybertech',
    storeName: 'CyberTech Labs Global',
    storeLogo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=150&q=80',
    categoryId: 'cat_tech',
    categoryName: 'Electronics & Tech',
    price: 249.00,
    originalPrice: 349.00,
    discountPercentage: 28,
    rating: 4.8,
    reviewCount: 312,
    salesCount: 2400,
    stock: 80,
    sku: 'CTL-PULSE-ANC',
    brand: 'PulseAudio',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Immerse yourself in acoustic perfection. Quad-microphone adaptive hybrid noise cancellation eliminates up to 98% of ambient noise while preserving crisp high frequencies and deep bass.',
    highlights: [
      'Custom 40mm Beryllium Driver Architecture',
      'Adaptive Hybrid ANC with Transparency Mode',
      '60-Hour Battery Life with Fast USB-C Charging',
      'Multipoint Bluetooth 5.3 connection',
      'Memory foam leatherette ear cushions'
    ],
    specifications: {
      'Battery Life': '60 hours (ANC OFF) / 45 hours (ANC ON)',
      'Driver Size': '40mm Beryllium Diaphragm',
      'Codecs Supported': 'LDAC, AAC, SBC, aptX Adaptive',
      'Weight': '250g'
    },
    tags: ['headphones', 'anc', 'wireless', 'audio', 'spatial'],
    variants: [
      {
        id: 'var_2_1',
        name: 'Matte Obsidian',
        sku: 'CTL-PULSE-OBS',
        price: 249.00,
        originalPrice: 349.00,
        stock: 50,
        attributes: { Color: 'Matte Obsidian' }
      },
      {
        id: 'var_2_2',
        name: 'Silver Birch',
        sku: 'CTL-PULSE-SIL',
        price: 249.00,
        originalPrice: 349.00,
        stock: 30,
        attributes: { Color: 'Silver Birch' }
      }
    ],
    status: 'published',
    isFeatured: true,
    isTrending: true,
    isAiEnhanced: true,
    createdAt: '2024-02-01T12:00:00Z'
  },
  {
    id: 'prod_3',
    title: 'AeroShield All-Weather Waterproof Modular Parka Jacket',
    slug: 'aeroshield-waterproof-parka',
    storeId: 'store_lumina_style',
    storeName: 'Lumina Urban Apparel',
    storeLogo: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
    categoryId: 'cat_fashion',
    categoryName: 'Fashion & Apparel',
    price: 189.00,
    originalPrice: 260.00,
    discountPercentage: 27,
    rating: 4.7,
    reviewCount: 156,
    salesCount: 820,
    stock: 35,
    sku: 'LUM-PARKA-01',
    brand: 'Lumina',
    images: [
      'https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Designed for urban commuters and outdoor travelers. Features 20,000mm waterproof Gore-membrane, detachable thermal lining, magnetic quick-access pockets, and reflective stealth taping.',
    highlights: [
      '20k Waterproof / 15k Breathability Rating',
      '3-in-1 Removable Thermal Down Inner Jacket',
      'YKK AquaGuard Sealed Zippers',
      'Concealed RFID-blocking travel pocket'
    ],
    specifications: {
      'Material': '100% Recycled Ripstop Nylon',
      'Waterproofing': '20,000mm Hydrostatic Head',
      'Fit': 'Ergonomic Athletic Fit',
      'Care': 'Machine washable gentle cycle'
    },
    tags: ['jacket', 'waterproof', 'hiking', 'commuter', 'techwear'],
    variants: [
      {
        id: 'var_3_1',
        name: 'Stealth Black / Medium',
        sku: 'LUM-PARKA-BLK-M',
        price: 189.00,
        originalPrice: 260.00,
        stock: 20,
        attributes: { Color: 'Stealth Black', Size: 'M' }
      },
      {
        id: 'var_3_2',
        name: 'Olive Drab / Large',
        sku: 'LUM-PARKA-OLV-L',
        price: 189.00,
        originalPrice: 260.00,
        stock: 15,
        attributes: { Color: 'Olive Drab', Size: 'L' }
      }
    ],
    status: 'published',
    isFeatured: false,
    isTrending: true,
    isAiEnhanced: false,
    createdAt: '2024-03-05T08:30:00Z'
  },
  {
    id: 'prod_4',
    title: 'ErgoForm Pro Executive Mesh Chair with Dynamic Lumbar & 4D Armrests',
    slug: 'ergoform-pro-executive-chair',
    storeId: 'store_nordic_home',
    storeName: 'Nordic Minimalist Living',
    storeLogo: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=150&q=80',
    categoryId: 'cat_home',
    categoryName: 'Home & Smart Living',
    price: 389.00,
    originalPrice: 499.00,
    discountPercentage: 22,
    rating: 4.9,
    reviewCount: 289,
    salesCount: 1100,
    stock: 22,
    sku: 'NOR-ERGO-CHAIR',
    brand: 'NordicErgo',
    images: [
      'https://images.unsplash.com/photo-1580481072645-022f9a6d8310?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1505797149-43b0069ec26b?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Scientifically contoured to prevent back strain during 10+ hour work sessions. Features breathable German Wintex mesh, responsive self-adjusting lumbar support, and aluminum base.',
    highlights: [
      'Adaptive Self-Tensioning Lumbar Mechanism',
      'Full Korean Wintex Cooling Mesh Backrest',
      '4D Adjustable Armrests & 135-Degree Tilt Lock',
      'Heavy-Duty BIFMA Certified Class 4 Gas Lift'
    ],
    specifications: {
      'Weight Capacity': '150 kg (330 lbs)',
      'Recline Angle': '90 to 135 degrees',
      'Base': 'Solid Die-Cast Aluminum',
      'Warranty': '10-Year Frame & Mechanism Warranty'
    },
    tags: ['furniture', 'chair', 'ergonomic', 'office', 'home-office'],
    variants: [
      {
        id: 'var_4_1',
        name: 'Graphite Mesh / Aluminum Base',
        sku: 'NOR-ERGO-GRP',
        price: 389.00,
        originalPrice: 499.00,
        stock: 12,
        attributes: { Color: 'Graphite' }
      },
      {
        id: 'var_4_2',
        name: 'Pure White / Silver Frame',
        sku: 'NOR-ERGO-WHT',
        price: 389.00,
        originalPrice: 499.00,
        stock: 10,
        attributes: { Color: 'White' }
      }
    ],
    status: 'published',
    isFeatured: true,
    isTrending: false,
    isAiEnhanced: true,
    createdAt: '2024-01-20T14:15:00Z'
  },
  {
    id: 'prod_5',
    title: 'TrailMaster Waterproof Gore Hiking Boots - Unisex All-Terrain',
    slug: 'trailmaster-waterproof-hiking-boots',
    storeId: 'store_lumina_style',
    storeName: 'Lumina Urban Apparel',
    storeLogo: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
    categoryId: 'cat_sports',
    categoryName: 'Sports & Outdoor',
    price: 139.00,
    originalPrice: 180.00,
    discountPercentage: 23,
    rating: 4.8,
    reviewCount: 94,
    salesCount: 610,
    stock: 50,
    sku: 'LUM-BOOT-TM',
    brand: 'TrailMaster',
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Tackle steep mud trails, snow, and rugged rocks effortlessly. Vibram Megagrip lugged outsoles provide exceptional traction, paired with ankle-stabilizing TPU cups.',
    highlights: [
      'Vibram Megagrip Rubber Outsole with 5mm Lugs',
      'Waterproof Breathable Membrane',
      'Dual-Density EVA Shock Absorbing Midsole',
      'Reinforced Rubber Toe Cap Protection'
    ],
    specifications: {
      'Upper': 'Suede Leather + Ripstop Textile',
      'Weight': '480g per boot',
      'Waterproof': 'Yes'
    },
    tags: ['shoes', 'hiking', 'outdoor', 'waterproof', 'boots'],
    variants: [
      {
        id: 'var_5_1',
        name: 'Terracotta Brown / US 10',
        sku: 'LUM-BOOT-BRN-10',
        price: 139.00,
        originalPrice: 180.00,
        stock: 25,
        attributes: { Color: 'Terracotta Brown', Size: 'US 10' }
      },
      {
        id: 'var_5_2',
        name: 'Slate Gray / US 11',
        sku: 'LUM-BOOT-GRY-11',
        price: 139.00,
        originalPrice: 180.00,
        stock: 25,
        attributes: { Color: 'Slate Gray', Size: 'US 11' }
      }
    ],
    status: 'published',
    isFeatured: false,
    isTrending: false,
    isAiEnhanced: false,
    createdAt: '2024-02-15T09:00:00Z'
  },
  {
    id: 'prod_6',
    title: 'AuraBot Smart Vacuum & Sonic Mop with Auto-Empty Dock',
    slug: 'aurabot-smart-vacuum-mop',
    storeId: 'store_nordic_home',
    storeName: 'Nordic Minimalist Living',
    storeLogo: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=150&q=80',
    categoryId: 'cat_home',
    categoryName: 'Home & Smart Living',
    price: 599.00,
    originalPrice: 799.00,
    discountPercentage: 25,
    rating: 4.9,
    reviewCount: 512,
    salesCount: 1450,
    stock: 18,
    sku: 'NOR-AURA-BOT',
    brand: 'AuraHome',
    images: [
      'https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'AI LiDAR 3D Obstacle Avoidance mapping cleans hard floors and carpets autonomously. Includes a self-emptying base station that holds 60 days of dust.',
    highlights: [
      '6000Pa Extreme Suction Power',
      'Dual-Spin Sonic Mopping at 180 RPM',
      'LiDAR Matrix Navigation & Object Detection',
      '60-Day Self-Emptying Sealed Bag Station'
    ],
    specifications: {
      'Suction': '6000 Pa',
      'Battery': '5200 mAh (up to 180 min runtime)',
      'Dustbin Capacity': '400ml + 3.0L Dock'
    },
    tags: ['vacuum', 'smart-home', 'cleaning', 'robot', 'mop'],
    variants: [
      {
        id: 'var_6_1',
        name: 'Matte White Docking Station',
        sku: 'NOR-AURA-WHT',
        price: 599.00,
        originalPrice: 799.00,
        stock: 18,
        attributes: { Color: 'White' }
      }
    ],
    status: 'published',
    isFeatured: true,
    isTrending: true,
    isAiEnhanced: true,
    createdAt: '2024-03-01T11:20:00Z'
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev_1',
    productId: 'prod_1',
    userId: 'usr_rev_1',
    userName: 'Elena Rostova',
    userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    comment: 'This laptop completely transformed my video rendering workflow. The 3.2K OLED display color accuracy is stunning, and compiling code takes half the time of my previous machine.',
    helpfulVotes: 34,
    sentiment: 'positive',
    sellerReply: 'Thank you Elena! We are thrilled to hear that the AeroBook Pro is speeding up your creative renders.',
    createdAt: '2024-02-14'
  },
  {
    id: 'rev_2',
    productId: 'prod_1',
    userId: 'usr_rev_2',
    userName: 'Marcus Sterling',
    userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    comment: 'Insane performance. Battery easily lasts an entire 10-hour flight while running Docker and local AI models. Build quality is top-tier.',
    helpfulVotes: 19,
    sentiment: 'positive',
    createdAt: '2024-02-28'
  },
  {
    id: 'rev_3',
    productId: 'prod_2',
    userId: 'usr_rev_3',
    userName: 'David Miller',
    userAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    comment: 'The ANC on these headphones silences office noise completely. The spatial audio imaging is wide and punchy without distortion.',
    helpfulVotes: 12,
    sentiment: 'positive',
    createdAt: '2024-03-10'
  }
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'ord_10092',
    buyerId: 'usr_buyer_101',
    buyerName: 'Alexander Wright',
    items: [
      {
        product: PRODUCTS[0],
        variant: PRODUCTS[0].variants[0],
        quantity: 1,
        price: 1799.00
      },
      {
        product: PRODUCTS[1],
        variant: PRODUCTS[1].variants[0],
        quantity: 1,
        price: 249.00
      }
    ],
    totalAmount: 2048.00,
    discountAmount: 100.00,
    shippingFee: 0.00,
    taxAmount: 155.84,
    finalAmount: 2103.84,
    paymentMethod: 'wallet',
    paymentStatus: 'paid',
    shippingAddress: INITIAL_USER.addresses[0],
    status: 'shipped',
    trackingNumber: 'NX-8839201-US',
    carrier: 'FedEx Express Air',
    createdAt: '2026-07-25T14:30:00Z',
    timeline: [
      {
        status: 'pending',
        title: 'Order Placed',
        description: 'Payment authorized via Nexus Wallet.',
        timestamp: '2026-07-25 14:30',
        completed: true
      },
      {
        status: 'confirmed',
        title: 'Order Confirmed',
        description: 'Seller CyberTech Labs validated stock allocation.',
        timestamp: '2026-07-25 14:35',
        completed: true
      },
      {
        status: 'packed',
        title: 'Package Sealed & Inspected',
        description: 'Items packed in tamper-evident secure box.',
        timestamp: '2026-07-26 09:15',
        completed: true
      },
      {
        status: 'shipped',
        title: 'In Transit with FedEx',
        description: 'Departed San Francisco distribution hub.',
        timestamp: '2026-07-26 18:00',
        completed: true
      },
      {
        status: 'out_for_delivery',
        title: 'Out for Delivery',
        description: 'Courier assigned to final route.',
        timestamp: 'Estimated Jul 29',
        completed: false
      },
      {
        status: 'delivered',
        title: 'Delivered',
        description: 'Signature confirmation required upon arrival.',
        timestamp: 'Estimated Jul 29',
        completed: false
      }
    ]
  },
  {
    id: 'ord_10088',
    buyerId: 'usr_buyer_101',
    buyerName: 'Alexander Wright',
    items: [
      {
        product: PRODUCTS[1],
        variant: PRODUCTS[1].variants[0],
        quantity: 1,
        price: 249.00
      }
    ],
    totalAmount: 249.00,
    discountAmount: 0.00,
    shippingFee: 0.00,
    taxAmount: 19.92,
    finalAmount: 268.92,
    paymentMethod: 'credit_card',
    paymentStatus: 'paid',
    shippingAddress: INITIAL_USER.addresses[0],
    status: 'delivered',
    refundRequestId: 'ref_9012',
    trackingNumber: 'NX-7740112-US',
    carrier: 'UPS Ground',
    createdAt: '2026-07-20T10:00:00Z',
    timeline: [
      {
        status: 'pending',
        title: 'Order Placed',
        description: 'Payment confirmed via Visa ending in 4242.',
        timestamp: '2026-07-20 10:00',
        completed: true
      },
      {
        status: 'confirmed',
        title: 'Order Confirmed',
        description: 'CyberTech Labs processed order.',
        timestamp: '2026-07-20 10:15',
        completed: true
      },
      {
        status: 'shipped',
        title: 'Shipped via UPS',
        description: 'Tracking ID: NX-7740112-US',
        timestamp: '2026-07-21 08:30',
        completed: true
      },
      {
        status: 'delivered',
        title: 'Delivered to Front Door',
        description: 'Package delivered at 742 Evergreen Terrace.',
        timestamp: '2026-07-23 15:45',
        completed: true
      }
    ]
  },
  {
    id: 'ord_10085',
    buyerId: 'usr_buyer_101',
    buyerName: 'Alexander Wright',
    items: [
      {
        product: PRODUCTS[2],
        variant: PRODUCTS[2].variants[0],
        quantity: 1,
        price: 189.00
      }
    ],
    totalAmount: 189.00,
    discountAmount: 15.00,
    shippingFee: 0.00,
    taxAmount: 13.92,
    finalAmount: 187.92,
    paymentMethod: 'wallet',
    paymentStatus: 'paid',
    shippingAddress: INITIAL_USER.addresses[0],
    status: 'delivered',
    trackingNumber: 'NX-6500981-US',
    carrier: 'DHL Express',
    createdAt: '2026-07-15T11:20:00Z',
    timeline: [
      {
        status: 'pending',
        title: 'Order Placed',
        description: 'Payment authorized.',
        timestamp: '2026-07-15 11:20',
        completed: true
      },
      {
        status: 'delivered',
        title: 'Delivered',
        description: 'Received by resident.',
        timestamp: '2026-07-18 12:10',
        completed: true
      }
    ]
  }
];

export const INITIAL_REFUND_REQUESTS: RefundRequest[] = [
  {
    id: 'ref_9012',
    orderId: 'ord_10088',
    buyerId: 'usr_buyer_101',
    buyerName: 'Alexander Wright',
    storeId: 'store_cybertech',
    storeName: 'CyberTech Labs',
    reason: 'damaged_product',
    reasonLabel: 'Damaged Product during Shipping',
    description: 'The package arrived with heavy box deformation. Upon opening, the left ear cup hinge on the Lumina SoundPulse ANC Headphones was cracked and unresponsive.',
    requestedAmount: 268.92,
    items: [
      {
        productTitle: 'Lumina SoundPulse ANC Headphones',
        productImage: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80',
        quantity: 1,
        price: 249.00
      }
    ],
    images: [
      'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=600&q=80'
    ],
    status: 'under_review',
    requestedAt: '2026-07-27T10:15:00Z',
    updatedAt: '2026-07-27T14:20:00Z',
    merchantNotes: 'Store support team is evaluating shipping carrier liability photos.',
    timeline: [
      {
        status: 'requested',
        title: 'Refund Request Filed',
        description: 'Buyer uploaded 2 proof photos and requested a full refund of $268.92.',
        timestamp: '2026-07-27 10:15'
      },
      {
        status: 'under_review',
        title: 'Merchant Inspection',
        description: 'CyberTech Labs assigned ticket #RTN-882 to review damage photos.',
        timestamp: '2026-07-27 14:20'
      }
    ]
  }
];

export const WALLET_TRANSACTIONS: WalletTransaction[] = [
  {
    id: 'tx_1',
    userId: 'usr_buyer_101',
    type: 'deposit',
    amount: 2500.00,
    description: 'Bank Transfer Top-up via ACH',
    status: 'completed',
    date: '2026-07-20 11:20'
  },
  {
    id: 'tx_2',
    userId: 'usr_buyer_101',
    type: 'purchase',
    amount: -2103.84,
    description: 'Order #ORD_10092 Payment',
    status: 'completed',
    date: '2026-07-25 14:30'
  },
  {
    id: 'tx_3',
    userId: 'usr_buyer_101',
    type: 'cashback',
    amount: 853.84,
    description: 'Marketplace Rewards Cashback 2%',
    status: 'completed',
    date: '2026-07-25 14:31'
  }
];

export const FRAUD_ALERTS: FraudAlert[] = [
  {
    id: 'fraud_1',
    targetType: 'buyer',
    targetId: 'usr_suspicious_8',
    targetName: 'BotAccount_882',
    riskScore: 88,
    riskLevel: 'high',
    reason: 'Rapid burst of 15 high-value order attempts within 45 seconds using mismatched credit card BIN locations.',
    status: 'flagged',
    detectedAt: '2026-07-28 09:12'
  },
  {
    id: 'fraud_2',
    targetType: 'seller',
    targetId: 'store_fake_gear',
    targetName: 'DiscountElectronics360',
    riskScore: 92,
    riskLevel: 'critical',
    reason: 'Detected copied store catalog images & duplicate business registration numbers.',
    status: 'investigating',
    detectedAt: '2026-07-27 16:45'
  },
  {
    id: 'fraud_3',
    targetType: 'review',
    targetId: 'rev_spam_99',
    targetName: 'ReviewBot_X',
    riskScore: 74,
    riskLevel: 'medium',
    reason: 'AI NLP detected synthetic rating booster pattern across 20 products.',
    status: 'blocked',
    detectedAt: '2026-07-26 22:10'
  }
];
