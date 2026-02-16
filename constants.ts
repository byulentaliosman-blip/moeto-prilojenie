import { NavItem, Product, GalleryItem } from "./types";

export const NAV_ITEMS: NavItem[] = [
  { id: "home", label: { bg: "Начало", en: "Home" } },
  { id: "about", label: { bg: "За Били", en: "About Bili" } },
  { id: "products", label: { bg: "Продукти", en: "Products" } },
  { id: "gallery", label: { bg: "Галерия", en: "Gallery" } },
  { id: "contact", label: { bg: "Контакти", en: "Contact" } },
];

export const PRODUCTS: Product[] = [
  {
    id: "p1",
    name: { bg: "Акациев Мед", en: "Acacia Honey" },
    price: 0.0,
    description: {
      bg: "Чист, прозрачен и нежен мед от акациевите гори на Лудогорието.",
      en: "Pure, clear, and delicate honey from the acacia forests of Ludogorie.",
    },
    image: "/images/In Stock.jpg",
    stock: "In Stock",
    stockLabel: { bg: "В наличност", en: "In Stock" },
  },
  {
    id: "p2",
    name: { bg: "Манов Мед", en: "Honeydew Honey" },
    price: 0.0,
    description: {
      bg: "Тъмен, богат на минерали мед, събран от дъбовите гори.",
      en: "Dark, mineral-rich honey collected from oak forests.",
    },
    image: "/images/Limited.jpg",
    stock: "Limited",
    stockLabel: { bg: "Ограничено количество", en: "Limited Stock" },
  },
  {
    id: "p3",
    name: { bg: "Билков Мед", en: "Wildflower Honey" },
    price: 0.0,
    description: {
      bg: "Букет от аромати на дивите билки на Североизточна България.",
      en: "A bouquet of aromas from the wild herbs of Northeast Bulgaria.",
    },
    image: "/images/In Stock (2).jpg",
    stock: "In Stock (2)",
    stockLabel: { bg: "В наличност", en: "In Stock" },
  },
  {
    id: "p4",
    name: { bg: "Пчелен Прашец", en: "Bee Pollen" },
    price: 0.0,
    description: {
      bg: "Естествен суперхрана за имунитет и енергия.",
      en: "Natural superfood for immunity and energy.",
    },
    image: "/images/In Stock3.jpg",
    stock: "In Stock3",
    stockLabel: { bg: "В наличност", en: "In Stock" },
  },
];

export const GALLERY_IMAGES: GalleryItem[] = [
  {
    id: 1,
    url: "/videos/1.mp4",
    title: { bg: "Пчелното семейство", en: "The Bee Colony" },
  },
  {
    id: 2,
    url: "/videos/2.mp4",
    title: { bg: "Кошерите през лятото", en: "Beehives in Summer" },
  },
  {
    id: 3,
    url: "/videos/3.mp4",
    title: { bg: "Процес на събиране", en: "Harvesting Process" },
  },
  {
    id: 4,
    url: "/videos/4.mp4",
    title: { bg: "Разцъфнала акация", en: "Blooming Acacia" },
  },
  {
    id: 5,
    url: "/videos/5.mp4",
    title: { bg: "Златният мед", en: "Golden Honey" },
  },
  {
    id: 6,
    url: "/videos/6.mp4",
    title: { bg: "Грижа за пчелите", en: "Bee Care" },
  },
];
