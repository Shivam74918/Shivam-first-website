import lollipop from "@/assets/dish-lollipop.jpg";
import tikka from "@/assets/dish-tikka.jpg";
import mojito from "@/assets/dish-mojito.jpg";
import gulab from "@/assets/dish-gulab.jpg";
import paneer from "@/assets/dish-paneer.jpg";
import sizzler from "@/assets/dish-sizzler.jpg";

export type Dish = {
  name: string;
  desc: string;
  price: number;
  image?: string;
  tag?: "Signature" | "Chef's Pick" | "Popular" | "New";
};

export type Category = {
  id: string;
  label: string;
  blurb: string;
  items: Dish[];
};

export const featured: Dish[] = [
  { name: "Chicken Lolly Pop", desc: "Crispy frenched drumsticks glazed in our house schezwan reduction.", price: 480, image: lollipop, tag: "Signature" },
  { name: "Tandoori Chicken Tikka", desc: "Charcoal-smoked chunks marinated in hung curd and Kashmiri chillies.", price: 520, image: tikka, tag: "Chef's Pick" },
  { name: "Garden Mojito", desc: "Muddled mint, fresh lime and a whisper of cane sugar — the breeze in a glass.", price: 320, image: mojito, tag: "Popular" },
  { name: "Kesari Gulab Jamun", desc: "Warm milk dumplings, saffron syrup, rose petals and a touch of cardamom.", price: 250, image: gulab, tag: "New" },
];

export const menu: Category[] = [
  {
    id: "appetizers",
    label: "Appetizers",
    blurb: "Small bites to open the evening.",
    items: [
      { name: "Chicken Lolly Pop", desc: "House schezwan glaze, sesame, scallions.", price: 480, image: lollipop, tag: "Signature" },
      { name: "Paneer Tikka Achari", desc: "Pickled-spice cottage cheese, mint chutney.", price: 380, image: paneer },
      { name: "Stuffed Mushrooms", desc: "Roasted button mushrooms, herbed cheese, truffle oil.", price: 360 },
      { name: "Fish Finger", desc: "Beer-battered bekti, lemon aioli.", price: 420 },
      { name: "Magadhi Veg Platter", desc: "A regional sampler — paneer, mushroom, broccoli, corn.", price: 540 },
    ],
  },
  {
    id: "mains",
    label: "Main Course",
    blurb: "Slow-cooked classics and signature grills.",
    items: [
      { name: "Chicken Rara", desc: "Twice-cooked chicken in a deep onion-tomato masala.", price: 540 },
      { name: "Classic Vindaloo", desc: "Goan heritage, fiery and tangy, served with steamed rice.", price: 580 },
      { name: "Dal Vrihi", desc: "Slow-simmered black lentils, cream, kasuri methi.", price: 380, tag: "Signature" },
      { name: "Cottage Cheese Sizzler", desc: "Hot iron platter, sautéed vegetables, herb butter.", price: 520, image: sizzler },
      { name: "Veg Sizzler", desc: "Seasonal vegetables, brown rice, peppercorn jus.", price: 480 },
    ],
  },
  {
    id: "tandoor",
    label: "From the Tandoor",
    blurb: "Wood-fired, char-kissed and smoke-laced.",
    items: [
      { name: "Tandoori Prawns Hariyali", desc: "Mint, coriander, green chilli marinade.", price: 880, tag: "Chef's Pick" },
      { name: "Murgh Malai Tikka", desc: "Cream cheese, white pepper, cashew.", price: 540, image: tikka },
      { name: "Peshawari Chicken", desc: "Yoghurt, browned onion, garam masala.", price: 520 },
      { name: "Pahadi Tikka", desc: "Hill-spice marinade, mint, lemon.", price: 540 },
    ],
  },
  {
    id: "desserts",
    label: "Desserts",
    blurb: "A sweet farewell.",
    items: [
      { name: "Kesari Gulab Jamun", desc: "Saffron, rose, cardamom.", price: 250, image: gulab, tag: "Signature" },
      { name: "Phirni", desc: "Slow-cooked rice pudding, pistachio.", price: 220 },
      { name: "Chocolate Fondant", desc: "Molten centre, vanilla bean ice cream.", price: 320 },
    ],
  },
  {
    id: "drinks",
    label: "Mocktails & Cocktails",
    blurb: "Crafted by the bar, served on the deck.",
    items: [
      { name: "Garden Mojito", desc: "Mint, lime, cane sugar, soda.", price: 320, image: mojito, tag: "Popular" },
      { name: "Skyline Spritz", desc: "Elderflower, citrus, sparkling.", price: 380 },
      { name: "Midnight Berry", desc: "Blueberry, basil, tonic.", price: 360 },
      { name: "Skydeck Sour", desc: "Whiskey, honey, lemon, egg white.", price: 520 },
    ],
  },
];
