import { guarantors } from "../data/guarantors";

export const getRandomGuarantor = () => {
  const g =
    guarantors[Math.floor(Math.random() * guarantors.length)];

  // Take ONLY first name → "Peter Eze" → peter@gmail.com
  const firstName = g.name.split(" ")[0].toLowerCase();

  const email = `${firstName}@gmail.com`;

  return {
    fullName: g.name,
    phoneNumber: g.phone,
    email,
    relationship: g.relationship,
  };
};
