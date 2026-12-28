import { MenuItem } from "./menu";

export type CartItem = MenuItem & {
  quantity: number;
};
