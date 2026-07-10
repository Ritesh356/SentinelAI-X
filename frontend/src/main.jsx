import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import { SimulationProvider } from "./context/SimulationContext";
import App from "./App";
import "./index.css";
import { store } from "./store/store";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Provider store={store}>
      <SimulationProvider>
        <App />
      </SimulationProvider>
    </Provider>
  </React.StrictMode>,
);