type OrderBase = {
  items: { id: string; quantity: number }[];
  name: string;
  phone: string;
  notes: string;
  paymentType: "pay-in-person";
};

export type Order =
  | (OrderBase & {
      orderType: "delivery";
      address: string;
      landmark?: string;
    })
  | (OrderBase & {
      orderType: "pickup";
      pickupTime: string;
    })
  | (OrderBase & {
      orderType: "dine-in";
      guests: number;
      arrivalTime: string;
    });
