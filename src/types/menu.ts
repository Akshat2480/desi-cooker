export type MenuItem = {
  id: string;
  name: string;
  price: number;
  image: string;
  description: string;
  availability: boolean;
  note?: string;
};

export type MenuCategory = {
  id: string;
  name: string;
  items: MenuItem[];
};
