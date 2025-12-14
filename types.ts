export interface UnescoSite {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
}

export interface Fact {
  category: string;
  details: string;
}

export interface Dynasty {
  id: string;
  period: string;
  name: string;
  description: string;
}

export interface Treasure {
  id: string;
  title: string;
  description: string;
  iconType: 'art' | 'arch' | 'food' | 'fest';
  imageUrl: string;
}