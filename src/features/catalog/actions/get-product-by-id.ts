import { tesloApi } from "@/shared/api/tesloApi";
import type { Product } from "@/shared/interfaces/product.interface";

export const getProductById = async (id: string): Promise<Product> => {
  if (!id) throw new Error("ID de producto no proporcionado");

  if (id === "new") {
    return {
      id: "new",
      title: "",
      price: 0,
      description: "",
      slug: "",
      stock: 0,
      sizes: [],
      gender: "camisetas",
      tags: [],
      images: [],
    } as unknown as Product;
  }

  const { data } = await tesloApi.get<Product>(`/products/${id}`);
  const images = data.images.map((image) => {
    if (image.includes("http")) return image;
    return `${import.meta.env.VITE_API_URL}/files/product/${image}`;
  });

  return {
    ...data,
    images,
  };
};
