
import { Pricing } from './types';

export const TESLA_CONFIG: Pricing = {
  dailyRate: 100,
  securityDeposit: 250,
  mileageLimit: 600,
  extraMileageFee: 0.48,
  rechargeFee: 35
};

export const PICKUP_LOCATION = "Philadelphia, PA 19104";

export const FAQ_ITEMS = [
  {
    q: "Where is the pickup location?",
    a: `Our primary pickup spot is in ${PICKUP_LOCATION}. We offer a contactless self-pickup experience.`
  },
  {
    q: "How does the security deposit work?",
    a: "A $250 security deposit is held at the time of booking. It is fully refunded within 48 hours of return, provided there is no damage or excessive cleaning required."
  },
  {
    q: "What are the charging requirements?",
    a: "Please return the vehicle with at least the same charge level as pickup (typically 80%+). A $35 convenience fee applies for vehicles returned with low battery."
  },
  {
    q: "Is there a mileage limit?",
    a: "Yes, we include a generous 600 miles per day. Any additional distance is billed at $0.48 per mile."
  },
  {
    q: "Can I take the car out of state?",
    a: "Yes, as long as it returns to our Philadelphia hub by the scheduled time."
  }
];
