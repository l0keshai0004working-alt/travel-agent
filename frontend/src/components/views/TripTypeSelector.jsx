import React, { useState } from "react";
import "./views.css";


const TripTypeSelector = ({data , onSelect, initialValue }) => {
  // Convert initialValue to array for multi-select

  const TRIP_TYPES = data;
  const [selected, setSelected] = useState(
    Array.isArray(initialValue)
      ? initialValue
      : initialValue
      ? [initialValue]
      : []
  );

  if (typeof onSelect !== "function") return null;

  const toggleType = (type) => {
    setSelected((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const handleConfirm = () => {
    if (selected.length > 0) onSelect(selected);
  };

  return (
    <div className="mcp-trip-type-selector mcp-shared">
      <div className="trip-type-header">
        <h4>🌎 What Type Of Trip?</h4>
        <p className="trip-type-hint">
          Pick all that apply – you can select multiple!
        </p>
      </div>
      <div className="trip-type-buttons">
        {TRIP_TYPES.map((type) => (
          <button
            key= {type}
            className={`trip-type-btn${
              selected.includes(type) ? " selected" : ""
            }`}
            onClick={() => toggleType(type)}
            type="button"
            aria-pressed={selected.includes(type)}
          >
            {type}
          </button>
        ))}
      </div>
      {selected.length > 0 && (
        <div className="trip-type-selection">
          Chosen:{" "}
          <span className="trip-type-label">
            {selected
              .map((val) => TRIP_TYPES.find((t) => t === val))
              .join(", ")}
          </span>
        </div>
      )}
      <button
        className="confirm-triptype-btn"
        type="button"
        onClick={handleConfirm}
        disabled={!selected.length}
      >
        Confirm
      </button>
    </div>
  );
};

export default TripTypeSelector;
