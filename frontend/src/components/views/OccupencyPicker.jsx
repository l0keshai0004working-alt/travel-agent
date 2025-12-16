import React, { useState } from "react";
import "./views.css";

const OccupancySelector = ({ onOccupancySelect, initialData }) => {
  const [adults, setAdults] = useState(initialData?.adults || 2);
  const [children, setChildren] = useState(initialData?.children || 0);
  const [childrenAges, setChildrenAges] = useState(
    initialData?.childrenAges || []
  );

  const handleAdultsChange = (value) =>
    setAdults(Math.max(1, Math.min(10, value)));
  const handleChildrenChange = (value) => {
    const newValue = Math.max(0, Math.min(6, value));
    setChildren(newValue);
    if (newValue > childrenAges.length) {
      setChildrenAges([
        ...childrenAges,
        ...Array(newValue - childrenAges.length).fill(""),
      ]);
    } else {
      setChildrenAges(childrenAges.slice(0, newValue));
    }
  };
  const handleChildAgeChange = (index, age) => {
    const next = [...childrenAges];
    next[index] = age;
    setChildrenAges(next);
  };

  const handleConfirm = () => {
    if (children > 0 && childrenAges.some((a) => !a && a !== 0)) {
      alert("Please enter ages for all children");
      return;
    }
    onOccupancySelect({
      adults,
      children,
      childrenAges: childrenAges.join(","),
    });
  };

  const isValid = children === 0 || childrenAges.every((a) => a || a === 0);

  return (
    <div className="mcp-occupancy-selector">
      <div className="occupancy-header">
        <h4>👥 Who's Traveling?</h4>
      </div>
      <div className="occupancy-controls">
        <div className="occupancy-item">
          <div className="occupancy-label">
            <span className="label-text">Adults</span>
            <span className="label-hint">Age 18+</span>
          </div>
          <div className="counter">
            <button
              onClick={() => handleAdultsChange(adults - 1)}
              disabled={adults <= 1}
              className="counter-btn"
            >
              −
            </button>
            <span className="counter-value">{adults}</span>
            <button
              onClick={() => handleAdultsChange(adults + 1)}
              disabled={adults >= 10}
              className="counter-btn"
            >
              +
            </button>
          </div>
        </div>

        <div className="occupancy-item">
          <div className="occupancy-label">
            <span className="label-text">Children</span>
            <span className="label-hint">Age 0–17</span>
          </div>
          <div className="counter">
            <button
              onClick={() => handleChildrenChange(children - 1)}
              disabled={children <= 0}
              className="counter-btn"
            >
              −
            </button>
            <span className="counter-value">{children}</span>
            <button
              onClick={() => handleChildrenChange(children + 1)}
              disabled={children >= 6}
              className="counter-btn"
            >
              +
            </button>
          </div>
        </div>

        {children > 0 && (
          <div className="children-ages">
            <div className="ages-label">Children's Ages (required)</div>
            <div className="ages-inputs">
              {Array.from({ length: children }).map((_, i) => (
                <div key={i} className="age-input-wrapper">
                  <label>Child {i + 1}</label>
                  <select
                    value={childrenAges[i] || ""}
                    onChange={(e) => handleChildAgeChange(i, e.target.value)}
                    className="age-select"
                  >
                    <option value="">Age</option>
                    {Array.from({ length: 18 }, (_, n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="occupancy-summary">
        <div className="summary-text">
          {adults} Adult{adults !== 1 ? "s" : ""}
          {children > 0 && `, ${children} Child${children !== 1 ? "ren" : ""}`}
          {children > 0 && childrenAges.length > 0 && (
            <span className="ages-display">
              {" "}
              (Ages: {childrenAges.filter((a) => a !== "").join(", ")})
            </span>
          )}
        </div>
      </div>

      <button
        onClick={handleConfirm}
        disabled={!isValid}
        className="confirm-occupancy-btn"
      >
        Confirm Guests
      </button>
    </div>
  );
};

export default OccupancySelector;
