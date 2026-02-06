export const generateUserDetails = (user: any) => {

  // 🔥 SPECIAL USER FROM FIGMA DESIGN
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

  // ==============================
  // 🔁 OTHER USERS (RANDOMIZED)
  // ==============================

  return {
    id: "LSQF" + Math.random().toString(36).substring(2, 11),

    fullName: user.username,
    tier: Math.floor(Math.random() * 3) + 1,   // 1–3 stars
    salary: "₦" + (100000 + Math.floor(Math.random() * 900000)).toLocaleString() + ".00",
    bank: `99${Math.floor(10000000 + Math.random() * 90000000)}/Providus Bank`,

    phoneNumber: user.phone,
    email: user.email,

    bvn: "22" + Math.floor(100000000 + Math.random() * 900000000),
    gender: Math.random() > 0.5 ? "Male" : "Female",

    maritalStatus: ["Single", "Married"][Math.floor(Math.random() * 2)],
    children: Math.random() > 0.5 ? "None" : "2",
    typeOfResidence: "Parent’s Apartment",

    educationLevel: "B.Sc",
    employmentStatus: "Employed",
    sectorOfEmployment: "FinTech",
    durationOfEmployment: "2 years",

    officeEmail: user.email.replace("@", "@lendsqr.com"),
    monthlyIncome: "₦200,000 - ₦400,000",
    loanRepayment: "40,000",

    socials: {
      twitter: "@" + user.username,
      facebook: user.username,
      instagram: "@" + user.username,
    },

    guarantor: {
      fullName: "Guarantor " + user.username,
      phoneNumber:
        "080" + Math.floor(10000000 + Math.random() * 90000000),
      email: "guarantor@" + user.username + ".com",
      relationship: "Sister",
    },
  };
};
