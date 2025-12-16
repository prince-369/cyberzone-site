import { Game, Hardware, PricingPlan, Station, Tournament, FAQItem, FoodItem } from './types';

export const GAMES: Game[] = [
  {
    id: '1',
    title: 'Cyberpunk 2077',
    genre: 'RPG',
    platform: ['PC', 'PS5'],
    image: 'https://upload.wikimedia.org/wikipedia/en/9/9f/Cyberpunk_2077_box_art.jpg',
    rating: 4.8,
    description: 'Step into the vibrant and dangerous metropolis of Night City. Experience the ultimate open-world RPG with ray-tracing enabled on our RTX 5070 rigs.'
  },
  {
    id: '2',
    title: 'Red Dead Redemption 2',
    genre: 'Adventure',
    platform: ['PC', 'PS5', 'PS4'],
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTd4FT8vomhHGq5NMqPtX64Y1C5DRQ3BPouQg&s',
    rating: 4.9,
    description: 'Winner of over 175 Game of the Year Awards and recipient of over 250 perfect scores, RDR2 is an epic tale of honor and loyalty at the dawn of the modern age.'
  },
  {
    id: '3',
    title: 'GTA V',
    genre: 'Open World',
    platform: ['PC', 'PS5', 'PS4'],
    image: 'https://upload.wikimedia.org/wikipedia/en/a/a5/Grand_Theft_Auto_V.png',
    rating: 4.7,
    description: 'Experience the interwoven lives of three very different criminals as they plan and execute a series of heists in Los Santos.'
  },
  {
    id: '4',
    title: 'Spider-Man 2',
    genre: 'Action',
    platform: ['PS5'],
    image: 'https://cdn1.epicgames.com/offer/b2818b59c0bb420e9647983dfd254931/EGS_Octopus_InsomniacGamesNixxesSoftware_S2_1200x1600-5831c61378872a1fe233b295fbf3140f',
    rating: 4.9,
    description: 'Swing, jump, and utilize the new Web Wings to travel across Marvel’s New York. Play as both Peter Parker and Miles Morales.'
  },
  {
    id: '5',
    title: 'The Last of Us Part II',
    genre: 'Action',
    platform: ['PS5', 'PS4'],
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0W5Tr0nHZOc_OG--Dflr8B15YBG-svw4jKA&s",
    rating: 4.8,
    description: 'Five years after their dangerous journey across the post-pandemic United States, Ellie and Joel have settled down in Jackson, Wyoming.'
  },
  {
    id: '6',
    title: 'Valorant',
    genre: 'FPS',
    platform: ['PC'],
    image: 'https://store-images.s-microsoft.com/image/apps.21507.13663857844271189.4c1de202-3961-4c40-a0aa-7f4f1388775a.20ed7782-0eda-4f9d-b421-4cc47492edc6',
    rating: 4.5,
    description: 'Blend your style and experience on a global, competitive stage. You have 13 rounds to attack and defend your side using sharp gunplay and tactical abilities.'
  },
  {
    id: '7',
    title: 'Elden Ring',
    genre: 'RPG',
    platform: ['PC', 'PS5'],
    image: 'https://m.media-amazon.com/images/I/61Hj5BHApPL._AC_UF894,1000_QL80_.jpg',
    rating: 4.9,
    description: 'Journey through the Lands Between in this masterpiece from FromSoftware. Experience the punishing difficulty and rewarding exploration.'
  },
  {
    id: '8',
    title: 'God of War Ragnarök',
    genre: 'Action',
    platform: ['PS5', 'PS4'],
    image: 'https://m.media-amazon.com/images/I/81Pagnfx1DL._AC_UF894,1000_QL80_.jpg',
    rating: 4.9,
    description: 'Kratos and Atreus must journey to each of the Nine Realms in search of answers as Asgardian forces prepare for a prophesied battle that will end the world.'
  },
  {
    id: '9',
    title: 'Call of Duty: MW3',
    genre: 'FPS',
    platform: ['PC', 'PS5'],
    image: 'https://assets.xboxservices.com/assets/71/b5/71b50f29-5799-4be1-97ef-d58d57c9fe37.jpg?n=CoD-Modern-Warfare-III_GLP-Page-Hero-0_1083x1222_02.jpg',
    rating: 4.4,
    description: 'In the direct sequel to the record-breaking Call of Duty: Modern Warfare II, Captain Price and Task Force 141 face off against the ultimate threat.'
  },
  {
    id: '10',
    title: 'Forza Horizon 5',
    genre: 'Racing',
    platform: ['PC'],
    image: 'https://store-images.s-microsoft.com/image/apps.7859.14506879174941978.138d3eab-0b06-443b-a252-c99592521394.33a348aa-892d-49b8-9ef2-6ff06c22cf96',
    rating: 4.8,
    description: 'Blast through the vibrant and ever-evolving landscapes of Mexico with limitless, fun driving action in hundreds of the world’s greatest cars.'
  },
  {
    id: '11',
    title: 'FC 24',
    genre: 'Sports',
    platform: ['PS5', 'PC'],
    image: 'https://gameloot.in/wp-content/uploads/2023/07/EA-SPORTS-FC-24-PS4.jpg',
    rating: 4.3,
    description: 'The new era of The World’s Game. Experience HyperMotionV, PlayStyles optimized by Opta, and a revolutionised Frostbite Engine.'
  },
  {
    id: '12',
    title: 'Tekken 8',
    genre: 'Fighting',
    platform: ['PS5', 'PC'],
    image: 'https://cdn.cdkeys.com/496x700/media/catalog/product/t/e/tekken_8_advanced_edition_cdkeys.png',
    rating: 4.7,
    description: 'Fist Meets Fate. The longest-running video game storyline continues with state-of-the-art graphics and powerful new rivalries.'
  },
  {
    id: '13',
    title: 'Minecraft',
    genre: 'Survival',
    platform: ['PC'],
    image: 'https://m.media-amazon.com/images/I/71Pg2elLbDL._AC_UF894,1000_QL80_.jpg',
    rating: 4.8,
    description: 'Explore infinite worlds and build everything from the simplest of homes to the grandest of castles. Play with RTX ON for stunning visuals.'
  },
  {
    id: '14',
    title: 'Apex Legends',
    genre: 'Battle Royale',
    platform: ['PC', 'PS5'],
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQM3CEkJo-Vi43KopVcxPPdTznPg_v59Q1BiA&s',
    rating: 4.5,
    description: 'Master a growing roster of legendary characters with powerful abilities and experience strategic squad play and innovative gameplay.'
  },
  {
    id: '15',
    title: 'Baldur\'s Gate 3',
    genre: 'RPG',
    platform: ['PC', 'PS5'],
    image: 'https://upload.wikimedia.org/wikipedia/en/1/12/Baldur%27s_Gate_3_cover_art.jpg',
    rating: 5.0,
    description: 'Gather your party and return to the Forgotten Realms in a tale of fellowship and betrayal, sacrifice and survival, and the lure of absolute power.'
  }
];

export const HARDWARE: Hardware[] = [
  {
    id: 'h1',
    name: 'Beast Rig Ultra',
    specs: 'NVIDIA RTX 5070, i9 14th Gen, 64GB RAM',
    type: 'PC',
    image: 'https://thumbs.dreamstime.com/b/general-view-home-workplace-pro-gamer-professional-gaming-setup-desktop-modern-powerful-pc-full-rgb-light-splay-shooter-game-302242846.jpg',
    description: 'Our flagship gaming station. Equipped with the unreleased RTX 5070 and a 360Hz monitor, this rig offers the absolute lowest latency for competitive gaming.'
  },
  {
    id: 'h2',
    name: 'PlayStation 5 Pro',
    specs: '4K 120Hz HDR, DualSense Edge',
    type: 'CONSOLE',
    image: 'https://i.redd.it/my-desk-setup-for-ps5-pro-rate-10-and-advice-v0-96lbokdqzh5e1.jpg?width=4032&format=pjpg&auto=webp&s=fead74c5e6bc0662f2a6ce82323bcd89be814a95',
    description: 'Experience console gaming at its peak. The PS5 Pro setup includes a 65-inch OLED TV and the pro-grade DualSense Edge controller.'
  },
  {
    id: 'h3',
    name: 'Sim Rig',
    specs: 'Logitech G29 Wheel, Bucket Seat, 3x Monitors',
    type: 'PC',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4Ha6xquWZXgWSQZ391Byd9N1e-WackE4LCg&s',
    description: 'Feel every turn and bump on the track. Our triple-monitor simulation rig with force feedback wheel provides an immersive racing experience.'
  }
];

export const PRICING: PricingPlan[] = [
  {
    id: 'p1',
    title: 'Hourly Pass',
    price: 100, // INR
    duration: 'per hour',
    features: ['Access to Standard PC', 'PS4 Console', 'Standard Library']
  },
  {
    id: 'p2',
    title: 'Day Pass',
    price: 800,
    duration: 'per day (8 hours)',
    features: ['Access to RTX PC', 'PS5 Console', 'VIP Lounge Access', 'Free RedBull'],
    recommended: true
  },
  {
    id: 'p3',
    title: 'Weekend Warrior',
    price: 1500,
    duration: 'Sat & Sun (5 hrs/day)',
    features: ['Reserved Station', 'Tournament Access', 'Snack Combo', 'PS5 Pro Access']
  }
];

export const MEMBERSHIP_TIERS: PricingPlan[] = [
  {
    id: 'm4',
    title: 'Game Pass',
    price: 2000,
    duration: 'per month',
    features: ['Unlimited access to standard games', '20 hours of RTX PC access']
  },
  {
    id: 'm1',
    title: 'Silver Gamer',
    price: 2500,
    duration: 'per month',
    features: ['30 Hours Gameplay', 'Standard PC Access', '10% Snack Discount', 'Online Booking']
  },
  {
    id: 'm2',
    title: 'Gold Elite',
    price: 4500,
    duration: 'per month',
    features: ['Unlimited Gameplay', 'RTX 5070 Access', 'Priority Booking', 'Free Locker'],
    recommended: true
  },
  {
    id: 'm3',
    title: 'Platinum Pro',
    price: 7000,
    duration: 'per month',
    features: ['VIP Room Access', 'Guest Passes (2/mo)', 'Free Drinks/Snacks', 'Tournament Entry']
  }
];

export const STATIONS: Station[] = [
  { id: 'pc1', name: 'PC-01 (RTX 5070)', type: 'PC', status: 'available' },
  { id: 'pc2', name: 'PC-02 (RTX 5070)', type: 'PC', status: 'occupied' },
  { id: 'pc3', name: 'PC-03 (RTX 4090)', type: 'PC', status: 'available' },
  { id: 'ps5-1', name: 'PS5 Station A', type: 'PS5', status: 'available' },
  { id: 'ps5-2', name: 'PS5 Station B', type: 'PS5', status: 'maintenance' },
  { id: 'ps4-1', name: 'PS4 Retro Corner', type: 'PS4', status: 'occupied' },
];

export const TOURNAMENTS: Tournament[] = [
  {
    id: 't1',
    gameTitle: 'Valorant Community Cup',
    image: 'https://thumbor.prod.vidiocdn.com/C89dMAk890dWA2_2sz28ttLZzyk=/filters:quality(70)/vidio-web-prod-video/uploads/video/image/7390037/vidio-community-cup-valorant-season-1-week-3-05090c.jpg',
    date: 'Oct 25, 2024',
    time: '6:00 PM',
    prizePool: '₹25,000',
    entryFee: '₹500 / Team',
    entryFeeAmount: 500,
    spotsLeft: 4
  },
  {
    id: 't2',
    gameTitle: 'Tekken 8 Iron Fist',
    image: 'https://p325k7wa.twic.pics/high/tekken/tekken-8/01-news/TEKKEN-8DLC-3-Thumbnail.jpg?twic=v1/resize=760/step=10/quality=80',
    date: 'Nov 02, 2024',
    time: '4:00 PM',
    prizePool: '₹10,000',
    entryFee: '₹200 / Player',
    entryFeeAmount: 200,
    spotsLeft: 12
  },
  {
    id: 't3',
    gameTitle: 'FIFA 24 Night',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSINviQBv4OEdxODFA3SgFc93E4Yd6Z1jnTjw&s',
    date: 'Nov 10, 2024',
    time: '8:00 PM',
    prizePool: '₹5,000',
    entryFee: '₹150 / Player',
    entryFeeAmount: 150,
    spotsLeft: 8
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "Do I need to bring my own peripherals?",
    answer: "No, we provide high-end mechanical keyboards, lightweight mice, and headsets. However, you are welcome to bring your own controller or mouse if you prefer."
  },
  {
    question: "Can I log in to my own Steam/Epic account?",
    answer: "Yes, all our PCs have Steam, Epic, Riot, and Battle.net installed. You can log in with your credentials. We recommend using 2FA and logging out before leaving."
  },
  {
    question: "Is there a refund if I leave early?",
    answer: "Unused time on hourly passes is not refundable but can be credited to your account for your next visit if you have a membership."
  },
  {
    question: "Can we book the whole cafe for a private party?",
    answer: "Absolutely! We offer private booking packages for birthdays and corporate events. Please contact us directly for rates."
  }
];

export const FOOD_MENU: FoodItem[] = [
  {
    id: 'f1',
    name: 'Monster Energy',
    price: 150,
    category: 'Drinks',
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'f2',
    name: 'Pepperoni Pizza',
    price: 450,
    category: 'Meals',
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'f3',
    name: 'French Fries',
    price: 200,
    category: 'Snacks',
    image: 'https://images.unsplash.com/photo-1518013431117-eb1465fa5752?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'f4',
    name: 'Chicken Nuggets',
    price: 300,
    category: 'Snacks',
    image: 'https://images.unsplash.com/photo-1562967963-ed7852c3cc4e?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'f5',
    name: 'Coca Cola',
    price: 100,
    category: 'Drinks',
    image: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'f6',
    name: 'Veggie Burger',
    price: 350,
    category: 'Meals',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=600'
  }
];