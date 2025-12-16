import React, { useState } from "react";
import "./views.css";

const parseSuggestions = (data) => {
  if (!data) return [];
  if (Array.isArray(data)) return data;
  return data
    .split(/[\n•,]/)
    .map((s) => s.trim())
    .filter(Boolean);
};

const SuggestionList = ({ data = "", onSelectSuggestions }) => {
  const suggestions = parseSuggestions(data);
  const [selected, setSelected] = useState([]);
  const [otherValue, setOtherValue] = useState("");
  const [otherSelected, setOtherSelected] = useState(false);

  // Add/remove suggestion from selected array
  const handleToggle = (item) => {
    setSelected((prev) =>
      prev.includes(item) ? prev.filter((s) => s !== item) : [...prev, item]
    );
  };

  // Handle confirmation (send all selections up)
  const handleConfirm = () => {
    let result = [...selected];
    if (otherSelected && otherValue.trim()) {
      result.push(otherValue.trim());
    }
    if (result.length > 0) {
      onSelectSuggestions && onSelectSuggestions(result);
    } else {
      alert("Please select at least one place or type your own.");
    }
  };

  return (
    <div className="mcp-suggestion-list mcp-shared">
      <h4>✨ Where would you like to go? Select any!</h4>
      <ul className="suggestion-ul">
        {suggestions.map((suggestion, idx) => (
          <li key={idx}>
            <button
              type="button"
              className={`suggestion-item-btn${
                selected.includes(suggestion) ? " selected" : ""
              }`}
              onClick={() => handleToggle(suggestion)}
            >
              {selected.includes(suggestion) ? "✅ " : ""}
              {suggestion}
            </button>
          </li>
        ))}
      </ul>
      <div className="suggestion-other">
        <label>
          <input
            type="checkbox"
            checked={otherSelected}
            onChange={() => setOtherSelected((v) => !v)}
            style={{ marginRight: "8px" }}
          />
          Other:
        </label>
        {otherSelected && (
          <input
            type="text"
            value={otherValue}
            onChange={(e) => setOtherValue(e.target.value)}
            placeholder="Type your own place"
            className="suggestion-other-input"
          />
        )}
      </div>
      <button onClick={handleConfirm} className="confirm-suggestions-btn">
        Confirm Selection
      </button>
    </div>
  );
};

export default SuggestionList;
