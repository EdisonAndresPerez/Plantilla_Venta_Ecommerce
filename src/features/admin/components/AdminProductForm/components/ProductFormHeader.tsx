import { Button } from "@/shared/components/ui/button";
import { SaveAll, X } from "lucide-react";

interface ProductFormHeaderProps {
  title: string;
  subTitle: string;
  isPending: boolean;
  onCancel: () => void;
}

const ProductFormHeader = ({
  title,
  subTitle,
  isPending,
  onCancel,
}: ProductFormHeaderProps) => {

  return (
    <>
      <div className="flex justify-between items-center">
        <div>
          <h1 className="font-mono text-2xl font-bold uppercase tracking-wider text-foreground sm:text-3xl">
            {title}
          </h1>
          <p className="mt-1 font-mono text-sm text-muted-foreground">
            {subTitle}
          </p>
        </div>
        <div className="flex justify-end mb-10 gap-4">
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
            disabled={isPending}
          >
            <X className="w-4 h-4 mr-2" />
            Cancelar
          </Button>

          <Button type="submit" disabled={isPending}>
            <SaveAll className="w-4 h-4 mr-2" />
            {isPending ? "Guardando..." : "Guardar cambios"}
          </Button>
        </div>
      </div>
    </>
  );
};

export default ProductFormHeader;
