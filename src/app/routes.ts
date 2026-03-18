import { createBrowserRouter } from "react-router";
import { Home } from "./pages/Home";
import { Products } from "./pages/Products";
import { AboutUs } from "./pages/AboutUs";
import { Acquiring } from "./pages/Acquiring";
import { Payout } from "./pages/Payout";
import { RiskManagement } from "./pages/RiskManagement";
import { CryptoPayment } from "./pages/CryptoPayment";
import { Complaints } from "./pages/Complaints";
import { HelpCenter } from "./pages/HelpCenter";

export const router = createBrowserRouter([
  { path: "/", Component: Home },
  { path: "/products", Component: Products },
  { path: "/products/acquiring", Component: Acquiring },
  { path: "/products/payout", Component: Payout },
  { path: "/products/risk-management", Component: RiskManagement },
  { path: "/products/crypto-payment", Component: CryptoPayment },
  { path: "/support/complaints", Component: Complaints },
  { path: "/support/help-center", Component: HelpCenter },
  { path: "/about", Component: AboutUs },
]);
