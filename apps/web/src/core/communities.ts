export interface Community {
  id: string;
  name: string;
  description: string;
  location: string;
  members: number;
  category: string;
}

export const communities: Community[] = [
  {
    id: "web-developers",
    name: "Web Developers Community",
    description: "A community for learning and building web applications.",
    location: "Online",
    members: 120,
    category: "Technology",
  },
  {
    id: "youth-leaders",
    name: "Youth Leaders Network",
    description: "Connecting young people through leadership.",
    location: "Kenya",
    members: 85,
    category: "Leadership",
  },
  {
    id: "women-empowerment",
    name: "Women Empowerment Community",
    description: "Supporting women through advocacy and education.",
    location: "East Africa",
    members: 200,
    category: "Social Impact",
  },
];
