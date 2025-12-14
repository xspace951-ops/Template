import { UnescoSite, Fact, Dynasty, Treasure } from './types';

export const UNESCO_SITES: UnescoSite[] = [
  {
    id: '1',
    title: 'The Great Wall',
    description: 'Built over 2,000 years, spanning 21,196 km across northern China, the Great Wall served as a massive defensive barrier against invasions.',
    imageUrl: 'https://picsum.photos/id/1036/800/600' 
  },
  {
    id: '2',
    title: 'Forbidden City',
    description: 'An imperial palace complex with 980 buildings, the Forbidden City stands at the historical heart of Beijing.',
    imageUrl: 'https://picsum.photos/id/1047/800/600'
  },
  {
    id: '3',
    title: 'Terracotta Army',
    description: 'More than 8,000 life-size terracotta soldiers were buried to protect Emperor Qin Shi Huang\'s tomb in the afterlife.',
    imageUrl: 'https://picsum.photos/id/1015/800/600'
  },
  {
    id: '4',
    title: 'Potala Palace',
    description: 'A Tibetan Buddhist palace with over 1,000 rooms, the Potala Palace rises above Lhasa as a symbol of spiritual authority.',
    imageUrl: 'https://picsum.photos/id/1016/800/600'
  },
  {
    id: '5',
    title: 'Classical Gardens of Suzhou',
    description: 'Nine exquisite Ming and Qing Dynasty gardens, the Classical Gardens of Suzhou showcase refined design, tranquil lakes, and elegant pavilions.',
    imageUrl: 'https://picsum.photos/id/1018/800/600'
  },
  {
    id: '6',
    title: 'Historic Centre of Macau',
    description: 'Blending Chinese traditions with Portuguese influences, this architectural style forms a distinctive cultural identity unique to Macau.',
    imageUrl: 'https://picsum.photos/id/1029/800/600'
  }
];

export const QUICK_FACTS: Fact[] = [
  { category: 'Population', details: '1.4 billion' },
  { category: 'Total Area', details: '9.6 million km²' },
  { category: 'Official Language', details: 'Mandarin' },
  { category: 'Currency', details: 'Renminbi (RMB/¥)' },
  { category: 'Time Zone', details: 'China Standard Time (UTC+8)' },
  { category: 'Largest City', details: 'Shanghai' },
  { category: 'Longest River', details: 'Yangtze River (6,300 km)' },
  { category: 'Highest Mountain', details: 'Mount Everest (8,848 m)' },
  { category: 'National Animal', details: 'Giant Panda' },
];

export const DYNASTIES: Dynasty[] = [
  {
    id: 'xia',
    period: 'c. 2070-1600 BCE',
    name: 'Xia Dynasty',
    description: 'Considered China\'s first dynasty, though its existence remains debated among historians. According to traditional accounts, it established the hereditary monarchy system.'
  },
  {
    id: 'shang',
    period: 'c. 1600-1046 BCE',
    name: 'Shang Dynasty',
    description: 'Known for its advances in math, astronomy, artwork and military technology. The earliest known Chinese writing dates to this period.'
  },
  {
    id: 'qin',
    period: '221-206 BCE',
    name: 'Qin Dynasty',
    description: 'The first dynasty of Imperial China. Famous for the unification of China, the beginning of the Great Wall, and the Terracotta Army.'
  },
  {
    id: 'tang',
    period: '618-907 CE',
    name: 'Tang Dynasty',
    description: 'Often considered the Golden Age of Chinese arts and culture. Poetry, painting, and woodblock printing flourished.'
  },
  {
    id: 'ming',
    period: '1368-1644 CE',
    name: 'Ming Dynasty',
    description: 'Famous for its porcelain, the construction of the Forbidden City, and the voyages of Admiral Zheng He.'
  }
];

export const TREASURES: Treasure[] = [
  {
    id: '1',
    title: 'Art & Calligraphy',
    description: 'The elegant art of Chinese calligraphy has been practiced for thousands of years, representing both communication and artistic expression. Considered one of the highest forms of Chinese art, it embodies the philosophical principles of harmony and balance.',
    iconType: 'art',
    imageUrl: 'https://picsum.photos/id/20/600/400'
  },
  {
    id: '2',
    title: 'Architecture',
    description: 'From the Great Wall to classical gardens, Chinese architecture blends harmony with nature and sophisticated engineering. Traditional buildings feature curved roofs, wooden structures, and symbolic decorations that reflect cosmic principles and social values.',
    iconType: 'arch',
    imageUrl: 'https://picsum.photos/id/49/600/400'
  },
  {
    id: '3',
    title: 'Cuisine',
    description: 'With eight major culinary traditions, Chinese food offers incredible diversity. Regional cuisines include spicy Sichuan, delicate Cantonese, hearty Shandong, and flavorful Jiangsu dishes. Cooking techniques emphasize balance of flavors, textures, and nutritional value.',
    iconType: 'food',
    imageUrl: 'https://picsum.photos/id/292/600/400'
  },
  {
    id: '4',
    title: 'Festivals',
    description: 'Colorful celebrations like Spring Festival and Mid-Autumn Festival showcase China\'s rich cultural heritage. These festivals emphasize family reunions, ancestor worship, and gratitude for harvests, preserving traditions that date back thousands of years.',
    iconType: 'fest',
    imageUrl: 'https://picsum.photos/id/452/600/400'
  }
];