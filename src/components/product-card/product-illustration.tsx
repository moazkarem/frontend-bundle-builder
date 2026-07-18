import img1 from "../../assets/images/img1.png";
import img2 from "../../assets/images/img2.png";
import img3 from "../../assets/images/img3.png";
import img4 from "../../assets/images/img4.png";
import img5 from "../../assets/images/img5.png";
import { Product } from "../../types";

export function renderProductIllustration(
  product: Product,
  _variantColor: string | undefined,
  className: string
) {
  let image = img1;

  switch (product.imageType) {
    case "v4":
      image = img1;
      break;

    case "pan":
      image = img2;
      break;

    case "floodlight":
      image = img3;
      break;

    case "doorbell":
      image = img4;
      break;

    case "battery":
      image = img5;
      break;

    default:
      image = img1;
  }

  return (
    <img
      src={image}
      alt={product.title}
      className={className}
      draggable={false}
    />
  );
}