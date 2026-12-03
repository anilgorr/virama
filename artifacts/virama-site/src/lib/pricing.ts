export const PRICING = {
  coupleWithFood: 11000,
  nonSaturdayStayPerPerson: 3100,
  saturdayVilla: 42000,
  saturdayLargeGroupStayPerPerson: 2000,
  foodPerPerson: 1200,
  saturdayVillaGuestLimit: 20,
  saturdayMinimumGuests: 4,
  maximumGuests: 28,
} as const;

export const PRICING_SUMMARY =
  "Sunday–Friday: Couple ₹11,000 including food for 2. For 3–28 guests, stay ₹3,100/person + food ₹1,200/person (₹4,300/person total). Saturdays: ₹42,000 stay for up to 20 guests (minimum 4); the existing 21–28 guest tier remains ₹2,000/person stay + ₹1,200/person food (₹3,200/person total). Maximum 28 guests. Couples and groups of 3 are not accepted on Saturdays.";

export const FOOD_POLICY =
  "Food is ₹1,200 per person for all meals, except the Sunday–Friday ₹11,000 couple package, which already includes food for both guests.";

export const COUPLE_DESCRIPTION =
  "Sunday–Friday couple package: ₹11,000 for 2 guests, including stay and food. Couples are not accepted for Saturday stays.";

export const SATURDAY_DESCRIPTION =
  "Saturday stay: ₹42,000 for up to 20 guests (minimum 4), plus ₹1,200/person food. For 21–28 guests, the existing stay rate remains ₹2,000/person, plus ₹1,200/person food.";

export const NON_SATURDAY_ROWS = [
  { group: "Couple (2 persons)", stay: "Included in package", food: "Included for 2", total: "₹11,000" },
  { group: "3 Persons", stay: "₹9,300", food: "₹3,600", total: "₹12,900" },
  { group: "4 – 14 Persons", stay: "₹3,100 / person", food: "₹1,200 / person", total: "₹4,300 / person" },
  { group: "15 – 20 Persons", stay: "₹3,100 / person", food: "₹1,200 / person", total: "₹4,300 / person" },
  { group: "21 – 28 Persons", stay: "₹3,100 / person", food: "₹1,200 / person", total: "₹4,300 / person" },
];

export const SATURDAY_ROWS = [
  { group: "Couple / 3 Persons", stay: "Not Available", food: "—", total: "—", na: true },
  { group: "Up to 20 Persons", stay: "₹42,000", food: "₹1,200 / person", total: "₹42,000 + food" },
  { group: "21 – 28 Persons", stay: "₹2,000 / person", food: "₹1,200 / person", total: "₹3,200 / person" },
];
