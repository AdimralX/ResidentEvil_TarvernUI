export enum ViewState {
  HOME = 'HOME',
  PLAYER = 'PLAYER',
  BOW_COLLECTION = 'BOW_COLLECTION',
  INVENTORY = 'INVENTORY',
  NEWS = 'NEWS',
  STORE = 'STORE'
}

export enum HealthStatus {
  FINE = '正常',
  CAUTION = '注意',
  DANGER = '危险',
  POISON = '中毒'
}

export interface Trait {
  name: string;
  effect: string;
}

export interface Equipment {
  weapon: string | null;
  armor: string | null;
  accessory: string | null;
}

export interface BOWEntity {
  id: string;
  name: string;
  type: string;
  combatPower: number; // 武力
  mutationLevel: string; // 变异
  hp: number;
  maxHp: number;
  defenseLevel: string; // 防御等级
  status: string;
  affection: number; // 爱意值
  equipment: Equipment;
  traits: Trait[];
  image: string; // Placeholder URL
  description: string;
}

export interface Item {
  id: string;
  name: string;
  type: 'resource' | 'weapon' | 'key_item' | 'healing';
  quantity: number;
  gridSize: { w: number; h: number }; // Inventory Tetris Logic simulation
  image: string;
  description: string;
}

export interface NewsItem {
  id: string;
  headline: string;
  date: string;
  content: string;
  location: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
}