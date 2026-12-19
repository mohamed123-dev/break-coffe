export const id = "a970167b-13a5-4887-a32a-5b88612d6e4e";
export type Review = {
  id: string;
  rating: number;
  author: string;
  text: string;
  link: string;
};
export const settings = {
  name: "Mozart Coffee",
  address: "Radès, Ben Arous",
  maps: "https://share.google/beschr2QcFWgVDYHY",
  phone: "",
  hours: "",
  instagram: "https://www.instagram.com/mozart_coffee_lounge/",
  demo: true,
};
const cats = [
  "Cafés|Coffee|قهوة",
  "Boissons chaudes|Hot drinks|مشروبات ساخنة",
  "Boissons froides|Cold drinks|مشروبات باردة",
  "Jus et smoothies|Juices & smoothies|عصائر وسموذي",
  "Milkshakes|Milkshakes|ميلك شيك",
  "Petit déjeuner|Breakfast|فطور",
  "Crêpes et gaufres|Crêpes & waffles|كريب ووافل",
  "Desserts|Desserts|حلويات",
  "Snacks|Snacks|وجبات خفيفة",
];
export const categories = cats.map((n, i) => ({
  id: "cat" + i,
  n: n.split("|"),
}));
export type Product = {
  id: string;
  category_id: string;
  n: string[];
  d: string[];
  price: number;
  image: string;
  popular: boolean;
  available: boolean;
  source: boolean;
};
const rows: [number, number | string, number, string, string, boolean?][] = [
  [
    0,
    18,
    4,
    "Express|Espresso|إسبريسو",
    "Café court et intense, fine crema.|Short, bold coffee with a fine crema.|قهوة مركزة مع كريمة رقيقة",
    true,
  ],
  [
    0,
    5,
    7.5,
    "Cappuccino|Cappuccino|كابتشينو",
    "Espresso et mousse de lait veloutée.|Espresso with silky milk foam.|إسبريسو ورغوة حليب ناعمة",
    true,
  ],
  [
    2,
    6,
    8,
    "Café glacé|Iced coffee|قهوة مثلجة",
    "Café sur glace et lait frais.|Coffee over ice with fresh milk.|قهوة مع الثلج والحليب الطازج",
  ],
  [
    3,
    9,
    7,
    "Jus d’orange|Orange juice|عصير برتقال",
    "Oranges fraîchement pressées.|Freshly squeezed oranges.|برتقال معصور طازج",
    true,
  ],
  [
    0,
    4,
    4.2,
    "Américain|Americano|أمريكانو",
    "Espresso allongé à l’eau chaude.|Espresso with hot water.|إسبريسو مع ماء ساخن",
    false,
  ],
  [
    0,
    3,
    4.2,
    "Café crème|White coffee|قهوة بالحليب",
    "Un café doux au lait chaud.|Mellow coffee with warm milk.|قهوة خفيفة مع حليب ساخن",
    false,
  ],
  [
    1,
    7,
    7,
    "Chocolat chaud|Hot chocolate|شوكولاتة ساخنة",
    "Cacao et lait chaud.|Cocoa and warm milk.|كاكاو وحليب ساخن",
  ],
  [
    4,
    "shake",
    12,
    "Milkshake chocolat|Chocolate milkshake|ميلك شيك الشوكولاتة",
    "Glace chocolat et crème fouettée.|Chocolate ice cream and whipped cream.|مثلجات الشوكولاتة وكريمة مخفوقة",
  ],
  [
    5,
    11,
    15,
    "Tartine aux œufs|Egg toast|توست بالبيض",
    "Œufs au plat sur pain grillé.|Fried eggs on toast.|بيض مقلي على خبز محمص",
  ],
  [
    6,
    12,
    13,
    "Gaufre aux fruits|Fruit waffle|وافل بالفواكه",
    "Gaufre dorée et fruits rouges.|Golden waffle with berries.|وافل ذهبي مع توت",
  ],
  [
    7,
    13,
    9,
    "Gâteau chocolat|Chocolate cake|كيكة الشوكولاتة",
    "Génoise et ganache chocolat.|Sponge and chocolate ganache.|كيك وكريمة الشوكولاتة",
  ],
  [
    8,
    14,
    10,
    "Croque fromage|Cheese toastie|توست بالجبن",
    "Pain toasté et fromage fondu.|Toasted bread and melted cheese.|خبز محمص وجبن ذائب",
  ],
  [
    2,
    17,
    11,
    "Frappuccino|Frappuccino|فرابتشينو",
    "Noisette, vanille ou caramel.|Hazelnut, vanilla or caramel.|بندق أو فانيليا أو كراميل",
  ],
  [
    0,
    19,
    4.2,
    "Capucin|Capucin|كابوسان",
    "Café court avec une touche de lait.|Short coffee with a dash of milk.|قهوة قصيرة مع قليل من الحليب",
    false,
  ],
  [
    0,
    "turkish",
    6,
    "Café turc|Turkish coffee|قهوة تركية",
    "Café finement moulu.|Finely ground coffee.|بن مطحون ناعما",
    false,
  ],
  [
    0,
    "syrup",
    2,
    "Supplément arôme|Extra flavour|إضافة نكهة",
    "En complément du café.|Coffee add-on.|إضافة للقهوة",
    false,
  ],
  [
    5,
    21,
    2.5,
    "Croissant|Croissant|كرواسون",
    "À la pièce.|One pastry.|قطعة واحدة",
    false,
  ],
  [
    5,
    "classic",
    9,
    "Classique|Classic|كلاسيكي",
    "Jusqu’à 9 h · Jus, café au choix, croissant ou cake et eau 0,5 L.|Until 9 am · Juice, choice of coffee, croissant or cake and 0.5 L water.|حتى التاسعة · عصير وقهوة حسب الاختيار وكرواسون أو كيك ونصف لتر ماء",
    false,
  ],
  [
    5,
    "continental",
    18,
    "Continental|Continental|كونتيننتال",
    "Jusqu’à 11 h · Café, jus, eau, croissant ou cake, tartine beurre et confiture, omelette au fromage, pain, yaourt, fromages et charcuterie.|Until 11 am · Coffee, juice, water, croissant or cake, toast with butter and jam, cheese omelette, bread, yoghurt, cheeses and cold cuts.|حتى الحادية عشرة · قهوة وعصير وماء وكرواسون أو كيك وخبز بالزبدة والمربى وعجة بالجبن وخبز وياغورت وأجبان ولحوم باردة",
    false,
  ],
  [
    5,
    "duo",
    36,
    "Duo Mozart|Mozart for two|موزارت لشخصين",
    "Jusqu’à 11 h · Pour deux, avec cafés, deux jus et un litre d’eau.|Until 11 am · For two, including coffees, two juices and a litre of water.|حتى الحادية عشرة · لشخصين مع قهوة وعصيرين ولتر ماء",
    false,
  ],
  [
    7,
    "tiramisu",
    14,
    "Tiramisu Nutella|Nutella tiramisu|تيراميسو نوتيلا",
    "Mascarpone, biscuits au café et noisettes grillées.|Mascarpone, coffee-soaked biscuits and roasted hazelnuts.|ماسكاربوني وبسكويت بالقهوة وبندق محمّص",
  ],
  [
    2,
    "mojito",
    10,
    "Mojito fraise|Strawberry mojito|موهيتو فراولة",
    "Fraise, menthe fraîche, citron vert et eau pétillante.|Strawberries, fresh mint, lime and sparkling water.|فراولة ونعناع طازج وليمون أخضر ومياه غازية",
  ],
  [
    6,
    "crepe",
    15,
    "Crêpe choco-fraise|Chocolate strawberry crêpe|كريب بالشوكولاتة والفراولة",
    "Chocolat fondu, fraises et éclats de noisette.|Melted chocolate, strawberries and crushed hazelnuts.|شوكولاتة ذائبة وفراولة وبندق مجروش",
  ],
  [
    3,
    "smoothie",
    11,
    "Smoothie tropical|Tropical smoothie|سموذي استوائي",
    "Mangue et ananas mixés avec de la glace.|Mango and pineapple blended with ice.|مانجو وأناناس مخفوقان مع الثلج",
  ],
];
const catalogue: Product[] = rows.map(
  ([c, img, price, n, d, popular = false], i) => ({
    id: "p" + i,
    n: n.split("|"),
    d: d.split("|"),
    price,
    popular,
    available: i !== 12,
    source: false,
    category_id: "cat" + c,
    image: "/" + img + ".webp",
  }),
);
// Keep existing IDs stable for saved favorites.
const featured = ["p20", "p21", "p22", "p7", "p23"];
export const products = [
  ...featured.map((id) => catalogue.find((p) => p.id === id)!),
  ...catalogue.filter((p) => !featured.includes(p.id)),
];
export const seed = { categories, products, settings };
export type Menu = Omit<typeof seed, "settings"> & {
  settings: typeof settings & { reviews?: Review[] };
};
