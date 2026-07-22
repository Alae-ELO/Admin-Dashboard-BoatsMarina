export interface Boat {
  id: number;
  name: string;
  description: string | null;
  capacity: number;
  dimensions: string | null;
  price: number;
  imageUrl: string | null;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Client {
  id: number;
  fullName: string;
  phone: string;
  email: string | null;
  contactMethod: string;
  createdAt: string;
  updatedAt: string;
}

export interface Booking {
  id: number;
  startdate: string;
  enddate: string;
  peopleCount: number;
  durationHours: number;
  status: 'NEW' | 'PENDING' | 'CONFIRMED' | 'CANCELLED';
  boatId: number;
  clientId: number;
  createdAt: string;
  updatedAt: string;
}

export const mockBoats: Boat[] = [
  {
    id: 1,
    name: "Oceanis 46.1",
    description: "Elegant and spacious sailing yacht, perfect for island hopping and coastal cruises.",
    capacity: 10,
    dimensions: "48ft x 14.8ft",
    price: 450,
    imageUrl: "https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB5YWNodCUyMG9yJTIwbW90b3Jib2F0fGVufDB8fHx8MTc4NDczMzYwOHww&ixlib=rb-4.1.0&q=85",
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 2,
    name: "Lagoon 450 F",
    description: "The ultimate catamaran experience. Stable, luxurious, and built for large groups.",
    capacity: 12,
    dimensions: "45ft x 25.9ft",
    price: 650,
    imageUrl: "https://images.unsplash.com/photo-1571328532572-cb7899a8be7e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwxfHxzbGVlayUyMG1vZGVybiUyMGNhdGFtYXJhbiUyMHByb2ZpbGVkJTIwYWdhaW5zdCUyMHN1bnNldHxlbnwwfHx8fDE3ODQ3MzQwOTd8MA&ixlib=rb-4.1.0&q=85",
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 3,
    name: "Sunseeker Predator 50",
    description: "Speed meets sophistication. A high-performance sport cruiser for the fast-paced traveler.",
    capacity: 8,
    dimensions: "50ft x 14.4ft",
    price: 800,
    imageUrl: "https://images.unsplash.com/photo-1605281317010-fe5ffe798166?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB5YWNodCUyMG9yJTIwbW90b3Jib2F0fGVufDB8fHx8MTc4NDczMzYwOHww&ixlib=rb-4.1.0&q=85",
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 4,
    name: "Bavaria C45",
    description: "Modern German engineering on the water. Versatile and extremely easy to handle.",
    capacity: 9,
    dimensions: "45ft x 14.9ft",
    price: 400,
    imageUrl: "https://images.unsplash.com/photo-1678122878190-b8a567929f6d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB5YWNodCUyMG9yJTIwbW90b3Jib2F0fGVufDB8fHx8MTc4NDczMzYwOHww&ixlib=rb-4.1.0&q=85",
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
];
