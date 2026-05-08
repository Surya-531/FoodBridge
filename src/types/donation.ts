export interface Donation {
  amount: number;
  type: "one-time" | "monthly";
  name: string;
  email: string;
}
