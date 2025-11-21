import React, { useState, useEffect } from "react";
import {
  useFeatureIsOn,
  useGrowthBook,
} from "@growthbook/growthbook-react";

export default function App() {
  const gb = useGrowthBook();

  // Local UI state for current test user id
  const [userId, setUserId] = useState("test-user-2");

  // Update GrowthBook attributes when userId changes
  useEffect(() => {
    if (!gb) return;

    // Merge with existing attributes so we don't lose autoAttributesPlugin values
    const current = gb.getAttributes ? gb.getAttributes() : {};
    gb.setAttributes({
      ...current,
      user_id: userId, // IMPORTANT: must match hash attribute used in experiment rule
    });

    // Optional: log for debugging
    console.log("Switched GrowthBook user to:", userId);
  }, [gb, userId]);

  // Use the feature flag (my-insurance-feature)
  const showNewInsuranceFlow = useFeatureIsOn("my-insurance-feature");

  return (
    <div style={{ padding: 20 }}>
      <h1>Motor Insurance Experiment Test</h1>

      {/* Simple UI to switch "users" in this browser */}
      <div style={{ marginBottom: 16 }}>
        <label>
          Current test user id:{" "}
          <input
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            style={{ width: 200, marginRight: 8 }}
          />
        </label>
        <button
          onClick={() => {
            setUserId("user-" + Math.floor(Math.random() * 100000))
            gb.logEvent("clicks", {
              button: "random user",
            });
          }
          }
        >
          Random user
        </button>
      </div>

      <p>Feature flag: <code>my-insurance-feature</code></p>
      <p>Experiment key (tracking key): <code>test-motor-insurence</code></p>

      <hr />

      {showNewInsuranceFlow ? (
        <NewMotorInsuranceFlow />
      ) : (
        <LegacyMotorInsuranceFlow />
      )}
    </div>
  );
}

// Example UI components for control/variant
function NewMotorInsuranceFlow() {
  return (
    <div style={{ padding: 12, border: "2px solid green" }}>
      <h2>New Motor Insurance Flow (Variant)</h2>
      <p>This is the ON variation of my-insurance-feature.</p>
    </div>
  );
}

function LegacyMotorInsuranceFlow() {
  return (
    <div style={{ padding: 12, border: "2px solid gray" }}>
      <h2>Legacy Motor Insurance Flow (Control)</h2>
      <p>This is the OFF variation of my-insurance-feature.</p>
    </div>
  );
}