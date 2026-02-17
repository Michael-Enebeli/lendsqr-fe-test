# 🚀 Lendsqr Users Dashboard

A frontend implementation of a User Management Dashboard built with **React, TypeScript and SCSS**, following the Lendsqr Figma design and requirements.

---

## 📌 Project Overview

This application simulates a user management system that allows admins to:

- View a list of 500 users from a mock API  
- Filter and search users  
- View detailed information about each user  
- Blacklist or activate users  
- Navigate between dashboard and user details  
- Persist selected user data using LocalStorage  

The project focuses on clean architecture, reusable components, and responsiveness.

---

## 🧩 Features

### 🔐 Authentication
- Login page with form validation  
- Redirects authenticated users to dashboard  

### 👥 Users Dashboard
- Fetches **500 user records** from mock API  
- Displays users in a table with:
  - Organization  
  - Username  
  - Email  
  - Phone number  
  - Date joined  
  - Status  

### 🔍 Filtering System
- Filter users by:
  - Organization  
  - Username  
  - Email  
  - Date  
  - Phone number  
  - Status  
- Reset filter functionality  

### 📄 Pagination
- Dynamic page size selection  
- Navigate between pages  
- Mobile-friendly pagination layout  

### ⚙️ User Actions Menu
Each user row has an action menu:

- View User  
- Blacklist User  
- Activate User  

The menu opens relative to the clicked icon for better UX.

### 👤 User Details Page
Displays full user profile including:

- Personal Information  
- Education & Employment  
- Socials  
- Guarantor  

Extra details are intelligently generated and stored in **LocalStorage**.

### 📱 Responsive Design
- Mobile-first layout  
- Horizontal scroll for tabs on small screens  
- Desktop layout optimized from 1024px  

---

## 🧪 Testing

This project includes **end-to-end testing using Cypress**, covering both **positive (happy path)** and **negative (error/edge case)** scenarios as required.

### 🔧 Testing Tool
- Cypress (E2E Testing)

### ✅ Positive Scenario Tests

The following successful user flows are tested:

- User logs in with valid credentials and is redirected to the dashboard
- Clicking "View User" navigates to the User Details page
- User details render correctly from LocalStorage

### ❌ Negative Scenario Tests

The following error and edge cases are tested:

- Login form shows validation errors when fields are empty
- Accessing User Details without a selected user redirects to dashboard
- Empty or missing LocalStorage data is handled gracefully

---

## 🛠 Tech Stack

- React  
- TypeScript  
- React Router  
- SCSS  
- React Icons  
- LocalStorage  
- Mock API  

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/michael-enebeli/lendsqr-fe-test.git
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run the app

```bash
npm run dev
```

Open in browser:

```
http://localhost:5173
```

---

## 🔗 API

Users are loaded from a mock API containing 500 records.

Example structure:

```json
{
  "username": "Grace Effiom",
  "email": "grace@gmail.com",
  "phone": "07060780922",
  "organization": "Lendsqr"
}
```

---

## 💾 Data Persistence

When a user clicks **View User**:

```js
localStorage.setItem("selectedUser", JSON.stringify(user));
```

The User Details page retrieves this and generates additional info such as:

- BVN  
- Salary  
- Bank details  
- Guarantor information  
- Employment data  

---

## 🧠 Key Implementations

### Dynamic User Details Generator

Extra details are created dynamically to match the Figma design:

- Random salary ranges  
- Tier stars  
- Bank account & bank name  
- Realistic guarantor from predefined list  

### Smart Actions Menu

The three-dots menu uses element positioning so it appears beside the clicked user instead of a fixed location.

---

## 🚧 Limitations

- No real backend authentication  
- Blacklist/Activate actions are UI simulations  
- Clearing LocalStorage resets generated details  

---

## 🌟 Future Improvements

- Connect to real backend  
- Add global search  
- Persist blacklist status  
- Improve accessibility  

---

## 👨‍💻 Author

**Michael Enebeli**

- Portfolio: https://www.michaelenebeli.com.ng  
- GitHub: https://github.com/michael-enebeli  

---

## 📜 License

This project was built for assessment purposes and is free to use.
