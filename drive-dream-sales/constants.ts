import { Car, VipGroup } from './types';

export const LOGO_URL = "https://i.ibb.co/8g9C1chV/Whats-App-Image-2024-09-09-at-15-10-40-transformed2.png";

export const INITIAL_GROUPS: VipGroup[] = [
  { id: '1', name: 'Drive Dream Sales I', active: true },
  { id: '2', name: 'Drive Dream Sales II', active: true },
  { id: '3', name: 'Drive Dream Sales III', active: true },
  { id: '4', name: 'Drive Dream Sales IV', active: true },
  { id: '5', name: 'Drive Dream Sales V', active: true },
];

export const MOCK_CARS: Car[] = [
  {
    id: '1',
    model: 'BMW 330e',
    version: 'M Sport Híbrido',
    year: '2024',
    km: 20000,
    price: 299990,
    fipePrice: 335000,
    image: 'https://i.ibb.co/QWMjGyP/1.jpg',
    description: 'Interior mocha, Garantia de fábrica, Estado de zero.',
    status: 'active',
    dispatchCount: 1
  },
  {
    id: '2',
    model: 'Audi TT',
    version: 'Ambition 2.0',
    year: '2016',
    km: 94000,
    price: 204990,
    fipePrice: 233000,
    image: 'https://i.ibb.co/8RKf60q/2.jpg',
    description: 'IPVA 2026 quitado, Revisões até 40k km, Pneus novos, Laudo aprovado.',
    status: 'active',
    dispatchCount: 2
  },
  {
    id: '3',
    model: 'Discovery Sport',
    version: 'SE Dynamic',
    year: '2023',
    km: 50200,
    price: 233990,
    fipePrice: 281000,
    image: 'https://i.ibb.co/x8DD8bdL/3.jpg',
    description: '7 lugares, Híbrido Diesel/Elétrico, Teto solar, Garantia até jan/26.',
    status: 'active',
    dispatchCount: 3
  },
  {
    id: '4',
    model: 'BMW 420i',
    version: 'Cabriolet',
    year: '2016',
    km: 90000,
    price: 176990,
    fipePrice: 200000,
    image: 'https://i.ibb.co/4w1fhpBM/4.jpg',
    description: 'Conversível, Manual e chave cópia, Único dono, Revisada.',
    status: 'active',
    dispatchCount: 1
  }
];