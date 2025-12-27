export interface Car {
  id: string;
  model: string;
  version: string;
  year: string;
  km: number;
  price: number;
  fipePrice: number;
  image: string;
  description: string;
  status: 'active' | 'sold';
  dispatchCount: number; // 0 to 3
}

export interface VipGroup {
  id: string;
  name: string;
  active: boolean;
}
