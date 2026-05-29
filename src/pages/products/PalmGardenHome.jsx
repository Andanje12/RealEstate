import ProductPageLayout from "../../components/ProductPageLayout.jsx";
import { houses } from "../../data/houses.js";

function PalmGardenHome() {
  return <ProductPageLayout house={houses[1]} />;
}

export default PalmGardenHome;
