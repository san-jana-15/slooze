export type Role = "manager" | "keeper";

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar: string;
}

export interface Product {
  id: string;
  name: string;
  sku: string;
  category: string;
  price: number;
  stock: number;
  unit: string;
  status: "In Stock" | "Low Stock" | "Out of Stock";
  supplier: string;
  createdAt: string;
  updatedAt: string;
}

export interface ActivityEntry {
  id: string;
  product: string;
  action: string;
  user: string;
  time: string;
  status: Product["status"];
}
