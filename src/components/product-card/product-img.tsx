import { Product } from "../../types";
import { renderProductIllustration } from "./product-illustration";

interface ProductImageProps {
  product: Product;
  activeVariantColor: string | undefined;
}

export const ProductImage: React.FC<ProductImageProps> = ({
  product,
  activeVariantColor,
}) => {
  return renderProductIllustration(
    product,
    activeVariantColor,
    "w-full object-cover",
  );
};
