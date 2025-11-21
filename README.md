# GrowthBook A/B Testing & Feature Flags Guide

This document explains how to set up Feature Flags, Rules, Experiments, Managed Data Warehouse, Fact Tables, and SQL Explorer in GrowthBook.

---

## 1. Introduction

GrowthBook allows you to run A/B tests, manage feature flags, and log events to a data warehouse. This guide covers the complete workflow from feature flag creation to experiment analysis.

---

## 2. Feature Flags

Feature Flags allow you to toggle features ON/OFF or assign different variations to users.

### 2.1 Creating a Feature Flag

1. Go to **Features** in GrowthBook
2. Click **Create Feature**
3. Provide:
   - **Feature Key** (example: `new-ui-feature`)
   - **Default Value** (true, false, string, number, JSON)
4. Save

### 2.2 Adding Rules to a Feature

Rules override the default value and allow targeted rollouts.

**Types of rules:**
- **Force Rule** → force specific value for certain users
- **Rollout Rule** → rollout feature % to users
- **Experiment Rule** → attach the feature to an A/B test

> **Note:** Rules are evaluated top→bottom. First matched rule overrides the default value.

### 2.3 Attaching Feature to an Experiment

1. Open your feature
2. Click **Add Rule** → **A/B Experiment**
3. Set:
   - **Tracking key** (unique string)
   - **Variations** (e.g., true/false or UI A/UI B)
   - **Coverage %**
   - **Hash attribute** (id, user_id, etc.)
4. Save to link feature with experiment

---

## 3. Rules Explained (Control & Variant UI)

Rules manage how users experience different versions of your feature.

### 3.1 Control and Variant

- **Control** → old UI
- **Variant** → new UI

**Example usage in React:**

```javascript
import { useFeatureValue } from "@growthbook/growthbook-react";

function MyComponent() {
  const showNewUI = useFeatureValue("new-ui-feature", false);
  
  return (
    <div>
      {showNewUI ? <NewUI /> : <OldUI />}
    </div>
  );
}
```

---

## 4. Managed Data Warehouse

GrowthBook can automatically store your experiment and event data.

**Link:** [https://app.growthbook.io/data-sources](https://app.growthbook.io/data-sources)

### Features:
- No SQL required initially
- Auto-creates event tables
- Logs experiment exposures
- Tracks custom events from your app

---

## 5. Tracking Plugin

### 5.1 Setting up `growthbookTrackingPlugin`

```javascript
import { GrowthBook } from "@growthbook/growthbook";
import { autoAttributesPlugin, growthbookTrackingPlugin } from "@growthbook/growthbook";

const gb = new GrowthBook({
  apiHost: "https://cdn.growthbook.io",
  clientKey: "sdk-Mxb7dpzLWqur10J",
  enableDevMode: true,
  plugins: [
    autoAttributesPlugin(),
    growthbookTrackingPlugin(),
  ],
});
```

This logs exposure (experiment assignments) into the managed warehouse.

### 5.2 Logging Custom Events

You can log custom user events:

```javascript
gb.logEvent("clicks", {
  button: "random user",
});
```

**Docs:** [https://docs.growthbook.io/app/managed-warehouse#client-side-javascript--react](https://docs.growthbook.io/app/managed-warehouse#client-side-javascript--react)

---

## 6. Fact Tables

Fact Tables store user events coming from your FE app.

**Link:** [https://app.growthbook.io/fact-tables](https://app.growthbook.io/fact-tables)

You can set up:
- **Auto Fact Tables** → GrowthBook auto creates tables
- **Manual Fact Tables** → You define table schema

### Useful for:
- Click events
- Page views
- CTA tracking
- Feature exposure events

---

## 7. SQL Explorer

SQL Explorer lets you query your logged events.

**Link:** [https://app.growthbook.io/sql-explorer](https://app.growthbook.io/sql-explorer)

### Steps:
1. Select proper data source (Managed Warehouse)
2. Choose tables (events, experiment exposures)
3. Write SQL queries to analyze:

```sql
SELECT * FROM events LIMIT 50;
```

4. View metrics for experiments and fact tables

---

## 8. Tools

### 8.1 ASK AI

GrowthBook includes built-in AI to:
- Explain experiment setup
- Generate SQL queries
- Debug feature rules

### 8.2 GrowthBook Chrome Extension

Allows you to:
- Manage feature flags
- Switch variations
- Debug experiments
- View SDK status
- Force variants during development

---

## 9. Heads Up (IMPORTANT!)

⚠️ **Important Notes:**

- Always select the correct project before creating Features, Experiments, Metrics, or Rules
- Use the correct SDK Client Key (dev/prod)
- Verify SDK status in Chrome Extension under SDK tab
- Make sure your app passes the correct user attributes (e.g., `user.id`)

---

## 10. Full Implementation Example (React)

Below is a complete working implementation of GrowthBook with Feature Flags, Experiments, and Managed Warehouse Tracking.

```javascript
import React, { useEffect } from "react";
import { GrowthBook, GrowthBookProvider, useFeatureValue } from "@growthbook/growthbook-react";
import { autoAttributesPlugin, growthbookTrackingPlugin } from "@growthbook/growthbook";

// 1. Initialize GrowthBook
const gb = new GrowthBook({
  apiHost: "https://cdn.growthbook.io",
  clientKey: "sdk-Mxb7dpzLWqur10J",
  enableDevMode: true,
  plugins: [
    autoAttributesPlugin(),           // Automatically adds attributes like URL, browser, session
    growthbookTrackingPlugin(),       // Logs experiment exposure + feature usage to Managed Warehouse
  ],
});

// 2. Pass User Attributes
// These attributes are important to ensure proper experiment bucketing
// Especially: id, loggedIn, device, country, plan
gb.setAttributes({
  id: "user_12345",     // REQUIRED for experiment hashing
  device: "web",
  country: "IN",
});

// 3. Application Component
function App() {
  return (
    <GrowthBookProvider growthbook={gb}>
      <MainUI />
    </GrowthBookProvider>
  );
}

// 4. Consuming a Feature Flag
function MainUI() {
  const showNewUI = useFeatureValue("new-ui-feature", false);

  return (
    <div>
      {showNewUI ? <NewUILayout /> : <OldUILayout />}
      <button
        onClick={() => gb.logEvent("clicks", { button: "CTA Clicked" })}
      >
        Log Event
      </button>
    </div>
  );
}

export default App;
```

### Implementation Notes

✅ Feature flag evaluation happens instantly when the SDK loads

✅ Experiment exposure is automatically logged via `growthbookTrackingPlugin()`

✅ Custom events are sent using `gb.logEvent(...)` and appear inside:
- Fact Tables
- SQL Explorer

✅ Always verify the SDK status via **GrowthBook Chrome Extension**

---

## How to Run This Demo

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm start
   ```

3. Visit [http://localhost:3000](http://localhost:3000)

4. Replace `clientKey` in `src/index.js` with your GrowthBook client key

---

## Project Structure

```
growthbook_managed_warehouse_demo/
├── public/
│   └── index.html
├── src/
│   ├── App.js              # Main app component
│   ├── index.js            # GrowthBook initialization
│   ├── index.css           # Styles
│   ├── NewUI.js            # New UI variant
│   ├── OldUI.js            # Old UI control
│   └── utils/
│       └── verify.js       # Verification utilities
├── package.json
└── README.md
```

---

## Resources

- 📚 [GrowthBook Documentation](https://docs.growthbook.io/)
- 🔧 [React SDK Guide](https://docs.growthbook.io/lib/react)
- 📊 [Managed Warehouse](https://docs.growthbook.io/app/managed-warehouse)
- 🧪 [Experiments Guide](https://docs.growthbook.io/app/experiments)
- 🚩 [Feature Flags](https://docs.growthbook.io/app/features)

---

**Need help?** Feel free to reach out or check the [GrowthBook Community](https://slack.growthbook.io/)!
