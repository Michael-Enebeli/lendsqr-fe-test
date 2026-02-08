import { getRandomGuarantor } from "./guarantorHelper";

export const generateUserDetails = (user: any) => {

  const randomRound = (min: number, max: number) => {
    const value = Math.floor(Math.random() * (max - min) + min);
    return Math.round(value / 10000) * 10000;
  };

  const formatNaira = (num: number) =>
    "₦" + num.toLocaleString();

  // finance
  const incomeLow = randomRound(120000, 350000);
  const incomeHigh = incomeLow + randomRound(80000, 250000);
  const repayment = randomRound(15000, 80000);

  const isGrace =
    user.username?.toLowerCase().includes("grace") ||
    user.email === "grace@gmail.com";

  if (isGrace) {
    return {
      id: "LSQFf587g90",

      // ===== PROFILE CARD INFO =====
      fullName: "Grace Effiom",
      tier: 1,                         // one star out of three
      salary: "₦200,000.00",
      bank: "9912345678/Providus Bank",

      // ===== PERSONAL INFO =====
      phoneNumber: "07060780922",
      email: "grace@gmail.com",
      bvn: "07060780922",
      gender: "Female",

      maritalStatus: "Single",
      children: "None",
      typeOfResidence: "Parent’s Apartment",

      // ===== EDUCATION & EMPLOYMENT =====
      educationLevel: "B.Sc",
      employmentStatus: "Employed",
      sectorOfEmployment: "FinTech",
      durationOfEmployment: "2 years",

      officeEmail: "grace@lendsqr.com",
      monthlyIncome: "₦200,000.00 - ₦400,000.00",
      loanRepayment: "40,000",

      // ===== SOCIALS =====
      socials: {
        twitter: "@grace_effiom",
        facebook: "Grace Effiom",
        instagram: "@grace_effiom",
      },

      // ===== GUARANTOR =====
      guarantor: {
        fullName: "Debby Ogana",
        phoneNumber: "07060780922",
        email: "debby@gmail.com",
        relationship: "Sister",
      },
    };
  }


  return {
    id: "LSQF" + Math.random().toString(36).substring(2, 11),

    fullName: user.username,
    tier: Math.floor(Math.random() * 3) + 1,
    salary: "₦" + (Math.round((150000 + Math.random() * 450000) / 10000) * 10000).toLocaleString() + ".00",
    bank: `99${Math.floor(10000000 + Math.random() * 90000000)}/Providus Bank`,

    phoneNumber: user.phone,
    email: user.email.replace(/@.*/, "@gmail.com"),
    bvn: "22" + Math.floor(100000000 + Math.random() * 900000000),
    gender: Math.random() > 0.5 ? "Male" : "Female",

    maritalStatus: ["Single", "Engaged", "Married", "Divorce"][Math.floor(Math.random() * 4)],
    children: ["None", "1", "2", "3"][Math.floor(Math.random() * 4)],
    typeOfResidence: ["Parent's Apartment", "White House", "Duplex", "Mansion"][Math.floor(Math.random() * 4)],

    educationLevel: ["Bsc", "BA", "MBBS", "B.TECH"][Math.floor(Math.random() * 4)],
    employmentStatus: ["Freelancing", "Employed", "Self-Employed", "Retired"][Math.floor(Math.random() * 4)],
    sectorOfEmployment: ["FinTech", "Healthcare", "Education", "Politics"][Math.floor(Math.random() * 4)],
    durationOfEmployment: ["2 years", "3 years", "5 years", "10 years"][Math.floor(Math.random() * 4)],

    officeEmail: user.email,
    monthlyIncome: `${formatNaira(incomeLow)} - ${formatNaira(incomeHigh)}`,
    loanRepayment: formatNaira(repayment),

    socials: {
      twitter: "@" + user.username.toLowerCase().replace(/\s+/g, "_"),
      facebook: user.username,
      instagram: "@" + user.username.toLowerCase().replace(/\s+/g, "_"),
    },
    
    guarantor: getRandomGuarantor(),
  };
};
