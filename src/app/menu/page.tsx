import CartFloatingBar from "@/components/CartFloatingBar";
import MenuList from "@/components/MenuList";
import { MenuCategory } from "@/types/menu";
import { Sprout } from "lucide-react";
import Link from "next/link";

const menuCategories: MenuCategory[] = [
  {
    id: "main-course",
    name: "Main Course",
    items: [
      {
        id: "matar-paneer",
        name: "Matar Paneer",
        price: 200,
        image:
          "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=800&q=80",
        description: "Paneer and green peas in a spiced tomato gravy.",
        availability: true,
      },
      {
        id: "shahi-paneer",
        name: "Shahi Paneer",
        price: 250,
        image:
          "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80",
        description: "Soft paneer in a rich, crefr aajao amy cashew gravy.",
        availability: true,
      },
      {
        id: "dal-tadka",
        name: "Dal Tadka",
        price: 160,
        image:
          "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80",
        description: "Yellow lentils finished with a warm spiced tadka.",
        availability: true,
      },
      {
        id: "dal-fry",
        name: "Dal Fry",
        price: 155,
        image:
          "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80",
        description: "Lentils cooked with onion, tomato, ginger, and spices.",
        availability: true,
      },
      {
        id: "tawa-roti",
        name: "Tawa roti",
        price: 10,
        note: "per roti",
        image:
          "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80",
        description: "Fresh whole-wheat roti cooked on the tawa.",
        availability: true,
      },
      {
        id: "veg-pulao",
        name: "Veg Pulao",
        price: 190,
        image:
          "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80",
        description: "Basmati rice cooked with vegetables and spices.",
        availability: true,
      },
      {
        id: "special-thali",
        name: "Thali",
        price: 130,
        note: "Daily sabji, dal, raita, salad & 4 rotis",
        image:
          "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=80",
        description: "Daily sabji, dal, raita, salad, and four rotis.",
        availability: true,
      },
    ],
  },
  {
    id: "snacks",
    name: "Snacks",
    items: [
      {
        id: "desi-burger",
        name: "Desi Burger",
        price: 50,
        image:
          "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80",
        description: "Crispy potato patty with chutneys in a toasted bun.",
        availability: false,
      },
      {
        id: "french-fries",
        name: "French Fries",
        price: 95,
        image:
          "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=80",
        description: "Crispy fries tossed with chatpata masala.",
        availability: true,
      },
      {
        id: "veg-noodles",
        name: "Veg Noodles",
        price: 119,
        image:
          "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=800&q=80",
        description: "Noodles tossed with vegetables, garlic, and sauces.",
        availability: true,
      },
      {
        id: "sandwich",
        name: "Sandwich",
        price: 50,
        image:
          "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=800&q=80",
        description: "Fresh vegetables, chutney, and chaat masala.",
        availability: true,
      },
      {
        id: "paneer-pakoda",
        name: "Paneer Pakoda",
        price: 30,
        note: "per piece",
        image:
          "https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=800&q=80",
        description: "Paneer in spiced gram-flour batter, fried golden.",
        availability: true,
      },
    ],
  },
];

// Keep your existing imports here (Link, Sprout, menuCategories, MenuList, MenuCart)

export default async function MenuPage({ searchParams }: PageProps<"/menu">) {
  const { category } = await searchParams;
  const activeCategoryId = category ?? "main-course";

  const activeCategory = menuCategories.find(
    (category) => category.id === activeCategoryId,
  );

  return (
    <main className="flex-1 bg-background px-5 pb-28 text-secondary-800 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <section className="flex flex-col gap-5 border-b border-secondary-200 py-9 sm:flex-row sm:items-end sm:justify-between sm:gap-8 sm:py-12">
          <div>
            <p className="inline-flex max-w-full items-center gap-2 rounded-full border border-secondary-200 bg-secondary-50 px-3 py-1.5 text-[0.65rem] font-bold tracking-[0.12em] text-secondary-700 sm:gap-2.5 sm:px-4 sm:py-2 sm:text-xs sm:tracking-[0.18em]">
              <Sprout aria-hidden="true" size={16} className="shrink-0" />
              PURE VEGETARIAN · HOMEMADE
            </p>
            <h1 className="mt-3 font-oswald text-4xl font-bold tracking-tight text-secondary-900 sm:text-5xl lg:text-6xl">
              A little taste of home
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-6 text-secondary-600 sm:text-base">
              Fresh vegetarian favourites, made daily.
            </p>
          </div>

          <p className="shrink-0 text-sm font-medium text-secondary-600">
            Dine-in · Delivery · Pickup
          </p>
        </section>

        <div className="py-8">
          <section aria-labelledby="menu-heading" className="min-w-0">
            <div className="mb-5 flex flex-wrap items-end justify-between gap-3 sm:mb-6">
              <h2
                id="menu-heading"
                className="font-oswald text-3xl font-bold text-secondary-900 sm:text-4xl"
              >
                Menu
              </h2>
            </div>

            <nav
              aria-label="Menu categories"
              className="mb-6 flex gap-1 overflow-x-auto border-b border-secondary-200 sm:mb-8"
            >
              {menuCategories.map((category) => {
                const isActive = activeCategoryId === category.id;

                return (
                  <Link
                    key={category.id}
                    href={`/menu?category=${category.id}`}
                    aria-current={isActive ? "page" : undefined}
                    className={`shrink-0 border-b-2 px-3 py-3 text-sm font-medium transition-colors sm:px-4 ${
                      isActive
                        ? "border-primary-600 text-secondary-900"
                        : "border-transparent text-secondary-600 hover:text-secondary-900"
                    }`}
                  >
                    {category.name}
                  </Link>
                );
              })}
            </nav>

            {activeCategory && <MenuList activeCategory={activeCategory} />}
          </section>
        </div>

        <CartFloatingBar />

        <section className="mt-10 flex flex-col gap-2 border-t border-secondary-200 pt-6 text-sm sm:flex-row sm:items-center sm:justify-between sm:gap-6">
          <p className="font-semibold text-secondary-900">
            Visit or order with us
          </p>
          <p className="text-secondary-600">
            Near Libra, Khanna · Open 10 AM–8 PM · +91 76963 34223
          </p>
        </section>
      </div>
    </main>
  );
}
