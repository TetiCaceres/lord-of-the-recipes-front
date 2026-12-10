export interface Category {
  id: string;
  name: string;
}

export interface Area {
  id: string;
  name: string;
}

export interface Ingredient {
  id: string;
  name: string | null;
  description: string | null;
  img: string | null;
}
