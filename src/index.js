import React from "react";
import ReactDOM from "react-dom/client";
import { GrowthBookProvider } from "@growthbook/growthbook-react";
import { GrowthBook } from "@growthbook/growthbook";
import {
  autoAttributesPlugin,
  growthbookTrackingPlugin,
} from "@growthbook/growthbook/plugins";
import App from "./App";

// 1) Create GrowthBook instance
const gb = new GrowthBook({
  apiHost: "https://cdn.growthbook.io",          // standard CDN host
  clientKey: "sdk-Mxb7dpzLWqur10J",             // from SDK Connections
  enableDevMode: true,                           // optional, useful for local debugging
  plugins: [
    autoAttributesPlugin(),                      // optional - adds browser/session attributes
    growthbookTrackingPlugin(),                  // sends exposures + feature usage to Managed Warehouse
  ],
});

// 2) Initialize (downloads features + experiments)
gb.init({
  streaming: true,                               // optional; enables streaming updates
});

// 3) Set initial user attributes (we'll override via UI in tests)
gb.setAttributes({
  id: "test-user-5",
  user_id: "test-user-5",
  cookie_id: "test-user-5",// hash attribute used by experiment rule
});

// 4) Render app
const root = ReactDOM.createRoot(
  document.getElementById("root")
);

root.render(
  <React.StrictMode>
    <GrowthBookProvider growthbook={gb}>
      <App />
    </GrowthBookProvider>
  </React.StrictMode>
);