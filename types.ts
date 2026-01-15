
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  category: string;
}

export interface User {
  username: string;
  role: 'admin' | 'user';
}

export interface CustomRosary {
  material: string;
  beadCount: number;
  threadColor: string;
  extraNotes: string;
}
