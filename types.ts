
export interface Booking {
  id: string;
  startDate: string;
  endDate: string;
  mileage: number;
  totalPrice: number;
  customerName: string;
  licenseVerified: boolean;
  status: 'pending' | 'confirmed' | 'completed';
}

export interface Pricing {
  dailyRate: number;
  securityDeposit: number;
  mileageLimit: number;
  extraMileageFee: number;
  rechargeFee: number;
}

export enum AppRoute {
  HOME = '/',
  BOOK = '/book',
  FAQ = '/faq',
  ADMIN = '/admin'
}
