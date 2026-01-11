import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { Provider } from "react-redux";
import { store } from "./store";
import Counter from "./Counter";
import Products from "./Products";
import ProductDetails from "./ProductDetails";
import ResetApp from "./ResetApp";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <div className="container text-center mt-5">
        <ResetApp />
        <Counter />
        <Products />
        <ProductDetails />
      </div>
    </Provider>
  </StrictMode>
);
