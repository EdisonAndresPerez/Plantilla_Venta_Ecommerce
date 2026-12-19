import { Navigate, useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import { useProduct } from "@/features/admin/hooks/useProduct";
import { Loading } from "@/shared/components/Loading";
import { AdminProductForm } from "@/features/admin/components/AdminProductForm/AdminProductForm";
import type { Product } from "@/shared/interfaces/product.interface";

export const AdminProductFormPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { isLoading, isError, data: product, mutation } = useProduct(id || "");
  //console.log({isLoading, product});


  const title = id === "new" ? "Nuevo producto" : "Editar producto";
  const subtitle = id === "new"
    ? "Aquí puedes crear un nuevo producto."
    : "Aquí puedes editar el producto.";

  const handleSubmit = async (productLike: Partial<Product>  & { files?: File[] }) => {
    console.log("Producto a guardar:", productLike);
    await mutation.mutateAsync(productLike, {  
      onSuccess: (data) => {
        toast.success("Producto guardado correctamente", {
          position: "bottom-center",
        });
        navigate(`/admin/products/${data.id}`);
      },
      onError: (error) => {
        console.error("Error al guardar producto:", error);
        toast.error("Error al guardar el producto", {
          position: "bottom-center",
        });
      },
    });
  };

  if (isError) {
    return <Navigate to="/admin/products" />;
  }

  if (isLoading) {
    return <Loading />;
  }

  if (!product) {
    return <Navigate to="/admin/products" />;
  }

  return (
    <AdminProductForm
      title={title}
      subTitle={subtitle}
      product={product}
      onSubmit={handleSubmit}
      isPending={mutation.isPending}
    />
  );
};
