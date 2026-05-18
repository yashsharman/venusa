import bitesImage from "../assets/images/Hero.jpg";
import founderImage from "../assets/images/founder.jpg";
import lollies from "../assets/images/Hero.jpg";
import logoImage from "../assets/images/logo.jpg";
import bbBar from "../assets/images/BB_bar.jpg";
import chocoPie from "../assets/images/chocoPie.jpg";
import hamper from "../assets/images/hamper.jpg";

export { lollies, founderImage, logoImage, bbBar, chocoPie, hamper };

export const navLinks = [
  { label: "Home", to: "/" },
  { label: "Shop", to: "/shop" },
  { label: "Valentine's", to: "/shop" },
];

export const heroTicker = [
  "Dreamy Milk Bars",
  "Freshly Crafted",
  "Gift-Worthy Bites",
  "Dreamy Milk Bars",
  "Freshly Crafted",
  "Gift-Worthy Bites",
];

export const reviewTicker = [
  "Real People. Real Reviews.",
  "Real People. Real Reviews.",
  "Real People. Real Reviews.",
  "Real People. Real Reviews.",
];

export const products = [
  {
    name: "Lollies",
    price: "Rs. 990.00",
    oldPrice: "Rs. 1,290.00",
    image: lollies,
    imagePosition: "50% 40%",
    imageScale: 1.48,
    badge: "Sale",
  },
  {
    name: "Blueberry Bar",
    price: "Rs. 490.00",
    oldPrice: "Rs. 590.00",
    image: bbBar,
    imagePosition: "50% center",
    imageScale: 1.44,
    badge: "Sale",
  },

  {
    name: "Choco Pie",
    price: "Rs. 590.00",
    oldPrice: "Rs. 699.00",
    image: chocoPie,
    imagePosition: "18% center",
    imageScale: 1.44,
    badge: "Sale",
  },
  {
    name: "Hamper",
    price: "Rs. 1,250.00",
    oldPrice: "Rs. 1,499.00",
    image: hamper,
    imagePosition: "50% center",
    imageScale: 1.02,
    badge: "Sale",
  },
];

export const policies = [
  "About Us",
  "Contact Us",
  "Privacy Policy",
  "Refund & Cancellation Policy",
  "Shipping & Delivery Policy",
  "Terms & Conditions",
];

export const review = {
  quote:
    '"Totally loved the chocolate, the finish, and how premium the whole box felt. Coming back for gifting."',
  author: "Ishita",
};
