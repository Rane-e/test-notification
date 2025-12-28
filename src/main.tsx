import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

import { NotificationsProvider } from "./components/notifications";
import ListOfInfoPanels from "./components/ListOfInfoPanels";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <NotificationsProvider>
      <App />
      <ListOfInfoPanels />
    </NotificationsProvider>
  </React.StrictMode>
);
