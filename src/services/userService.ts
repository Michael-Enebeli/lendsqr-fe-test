import axios from "axios";
// REMOVE this line ↓
// import { User } from "../types/user";

export type User = {
  organization: string;
  username: string;
  email: string;
  phone: string;
  dateJoined: string;
  status: "Active" | "Inactive" | "Pending" | "Blacklisted";
};

const API_URL = "https://mocki.io/v1/39a5212c-e708-445f-9f95-8bc1867b1e02";

export const getUsers = async (): Promise<User[]> => {
  const response = await axios.get(API_URL);
  return response.data;
};
