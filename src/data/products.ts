import { Category, Product } from '@/types';

export const categories: Category[] = [
  {
    id: '1',
    name: 'Điện thoại',
    slug: 'dien-thoai',
    icon: 'Smartphone',
    description: 'Điện thoại thông minh các hãng',
    productCount: 24,
  },
  {
    id: '2',
    name: 'Tai nghe',
    slug: 'tai-nghe',
    icon: 'Headphones',
    description: 'Tai nghe không dây và có dây',
    productCount: 18,
  },
  {
    id: '3',
    name: 'Bàn phím',
    slug: 'ban-phim',
    icon: 'Keyboard',
    description: 'Bàn phím cơ và bàn phím gaming',
    productCount: 15,
  },
  {
    id: '4',
    name: 'Chuột',
    slug: 'chuot',
    icon: 'Mouse',
    description: 'Chuột gaming và chuột văn phòng',
    productCount: 12,
  },
  {
    id: '5',
    name: 'Laptop',
    slug: 'laptop',
    icon: 'Laptop',
    description: 'Laptop gaming và laptop văn phòng',
    productCount: 20,
  },
  {
    id: '6',
    name: 'Phụ kiện',
    slug: 'phu-kien',
    icon: 'Cable',
    description: 'Phụ kiện điện tử các loại',
    productCount: 30,
  },
];

export const products: Product[] = [
  // Điện thoại
  {
    id: '1',
    name: 'iPhone 15 Pro Max 256GB',
    slug: 'iphone-15-pro-max-256gb',
    description: 'iPhone 15 Pro Max với chip A17 Pro mạnh mẽ, camera 48MP, thiết kế titan cao cấp và cổng USB-C tiện lợi.',
    price: 34990000,
    originalPrice: 36990000,
    images: [
      'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=800',
      'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800',
    ],
    category: categories[0],
    brand: 'Apple',
    stock: 50,
    rating: 4.9,
    reviewCount: 256,
    specifications: {
      'Màn hình': '6.7 inch Super Retina XDR',
      'Chip': 'A17 Pro',
      'RAM': '8GB',
      'Bộ nhớ': '256GB',
      'Camera': '48MP + 12MP + 12MP',
      'Pin': '4422mAh',
    },
    features: ['Chip A17 Pro mạnh mẽ', 'Camera chuyên nghiệp', 'Thiết kế titan', 'USB-C'],
    isNew: true,
    isFeatured: true,
    createdAt: '2024-01-15',
  },
  {
    id: '2',
    name: 'Samsung Galaxy S24 Ultra 512GB',
    slug: 'samsung-galaxy-s24-ultra-512gb',
    description: 'Samsung Galaxy S24 Ultra với Galaxy AI, camera 200MP, S Pen tích hợp và màn hình Dynamic AMOLED 2X.',
    price: 33990000,
    originalPrice: 35990000,
    images: [
      'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=800',
      'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=800',
    ],
    category: categories[0],
    brand: 'Samsung',
    stock: 35,
    rating: 4.8,
    reviewCount: 189,
    specifications: {
      'Màn hình': '6.8 inch Dynamic AMOLED 2X',
      'Chip': 'Snapdragon 8 Gen 3',
      'RAM': '12GB',
      'Bộ nhớ': '512GB',
      'Camera': '200MP + 50MP + 12MP + 10MP',
      'Pin': '5000mAh',
    },
    features: ['Galaxy AI', 'Camera 200MP', 'S Pen tích hợp', 'Màn hình 120Hz'],
    isNew: true,
    isFeatured: true,
    createdAt: '2024-01-20',
  },
  {
    id: '3',
    name: 'Xiaomi 14 Ultra 512GB',
    slug: 'xiaomi-14-ultra-512gb',
    description: 'Xiaomi 14 Ultra với ống kính Leica Summilux, chip Snapdragon 8 Gen 3, sạc nhanh 90W.',
    price: 27990000,
    images: [
      'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800',
    ],
    category: categories[0],
    brand: 'Xiaomi',
    stock: 25,
    rating: 4.7,
    reviewCount: 98,
    specifications: {
      'Màn hình': '6.73 inch LTPO AMOLED',
      'Chip': 'Snapdragon 8 Gen 3',
      'RAM': '16GB',
      'Bộ nhớ': '512GB',
      'Camera': '50MP + 50MP + 50MP',
      'Pin': '5000mAh',
    },
    features: ['Ống kính Leica', 'Sạc nhanh 90W', 'IP68', 'Màn hình 120Hz'],
    isFeatured: true,
    createdAt: '2024-02-01',
  },
  // Tai nghe
  {
    id: '4',
    name: 'AirPods Pro 2nd Generation',
    slug: 'airpods-pro-2nd-generation',
    description: 'AirPods Pro thế hệ 2 với chip H2, chống ồn chủ động, Adaptive Audio và cổng USB-C.',
    price: 6490000,
    originalPrice: 6990000,
    images: [
      'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=800',
    ],
    category: categories[1],
    brand: 'Apple',
    stock: 100,
    rating: 4.8,
    reviewCount: 445,
    specifications: {
      'Chip': 'H2',
      'Chống ồn': 'Active Noise Cancellation',
      'Thời lượng pin': '6 giờ (30 giờ với case)',
      'Kết nối': 'Bluetooth 5.3',
      'Chống nước': 'IP54',
    },
    features: ['Chống ồn chủ động', 'Adaptive Audio', 'USB-C', 'Spatial Audio'],
    isFeatured: true,
    createdAt: '2024-01-10',
  },
  {
    id: '5',
    name: 'Sony WH-1000XM5',
    slug: 'sony-wh-1000xm5',
    description: 'Tai nghe chụp tai Sony WH-1000XM5 với chống ồn hàng đầu, âm thanh Hi-Res và thời lượng pin 30 giờ.',
    price: 8490000,
    images: [
      'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=800',
    ],
    category: categories[1],
    brand: 'Sony',
    stock: 45,
    rating: 4.9,
    reviewCount: 312,
    specifications: {
      'Driver': '30mm',
      'Chống ồn': 'Industry-leading ANC',
      'Thời lượng pin': '30 giờ',
      'Kết nối': 'Bluetooth 5.2, 3.5mm',
      'Trọng lượng': '250g',
    },
    features: ['Chống ồn hàng đầu', 'Hi-Res Audio', 'Multipoint', 'Sạc nhanh'],
    isNew: true,
    createdAt: '2024-01-25',
  },
  {
    id: '6',
    name: 'Samsung Galaxy Buds FE',
    slug: 'samsung-galaxy-buds-fe',
    description: 'Tai nghe true wireless Samsung với chống ồn chủ động, âm thanh AKG và thời lượng pin dài.',
    price: 2490000,
    originalPrice: 2990000,
    images: [
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800',
    ],
    category: categories[1],
    brand: 'Samsung',
    stock: 80,
    rating: 4.5,
    reviewCount: 156,
    specifications: {
      'Driver': '12mm',
      'Chống ồn': 'Active Noise Cancellation',
      'Thời lượng pin': '6 giờ (21 giờ với case)',
      'Kết nối': 'Bluetooth 5.2',
      'Chống nước': 'IPX2',
    },
    features: ['Chống ồn ANC', 'Âm thanh AKG', '360 Audio', 'Sạc không dây'],
    createdAt: '2024-02-05',
  },
  // Bàn phím
  {
    id: '7',
    name: 'Keychron K8 Pro',
    slug: 'keychron-k8-pro',
    description: 'Bàn phím cơ Keychron K8 Pro với switch hot-swap, kết nối không dây và đèn RGB.',
    price: 2890000,
    images: [
      'https://images.unsplash.com/photo-1601445638532-3c6f6c3aa1d6?w=800',
    ],
    category: categories[2],
    brand: 'Keychron',
    stock: 40,
    rating: 4.7,
    reviewCount: 89,
    specifications: {
      'Layout': 'TKL (87 phím)',
      'Switch': 'Gateron G Pro (Hot-swap)',
      'Kết nối': 'Bluetooth 5.1, USB-C',
      'Pin': '4000mAh',
      'Đèn': 'RGB Backlight',
    },
    features: ['Hot-swap switch', 'Wireless', 'RGB', 'VIA/QMK'],
    isFeatured: true,
    createdAt: '2024-01-18',
  },
  {
    id: '8',
    name: 'Logitech G Pro X TKL',
    slug: 'logitech-g-pro-x-tkl',
    description: 'Bàn phím gaming Logitech G Pro X TKL với switch GX và LIGHTSYNC RGB.',
    price: 3290000,
    images: [
      'https://images.unsplash.com/photo-1595225476474-87563907a212?w=800',
    ],
    category: categories[2],
    brand: 'Logitech',
    stock: 30,
    rating: 4.6,
    reviewCount: 134,
    specifications: {
      'Layout': 'TKL (87 phím)',
      'Switch': 'GX Blue/Brown/Red',
      'Kết nối': 'USB-C có thể tháo rời',
      'Đèn': 'LIGHTSYNC RGB',
      'Macro': 'Có',
    },
    features: ['Switch GX', 'LIGHTSYNC RGB', 'Cable tháo rời', 'Onboard Memory'],
    createdAt: '2024-02-10',
  },
  // Chuột
  {
    id: '9',
    name: 'Logitech G Pro X Superlight 2',
    slug: 'logitech-g-pro-x-superlight-2',
    description: 'Chuột gaming siêu nhẹ Logitech với cảm biến HERO 2 32K và trọng lượng chỉ 60g.',
    price: 3690000,
    images: [
      'https://images.unsplash.com/photo-1527814050087-3793815479db?w=800',
    ],
    category: categories[3],
    brand: 'Logitech',
    stock: 55,
    rating: 4.9,
    reviewCount: 278,
    specifications: {
      'Cảm biến': 'HERO 2 32K',
      'DPI': '32,000',
      'Trọng lượng': '60g',
      'Kết nối': 'LIGHTSPEED Wireless',
      'Pin': '95 giờ',
    },
    features: ['Siêu nhẹ 60g', 'HERO 2 32K', 'LIGHTSPEED', 'PTFE feet'],
    isNew: true,
    isFeatured: true,
    createdAt: '2024-01-22',
  },
  {
    id: '10',
    name: 'Razer DeathAdder V3 Pro',
    slug: 'razer-deathadder-v3-pro',
    description: 'Chuột gaming Razer với thiết kế ergonomic huyền thoại và cảm biến Focus Pro 30K.',
    price: 3490000,
    images: [
      'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=800',
    ],
    category: categories[3],
    brand: 'Razer',
    stock: 40,
    rating: 4.8,
    reviewCount: 198,
    specifications: {
      'Cảm biến': 'Focus Pro 30K',
      'DPI': '30,000',
      'Trọng lượng': '63g',
      'Kết nối': 'HyperSpeed Wireless',
      'Pin': '90 giờ',
    },
    features: ['Ergonomic design', 'Focus Pro 30K', 'HyperSpeed', 'Optical switches'],
    createdAt: '2024-02-08',
  },
  // Laptop
  {
    id: '11',
    name: 'MacBook Pro 14" M3 Pro',
    slug: 'macbook-pro-14-m3-pro',
    description: 'MacBook Pro 14 inch với chip M3 Pro, màn hình Liquid Retina XDR và thời lượng pin 17 giờ.',
    price: 49990000,
    originalPrice: 52990000,
    images: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800',
    ],
    category: categories[4],
    brand: 'Apple',
    stock: 20,
    rating: 4.9,
    reviewCount: 156,
    specifications: {
      'Chip': 'M3 Pro (11-core CPU, 14-core GPU)',
      'RAM': '18GB',
      'SSD': '512GB',
      'Màn hình': '14.2 inch Liquid Retina XDR',
      'Pin': '17 giờ',
    },
    features: ['Chip M3 Pro', 'Liquid Retina XDR', 'ProMotion 120Hz', 'MagSafe 3'],
    isNew: true,
    isFeatured: true,
    createdAt: '2024-01-28',
  },
  {
    id: '12',
    name: 'ASUS ROG Zephyrus G14',
    slug: 'asus-rog-zephyrus-g14',
    description: 'Laptop gaming ASUS ROG Zephyrus G14 với AMD Ryzen 9, RTX 4060 và màn hình 165Hz.',
    price: 42990000,
    images: [
      'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=800',
    ],
    category: categories[4],
    brand: 'ASUS',
    stock: 15,
    rating: 4.7,
    reviewCount: 89,
    specifications: {
      'CPU': 'AMD Ryzen 9 8945HS',
      'GPU': 'NVIDIA RTX 4060',
      'RAM': '16GB DDR5',
      'SSD': '1TB',
      'Màn hình': '14 inch QHD+ 165Hz',
    },
    features: ['Ryzen 9', 'RTX 4060', '165Hz display', 'AniMe Matrix'],
    createdAt: '2024-02-12',
  },
  // Phụ kiện
  {
    id: '13',
    name: 'Anker 737 Power Bank 24000mAh',
    slug: 'anker-737-power-bank-24000mah',
    description: 'Pin sạc dự phòng Anker 737 với dung lượng 24000mAh, sạc nhanh 140W và màn hình LED.',
    price: 2990000,
    images: [
      'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=800',
    ],
    category: categories[5],
    brand: 'Anker',
    stock: 60,
    rating: 4.6,
    reviewCount: 234,
    specifications: {
      'Dung lượng': '24000mAh',
      'Công suất': '140W PD 3.1',
      'Cổng': '2 USB-C, 1 USB-A',
      'Màn hình': 'LED hiển thị',
      'Trọng lượng': '632g',
    },
    features: ['140W PD 3.1', 'Smart Display', 'Sạc laptop', 'USB-C x2'],
    isFeatured: true,
    createdAt: '2024-01-30',
  },
  {
    id: '14',
    name: 'Apple MagSafe Charger',
    slug: 'apple-magsafe-charger',
    description: 'Sạc không dây MagSafe chính hãng Apple với công suất 15W và nam châm gắn chặt.',
    price: 1090000,
    images: [
      'https://images.unsplash.com/photo-1622957461529-a5f8e3838398?w=800',
    ],
    category: categories[5],
    brand: 'Apple',
    stock: 120,
    rating: 4.5,
    reviewCount: 567,
    specifications: {
      'Công suất': '15W',
      'Tương thích': 'iPhone 12 trở lên',
      'Cáp': 'USB-C 1m',
      'Nam châm': 'MagSafe',
    },
    features: ['MagSafe', 'Sạc nhanh 15W', 'Dễ căn chỉnh', 'Chính hãng Apple'],
    createdAt: '2024-02-01',
  },
  {
    id: '15',
    name: 'Ugreen Nexode 100W GaN',
    slug: 'ugreen-nexode-100w-gan',
    description: 'Củ sạc GaN Ugreen 100W với 3 cổng USB-C và 1 cổng USB-A, hỗ trợ sạc laptop.',
    price: 1290000,
    originalPrice: 1490000,
    images: [
      'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800',
    ],
    category: categories[5],
    brand: 'Ugreen',
    stock: 85,
    rating: 4.7,
    reviewCount: 345,
    specifications: {
      'Công suất': '100W',
      'Cổng': '3 USB-C + 1 USB-A',
      'Công nghệ': 'GaN II',
      'Tương thích': 'PD 3.0, QC 4.0',
    },
    features: ['GaN II', '100W output', '4 cổng', 'Compact'],
    createdAt: '2024-02-15',
  },
  {
    id: '16',
    name: 'OPPO Find X7 Ultra 512GB',
    slug: 'oppo-find-x7-ultra-512gb',
    description: 'OPPO Find X7 Ultra với camera Hasselblad, chip Snapdragon 8 Gen 3 và pin 5000mAh.',
    price: 29990000,
    images: [
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800',
    ],
    category: categories[0],
    brand: 'OPPO',
    stock: 20,
    rating: 4.6,
    reviewCount: 67,
    specifications: {
      'Màn hình': '6.82 inch LTPO AMOLED',
      'Chip': 'Snapdragon 8 Gen 3',
      'RAM': '16GB',
      'Bộ nhớ': '512GB',
      'Camera': '50MP + 50MP + 50MP + 50MP',
      'Pin': '5000mAh',
    },
    features: ['Camera Hasselblad', 'Periscope zoom', 'Sạc nhanh 100W', 'IP68'],
    isNew: true,
    createdAt: '2024-02-18',
  },
];

export const brands = [...new Set(products.map(p => p.brand))];

export const priceRanges = [
  { label: 'Dưới 5 triệu', min: 0, max: 5000000 },
  { label: '5 - 10 triệu', min: 5000000, max: 10000000 },
  { label: '10 - 20 triệu', min: 10000000, max: 20000000 },
  { label: '20 - 30 triệu', min: 20000000, max: 30000000 },
  { label: 'Trên 30 triệu', min: 30000000, max: Infinity },
];

export const getProductsByCategory = (categorySlug: string): Product[] => {
  return products.filter(p => p.category.slug === categorySlug);
};

export const getProductBySlug = (slug: string): Product | undefined => {
  return products.find(p => p.slug === slug);
};

export const getFeaturedProducts = (): Product[] => {
  return products.filter(p => p.isFeatured);
};

export const getNewProducts = (): Product[] => {
  return products.filter(p => p.isNew);
};

export const searchProducts = (query: string): Product[] => {
  const searchTerm = query.toLowerCase();
  return products.filter(p => 
    p.name.toLowerCase().includes(searchTerm) ||
    p.description.toLowerCase().includes(searchTerm) ||
    p.brand.toLowerCase().includes(searchTerm) ||
    p.category.name.toLowerCase().includes(searchTerm)
  );
};

export const filterProducts = (
  productsToFilter: Product[],
  filters: {
    category?: string;
    brand?: string;
    minPrice?: number;
    maxPrice?: number;
    sortBy?: string;
  }
): Product[] => {
  let filtered = [...productsToFilter];

  if (filters.category) {
    filtered = filtered.filter(p => p.category.slug === filters.category);
  }

  if (filters.brand) {
    filtered = filtered.filter(p => p.brand === filters.brand);
  }

  if (filters.minPrice !== undefined) {
    filtered = filtered.filter(p => p.price >= filters.minPrice!);
  }

  if (filters.maxPrice !== undefined) {
    filtered = filtered.filter(p => p.price <= filters.maxPrice!);
  }

  if (filters.sortBy) {
    switch (filters.sortBy) {
      case 'price-asc':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'name':
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'newest':
        filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
    }
  }

  return filtered;
};
