import React, { useState } from "react";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";

export default function PlaceVisitPlanner({ itinerary, onEdit, onConfirm }) {
  const [days, setDays] = useState(() => {
    if (!itinerary || !Array.isArray(itinerary)) {
      return [];
    }
    return itinerary.map(day => ({
      ...day,
      places_visit: Array.isArray(day.places_visit) ? day.places_visit : []
    }));
  });

  const [hasChanges, setHasChanges] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const markAsChanged = (updatedDays) => {
    setDays(updatedDays);
    setHasChanges(true);
  };

  const handleDragEnd = (result) => {
    if (!result.destination) return;
    
    const srcDayIdx = parseInt(result.source.droppableId.split('-')[1]);
    const destDayIdx = parseInt(result.destination.droppableId.split('-')[1]);
    const srcIdx = result.source.index;
    const destIdx = result.destination.index;

    const updatedDays = [...days];
    const [moved] = updatedDays[srcDayIdx].places_visit.splice(srcIdx, 1);
    updatedDays[destDayIdx].places_visit.splice(destIdx, 0, moved);
    
    markAsChanged(updatedDays);
  };

  const handleEditVisit = (dayIdx, visitIdx, field, value) => {
    const updatedDays = [...days];
    const visit = updatedDays[dayIdx].places_visit[visitIdx];
    
    if (field === 'place') {
      visit.place = value;
    } else if (field === 'from') {
      visit.from = value;
    } else if (field === 'to') {
      visit.to = value;
    }
    
    markAsChanged(updatedDays);
  };

  const handleRemoveVisit = (dayIdx, visitIdx) => {
    const updatedDays = [...days];
    updatedDays[dayIdx].places_visit.splice(visitIdx, 1);
    markAsChanged(updatedDays);
  };

  const handleAddVisit = (dayIdx) => {
    const updatedDays = [...days];
    const lastVisit = updatedDays[dayIdx].places_visit.length > 0
      ? updatedDays[dayIdx].places_visit[updatedDays[dayIdx].places_visit.length - 1]
      : null;
    
    const defaultFrom = lastVisit ? lastVisit.to : "9:00 AM";
    const defaultTo = getNextHour(defaultFrom);
    
    updatedDays[dayIdx].places_visit.push({
      place: "New Place",
      from: defaultFrom,
      to: defaultTo
    });
    markAsChanged(updatedDays);
  };

  const getNextHour = (timeStr) => {
    const times = generateTimeOptions();
    const idx = times.indexOf(timeStr);
    return idx >= 0 && idx < times.length - 1 ? times[idx + 1] : timeStr;
  };

  const handleSwapDays = (dayIdx1, dayIdx2) => {
    const updatedDays = [...days];
    
    // Swap the entire day objects including dates
    const tempDay = { ...updatedDays[dayIdx1] };
    const tempDate1 = updatedDays[dayIdx1].date;
    const tempDate2 = updatedDays[dayIdx2].date;
    
    updatedDays[dayIdx1] = { ...updatedDays[dayIdx2], day: dayIdx1 + 1, date: tempDate1 };
    updatedDays[dayIdx2] = { ...tempDay, day: dayIdx2 + 1, date: tempDate2 };
    
    markAsChanged(updatedDays);
  };

  const handleSaveChanges = () => {
    setIsSaving(true);
    setHasChanges(false);
    onEdit?.(days);
    setTimeout(() => setIsSaving(false), 500);
  };

  const handleConfirm = () => {
    if (hasChanges) {
      alert("Please save your changes before confirming!");
      return;
    }
    onConfirm?.(days);
  };

  const generateTimeOptions = () => {
    const times = [];
    for (let hour = 6; hour <= 23; hour++) {
      for (let min of [0, 30]) {
        const h = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
        const period = hour >= 12 ? "PM" : "AM";
        // Remove padStart to match backend format: "3:00 PM" instead of "03:00 PM"
        const time = `${h}:${min.toString().padStart(2, '0')} ${period}`;
        times.push(time);
      }
    }
    return times;
  };

  const timeOptions = generateTimeOptions();

  if (!days || days.length === 0) {
    return (
      <div className="mcp-place-visit-planner">
        <div className="planner-header">
          <h4>🗓️ Day-by-Day Itinerary</h4>
          <p style={{ color: '#666', fontSize: '14px', marginTop: '8px' }}>
            No itinerary data available
          </p>
        </div>
      </div>
    );
  }

  const canSwap = (idx) => idx > 0 && idx < days.length - 1;

  return (
    <div className="mcp-place-visit-planner">
      <div className="planner-header">
        <div>
          <h4>🗓️ Day-by-Day Itinerary</h4>
          <div className="planner-hint">
            Drag visits to reorder • Click inputs to edit • Use arrows to swap days
          </div>
        </div>
        <div className="header-buttons">
          {hasChanges && (
            <button
              className="save-btn"
              onClick={handleSaveChanges}
              disabled={isSaving}
            >
              {isSaving ? "Saving..." : "💾 Save Changes"}
            </button>
          )}
          <button
            className="confirm-btn"
            onClick={handleConfirm}
            disabled={hasChanges}
            title={hasChanges ? "Save changes first" : "Confirm itinerary"}
          >
            ✓ Confirm Itinerary
          </button>
        </div>
      </div>
      
      <DragDropContext onDragEnd={handleDragEnd}>
        <div className="planner-grid">
          {days.map((day, dayIdx) => (
            <div key={dayIdx} className="day-card-wrapper">
              <div className="day-card">
                <div className="day-header">
                  <div className="day-info">
                    <span className="day-number">Day {day.day}</span>
                    <span className="day-date">{day.date}</span>
                  </div>
                  {canSwap(dayIdx) && (
                    <div className="day-swap-controls">
                      {dayIdx > 1 && (
                        <button
                          className="swap-btn"
                          onClick={() => handleSwapDays(dayIdx, dayIdx - 1)}
                          title="Swap with previous day"
                        >
                          ↑
                        </button>
                      )}
                      {dayIdx < days.length - 2 && (
                        <button
                          className="swap-btn"
                          onClick={() => handleSwapDays(dayIdx, dayIdx + 1)}
                          title="Swap with next day"
                        >
                          ↓
                        </button>
                      )}
                    </div>
                  )}
                </div>
                
                <Droppable droppableId={`day-${dayIdx}`}>
                  {(provided, snapshot) => (
                    <div
                      className={`visits-container ${snapshot.isDraggingOver ? 'dragging-over' : ''}`}
                      ref={provided.innerRef}
                      {...provided.droppableProps}
                    >
                      {day.places_visit && day.places_visit.length > 0 ? (
                        day.places_visit.map((visit, visitIdx) => (
                          <Draggable 
                            draggableId={`visit-${dayIdx}-${visitIdx}`} 
                            index={visitIdx} 
                            key={`visit-${dayIdx}-${visitIdx}`}
                          >
                            {(prov, snap) => (
                              <div
                                className={`visit-item ${snap.isDragging ? 'dragging' : ''}`}
                                ref={prov.innerRef}
                                {...prov.draggableProps}
                                {...prov.dragHandleProps}
                              >
                                <div className="visit-drag-handle">⋮⋮</div>
                                <div className="visit-content">
                                  <input
                                    className="visit-place-input"
                                    value={visit.place || ''}
                                    onChange={(e) =>
                                      handleEditVisit(dayIdx, visitIdx, "place", e.target.value)
                                    }
                                    placeholder="Place name"
                                  />
                                  <div className="visit-time-range">
                                    <select
                                      className="visit-time-select"
                                      value={visit.from || "9:00 AM"}
                                      onChange={(e) =>
                                        handleEditVisit(dayIdx, visitIdx, "from", e.target.value)
                                      }
                                    >
                                      {timeOptions.map((time) => (
                                        <option key={time} value={time}>
                                          {time}
                                        </option>
                                      ))}
                                    </select>
                                    <span className="time-separator">—</span>
                                    <select
                                      className="visit-time-select"
                                      value={visit.to || "10:00 AM"}
                                      onChange={(e) =>
                                        handleEditVisit(dayIdx, visitIdx, "to", e.target.value)
                                      }
                                    >
                                      {timeOptions.map((time) => (
                                        <option key={time} value={time}>
                                          {time}
                                        </option>
                                      ))}
                                    </select>
                                  </div>
                                </div>
                                <button
                                  className="visit-remove-btn"
                                  onClick={() => handleRemoveVisit(dayIdx, visitIdx)}
                                  title="Remove visit"
                                >
                                  ×
                                </button>
                              </div>
                            )}
                          </Draggable>
                        ))
                      ) : (
                        <div className="empty-day">
                          No visits planned yet
                        </div>
                      )}
                      {provided.placeholder}
                    </div>
                  )}
                </Droppable>
                
                <button
                  className="add-visit-btn"
                  onClick={() => handleAddVisit(dayIdx)}
                >
                  + Add Visit
                </button>
              </div>
            </div>
          ))}
        </div>
      </DragDropContext>

      <style jsx>{`
        .mcp-place-visit-planner {
          background: white;
          border-radius: 12px;
          padding: 24px;
          margin: 16px 0;
          box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
          max-width: 100%;
        }

        .planner-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 20px;
          flex-wrap: wrap;
          gap: 12px;
        }

        .planner-header h4 {
          margin: 0 0 4px 0;
          color: #1a1a1a;
          font-size: 20px;
          font-weight: 600;
        }

        .planner-hint {
          color: #666;
          font-size: 13px;
        }

        .header-buttons {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
        }

        .save-btn {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          border: none;
          padding: 10px 20px;
          border-radius: 8px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
          box-shadow: 0 2px 8px rgba(102, 126, 234, 0.3);
        }

        .save-btn:hover:not(:disabled) {
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
        }

        .save-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .confirm-btn {
          background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%);
          color: white;
          border: none;
          padding: 10px 20px;
          border-radius: 8px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
          box-shadow: 0 2px 8px rgba(17, 153, 142, 0.3);
        }

        .confirm-btn:hover:not(:disabled) {
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(17, 153, 142, 0.4);
        }

        .confirm-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
          background: #9ca3af;
        }

        .planner-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 16px;
          max-height: 600px;
          overflow-y: auto;
          padding: 4px;
        }

        @media (min-width: 1024px) {
          .planner-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        .day-card-wrapper {
          display: flex;
        }

        .day-card {
          background: #f8f9fa;
          border-radius: 10px;
          padding: 16px;
          display: flex;
          flex-direction: column;
          width: 100%;
          transition: all 0.2s;
          border: 2px solid transparent;
        }

        .day-card:hover {
          border-color: #e9ecef;
        }

        .day-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 12px;
          padding-bottom: 10px;
          border-bottom: 2px solid #dee2e6;
        }

        .day-info {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .day-number {
          font-weight: 700;
          color: #1a1a1a;
          font-size: 16px;
        }

        .day-date {
          font-size: 12px;
          color: #666;
        }

        .day-swap-controls {
          display: flex;
          gap: 4px;
        }

        .swap-btn {
          background: white;
          border: 1px solid #dee2e6;
          width: 28px;
          height: 28px;
          border-radius: 6px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 14px;
          color: #495057;
          transition: all 0.2s;
        }

        .swap-btn:hover {
          background: #667eea;
          color: white;
          border-color: #667eea;
          transform: scale(1.1);
        }

        .visits-container {
          flex: 1;
          min-height: 100px;
          max-height: 400px;
          overflow-y: auto;
          margin-bottom: 12px;
          padding-right: 4px;
        }

        .visits-container.dragging-over {
          background: rgba(102, 126, 234, 0.05);
          border-radius: 8px;
        }

        .visits-container::-webkit-scrollbar {
          width: 6px;
        }

        .visits-container::-webkit-scrollbar-track {
          background: transparent;
        }

        .visits-container::-webkit-scrollbar-thumb {
          background: #cbd5e0;
          border-radius: 3px;
        }

        .visits-container::-webkit-scrollbar-thumb:hover {
          background: #a0aec0;
        }

        .visit-item {
          background: white;
          border-radius: 8px;
          padding: 12px;
          margin-bottom: 8px;
          display: flex;
          align-items: flex-start;
          gap: 8px;
          border: 1px solid #e9ecef;
          transition: all 0.2s;
        }

        .visit-item:hover {
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
          border-color: #667eea;
        }

        .visit-item.dragging {
          box-shadow: 0 8px 16px rgba(0, 0, 0, 0.15);
          transform: rotate(2deg);
          opacity: 0.9;
        }

        .visit-drag-handle {
          color: #adb5bd;
          cursor: grab;
          font-size: 14px;
          user-select: none;
          padding: 4px 2px 0 0;
        }

        .visit-drag-handle:active {
          cursor: grabbing;
        }

        .visit-content {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .visit-place-input {
          border: none;
          background: transparent;
          font-size: 14px;
          font-weight: 600;
          color: #1a1a1a;
          padding: 4px 6px;
          border-radius: 4px;
          width: 100%;
          transition: background 0.2s;
        }

        .visit-place-input:hover,
        .visit-place-input:focus {
          background: #f8f9fa;
          outline: none;
        }

        .visit-time-range {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .time-separator {
          color: #adb5bd;
          font-size: 12px;
          font-weight: 500;
        }

        .visit-time-select {
          border: 1px solid #e9ecef;
          background: white;
          font-size: 11px;
          color: #666;
          padding: 4px 6px;
          border-radius: 4px;
          cursor: pointer;
          transition: all 0.2s;
          flex: 1;
        }

        .visit-time-select:hover {
          border-color: #667eea;
        }

        .visit-time-select:focus {
          outline: none;
          border-color: #667eea;
          box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
        }

        .visit-remove-btn {
          background: none;
          border: none;
          color: #dc3545;
          font-size: 24px;
          line-height: 1;
          cursor: pointer;
          padding: 0 4px;
          opacity: 0;
          transition: opacity 0.2s;
          flex-shrink: 0;
        }

        .visit-item:hover .visit-remove-btn {
          opacity: 0.7;
        }

        .visit-remove-btn:hover {
          opacity: 1 !important;
        }

        .add-visit-btn {
          width: 100%;
          padding: 10px;
          background: white;
          border: 2px dashed #cbd5e0;
          border-radius: 8px;
          color: #495057;
          font-size: 13px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s;
        }

        .add-visit-btn:hover {
          background: #f8f9fa;
          border-color: #667eea;
          color: #667eea;
        }

        .empty-day {
          text-align: center;
          padding: 32px 16px;
          color: #adb5bd;
          font-size: 13px;
          font-style: italic;
        }

        .planner-grid::-webkit-scrollbar {
          width: 8px;
          height: 8px;
        }

        .planner-grid::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 4px;
        }

        .planner-grid::-webkit-scrollbar-thumb {
          background: #cbd5e0;
          border-radius: 4px;
        }

        .planner-grid::-webkit-scrollbar-thumb:hover {
          background: #a0aec0;
        }

        @media (max-width: 768px) {
          .planner-grid {
            grid-template-columns: 1fr;
            max-height: 500px;
          }
          
          .mcp-place-visit-planner {
            padding: 16px;
          }

          .header-buttons {
            width: 100%;
          }

          .save-btn, .confirm-btn {
            flex: 1;
          }
        }
      `}</style>
    </div>
  );
}