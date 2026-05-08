export const globalStats = [
  { value: 2800000, label: "Meals Served", suffix: "+", prefix: "" },
  { value: 1200, label: "Volunteer Heroes", suffix: "+", prefix: "" },
  { value: 48, label: "NGO Partners", suffix: "", prefix: "" },
  { value: 340, label: "Tonnes Rescued", suffix: "T+", prefix: "" },
];

export const impactData = [
  { month: "Jan", meals: 42000 },
  { month: "Feb", meals: 58000 },
  { month: "Mar", meals: 71000 },
  { month: "Apr", meals: 89000 },
  { month: "May", meals: 115000 },
  { month: "Jun", meals: 142000 },
  { month: "Jul", meals: 168000 },
  { month: "Aug", meals: 195000 },
  { month: "Sep", meals: 221000 },
  { month: "Oct", meals: 258000 },
  { month: "Nov", meals: 289000 },
  { month: "Dec", meals: 320000 },
];

export const donationImpact: Record<number, string> = {
  250: "feeds 2 children for a week",
  500: "feeds a family for 3 days",
  1000: "rescues 10kg of surplus food",
  2000: "supports 1 volunteer for a month",
  5000: "funds a community kitchen for a day",
  10000: "deploys emergency food kits to 50 families",
};

export const volunteerStories = [
  {
    name: "Aarav Mehta",
    profession: "College Student",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&q=80",
    story: "I started with weekend pickups and stayed because every delivery shows how small actions become real dignity for someone.",
    hours: 180,
    meals: 4200,
  },
  {
    name: "Nisha Rao",
    profession: "Restaurant Owner",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&q=80",
    story: "FoodBridge helped our kitchen turn daily surplus into reliable support for shelters nearby.",
    hours: 95,
    meals: 6800,
  },
  {
    name: "Imran Sheikh",
    profession: "Delivery Partner",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&q=80",
    story: "The routes are organized, the teams are kind, and every shift feels like direct service to the city.",
    hours: 240,
    meals: 9100,
  },
];
