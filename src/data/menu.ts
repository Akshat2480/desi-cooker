import type { MenuCategory } from "@/types/menu";

const images = {
  curry:
    "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=800&q=80",
  dal: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80",
  rice: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80",
  roti: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80",
  thali:
    "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=80",
  snack:
    "https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=800&q=80",
  sandwich:
    "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=800&q=80",
  burger:
    "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80",
  fries:
    "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=80",
  coffee:
    "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=80",
};

export const menuCategories: MenuCategory[] = [
  {
    id: "main-course",
    name: "Main Course",
    items: [
      {
        id: "matar-paneer",
        name: "Matar Paneer",
        price: 190,
        image: images.curry,
        description:
          "Soft paneer and matar simmered in homestyle masala gravy.",
        availability: true,
      },
      {
        id: "shahi-paneer",
        name: "Shahi Paneer",
        price: 250,
        image: images.curry,
        description:
          "Soft paneer in creamy cashew gravy with warm Indian spices.",
        availability: true,
      },
      {
        id: "dal-makhani",
        name: "Dal Makhani",
        price: 180,
        image: images.dal,
        description:
          "Slow-cooked black dal finished with butter, cream, and a dhaba-style tadka.",
        availability: true,
      },
      {
        id: "dal-tadka",
        name: "Dal Tadka",
        price: 170,
        image: images.dal,
        description:
          "Yellow dal topped with a sizzling jeera, garlic, and chilli tadka.",
        availability: true,
      },
      {
        id: "kadhi-pakoda",
        name: "Kadhi Pakoda",
        price: 200,
        image: images.curry,
        description:
          "Tangy dahi kadhi with soft pakodas, like a comforting ghar ka meal.",
        availability: true,
      },
      {
        id: "rajma",
        name: "Rajma",
        price: 190,
        image: images.curry,
        description:
          "Rajma simmered in onion-tomato masala, made for a bowl of rice.",
        availability: true,
      },
      {
        id: "paneer-bhurji",
        name: "Paneer Bhurji",
        price: 250,
        image: images.curry,
        description:
          "Crumbled paneer bhurji cooked with pyaaz, tamatar, and green chilli.",
        availability: true,
      },
      {
        id: "chana-masala",
        name: "Chana Masala",
        price: 210,
        image: images.curry,
        description:
          "Chole simmered in hearty Punjabi masala and full of desi flavour.",
        availability: true,
      },
      {
        id: "saag",
        name: "Saag",
        price: 140,
        image: images.curry,
        description:
          "Seasonal greens slow-cooked with desi masala, just like home.",
        availability: true,
      },
    ],
  },
  {
    id: "breads-rice",
    name: "Breads & Rice",
    items: [
      {
        id: "special-thali",
        name: "Thali",
        price: 130,
        note: "Daily sabji, dal, raita, salad & 4 rotis",
        image: images.thali,
        description:
          "A complete ghar-style meal with daily sabzi, dal, raita, salad, and four rotis.",
        availability: true,
      },
      {
        id: "tawa-roti",
        name: "Tawa Roti",
        price: 12,
        note: "per roti",
        image: images.roti,
        description: "Soft atta roti, freshly cooked on the tawa.",
        availability: true,
      },
      {
        id: "kadhi-rice",
        name: "Kadhi Rice",
        price: 120,
        image: images.rice,
        description:
          "Tangy homestyle kadhi served with a bowl of steamed rice.",
        availability: true,
      },
      {
        id: "rajma-rice",
        name: "Rajma Rice",
        price: 110,
        image: images.rice,
        description: "Punjabi rajma masala served with a bowl of steamed rice.",
        availability: true,
      },
      {
        id: "makki-ki-roti",
        name: "Makki Ki Roti",
        price: 25,
        note: "per roti",
        image: images.roti,
        description: "Rustic makki ki roti, warm and fresh off the tawa.",
        availability: true,
      },
    ],
  },
  {
    id: "snacks",
    name: "Snacks",
    items: [
      {
        id: "raita",
        name: "Raita",
        price: 90,
        image: images.curry,
        description: "Cool dahi raita with a light sprinkle of roasted masala.",
        availability: true,
      },
      {
        id: "gol-gappa",
        name: "Gol Gappa",
        price: 40,
        note: "6 pieces",
        image: images.snack,
        description: "Crisp puris with tangy pani—six bites of proper chaat.",
        availability: true,
      },
      {
        id: "pav-bhaji",
        name: "Pav Bhaji",
        price: 100,
        image: images.snack,
        description:
          "Mumbai-style buttery bhaji with toasted pav and a squeeze of lemon.",
        availability: true,
      },
      {
        id: "paneer-masala-tikka",
        name: "Paneer Masala Tikka",
        price: 300,
        image: images.snack,
        description:
          "Paneer tikka marinated in bold Indian spices and grilled.",
        availability: true,
      },
      {
        id: "mix-pakoda",
        name: "Mix Pakoda",
        price: 100,
        image: images.snack,
        description: "A hot, crunchy mix of pakodas—perfect alongside chai.",
        availability: true,
      },
      {
        id: "paneer-pakoda",
        name: "Paneer Pakoda",
        price: 30,
        note: "per piece",
        image: images.snack,
        description:
          "Paneer dipped in masala besan batter and fried till golden.",
        availability: true,
      },
      {
        id: "chaat-papdi",
        name: "Chaat Papdi",
        price: 80,
        image: images.snack,
        description:
          "Crisp papdi topped with dahi, chutneys, and a sprinkle of chaat masala.",
        availability: true,
      },
      {
        id: "dahi-bhalla",
        name: "Dahi Bhalla",
        price: 80,
        image: images.snack,
        description:
          "Soft bhallas topped with chilled dahi, sweet chutney, and masala.",
        availability: true,
      },
      {
        id: "aloo-tikki",
        name: "Aloo Tikki",
        price: 80,
        image: images.snack,
        description:
          "Golden aloo tikki served with chutneys and a little chaat masala.",
        availability: true,
      },
      {
        id: "sandwich",
        name: "Sandwich",
        price: 70,
        image: images.sandwich,
        description:
          "Toasted veg sandwich with green chutney and desi chaat masala.",
        availability: true,
      },
      {
        id: "tikki-burger",
        name: "Tikki Burger",
        price: 50,
        image: images.burger,
        description: "Aloo tikki burger layered with chutneys and desi masala.",
        availability: true,
      },
      {
        id: "french-fries",
        name: "French Fries",
        price: 100,
        image: images.fries,
        description: "Golden fries dusted with chatpata masala.",
        availability: true,
      },
      {
        id: "cold-coffee",
        name: "Cold Coffee",
        price: 139,
        image: images.coffee,
        description:
          "Chilled, creamy coffee for a cool sip after all that spice.",
        availability: true,
      },
    ],
  },
];
