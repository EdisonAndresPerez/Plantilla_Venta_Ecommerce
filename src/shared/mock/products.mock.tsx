// Import all product images
import blackTshirt from "@/shared/assets/blackTshirt.png";
import whiteHoodie from "@/shared/assets/product-white-hoodie.jpg";
import greySweatshirt from "@/shared/assets/product-grey-sweatshirt.jpg";
import blackJacket from "@/shared/assets/product-black-jacket.jpg";
import whiteCap from "@/shared/assets/product-white-cap.jpg";
import blackBackpack from "@/shared/assets/product-black-backpack.jpg";
import gorra from "@/shared/assets/gorra.png";
import mochila from "@/shared/assets/mochila.png";


export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  description: string;
  sizes: string[];
  colors: string[];
}

export const products: Product[] = [
  {
    id: "1",
    name: "Camiseta Tesla Negro",
    price: 35,
    image: blackTshirt,
    category: "Camisetas",
    description: "Camiseta de algodón premium con diseño minimalista inspirado en Tesla.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Negro", "Blanco", "Gris"]
  },
  {
    id: "2",
    name: "Sudadera Tesla Blanca",
    price: 85,
    image: whiteHoodie,
    category: "Sudaderas",
    description: "Sudadera con capucha de alta calidad con logo Tesla bordado.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Blanco", "Negro", "Gris"]
  },
  {
    id: "3",
    name: "Sudadera Tesla Gris",
    price: 75,
    image: greySweatshirt,
    category: "Sudaderas",
    description: "Sudadera clásica sin capucha con corte moderno y cómodo.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Gris", "Negro", "Azul Marino"]
  },
  {
    id: "4",
    name: "Chaqueta Tesla Negro",
    price: 150,
    image: blackJacket,
    category: "Chaquetas",
    description: "Chaqueta técnica resistente al agua con diseño elegante.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Negro", "Gris Oscuro"]
  },
  {
    id: "5",
    name: "Gorra Tesla Blanca",
    price: 25,
    image: whiteCap,
    category: "Accesorios",
    description: "Gorra ajustable con logo Tesla bordado en alta calidad.",
    sizes: ["Único"],
    colors: ["Blanco", "Negro", "Gris"]
  },
  {
    id: "6",
    name: "Mochila Tesla Negro",
    price: 120,
    image: blackBackpack,
    category: "Accesorios",
    description: "Mochila minimalista con compartimentos organizados y diseño ergonómico.",
    sizes: ["Único"],
    colors: ["Negro", "Gris"]
  },

  {
    id: "7",
    name: "Sudadera Tesla Negro",
    price: 85,
    image: whiteHoodie,
    category: "Sudaderas",
    description: "Sudadera negra con capucha y bolsillo frontal tipo canguro.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Negro", "Gris", "Azul Marino"]
  },
  {
    id: "8",
    name: "Gorra BunkerShop beige",
    price: 85,
    image: gorra,
    category: "Accesorios",
    description: "Gorra de alta calidad.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Blanco", "Negro", "Gris", "Beige"]
  },
   {
    id: "9",
    name: "Mochila BunkerShop negra",
    price: 120,
    image: mochila,
    category: "Accesorios",
    description: "Mochila de alta calidad.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Blanco", "Negro", "Gris", "Beige"]
  },
];