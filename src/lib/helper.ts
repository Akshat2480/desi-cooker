import { menuCategories } from "@/data/menu";
import { MenuItem } from "@/types/menu";

const menuItems: MenuItem[] = [];
menuCategories.forEach((menuCategory) =>
  menuCategory.items.forEach((menuItem) => menuItems.push(menuItem)),
);

export const getPrice = (itemId: string): number | undefined => {
  const price = menuItems.find((menuItem) => menuItem.id === itemId)?.price;

  return price;
};
