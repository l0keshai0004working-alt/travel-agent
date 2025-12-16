import React, { useState } from "react";
import { DayPicker } from "react-day-picker";
import { format, differenceInDays } from "date-fns";
import "react-day-picker/dist/style.css";
import "./views.css";

const DateRangePicker = ({ onDateSelect, initialRange }) => {
  const [range, setRange] = useState(initialRange);

  const handleSelect = (selectedRange) => {
    setRange(selectedRange);
  };

  const handleConfirm = () => {
    if (range?.from && range?.to) {
      const nights = differenceInDays(range.to, range.from);
      onDateSelect({
        checkin: format(range.from, "yyyy-MM-dd"),
        checkout: format(range.to, "yyyy-MM-dd"),
        nights,
      });
    }
  };

  const numberOfNights =
    range?.from && range?.to ? differenceInDays(range.to, range.from) : 0;

  return (
    <div className="mcp-date-picker">
      <div className="date-picker-header">
        <h4>📅 Select Your Travel Dates</h4>
        {numberOfNights > 0 && (
          <p className="nights-count">
            {numberOfNights} night{numberOfNights !== 1 ? "s" : ""}
          </p>
        )}
      </div>

      <DayPicker
        mode="range"
        selected={range}
        onSelect={handleSelect}
        disabled={{ before: new Date() }}
        numberOfMonths={2}
        footer={
          range?.from &&
          range?.to && (
            <div className="date-picker-footer">
              <div className="selected-dates">
                <div className="date-item">
                  <span className="label">Check-in:</span>
                  <span className="value">
                    {format(range.from, "MMM dd, yyyy")}
                  </span>
                </div>
                <div className="date-item">
                  <span className="label">Check-out:</span>
                  <span className="value">
                    {format(range.to, "MMM dd, yyyy")}
                  </span>
                </div>
              </div>
              <button onClick={handleConfirm} className="confirm-dates-btn">
                Confirm Dates
              </button>
            </div>
          )
        }
      />
    </div>
  );
};

export default DateRangePicker;
