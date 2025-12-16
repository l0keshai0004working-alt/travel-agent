// ChatInterface.jsx - FIXED VERSION WITH PROPER PERSISTENCE

import React, { useState, useRef, useEffect, useCallback } from "react";
import MessageBubble from "./MessageBubble.jsx";
import TypingIndicator from "./TypingIndicator.jsx";
import { chatApi } from "../../utils/api.js";
import { chatsApi } from "../../utils/chatsApi.js";
import { messagesApi } from "../../utils/messagesApi.js";
import DateRangePicker from "./views/DateRangePicker.jsx";
import OccupancySelector from "./views/OccupencyPicker.jsx";
import TripTypeSelector from "./views/TripTypeSelector.jsx";
import SuggestionList from "./views/SuggestionList.jsx";
import PlaceVisitPlanner from "./views/PlaceVisitPlanner.jsx";
import LinkFinalOutput from "./views/LinkFinalOutput.jsx";
import { useAuth } from "../../src/context/AuthContext.jsx";
import { usePersistentState } from "../hooks/usePersistentState.js";
import "../styles/chat.css";
import SpeechRecognition, { useSpeechRecognition } from "react-speech-recognition";

const TRIP_TYPES = [
  { value: "cultural", label: "🏛️ Cultural" },
  { value: "adventurous", label: "🏔️ Adventurous" },
  { value: "relaxing", label: "🛀 Relaxing" },
  { value: "romantic", label: "💞 Romantic" },
  { value: "beach", label: "🏖️ Beach" },
  { value: "family", label: "👨‍👩‍👧‍👦 Family" },
];

function isValidUI(UI) {
  return (
    UI &&
    typeof UI === "object" &&
    typeof UI.type === "string" &&
    UI.type.length > 0
  );
}

// Helper function to format itinerary
const formatItineraryForMessage = (itinerary) => {
  if (!itinerary || !Array.isArray(itinerary)) return "";
  
  return itinerary.map(day => {
    const visits = day.places_visit.map(visit => {
      const timeDisplay = visit.from && visit.to 
        ? `${visit.from} - ${visit.to}`
        : visit.time || "Time TBD";
      return `  • ${visit.place} (${timeDisplay})`;
    }).join('\n');
    
    return `📅 Day ${day.day} - ${day.date}\n${visits}`;
  }).join('\n\n');
};

const ChatInterface = () => {
  const { user, logout } = useAuth();
  const [chatId, setChatId] = useState(null);
  const [chatsList, setChatsList] = useState([]);
  const [sessionId, setSessionId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  
  // ✅ Persistent state for  UI components
  const [activeUI, setActiveUI] = usePersistentState(
    chatId ? `activeUI_${chatId}` : null, 
    null
  );
  const [editedItinerary, setEditedItinerary] = usePersistentState(
    chatId ? `editedItinerary_${chatId}` : null, 
    null
  );

  const [isVoiceMode, setIsVoiceMode] = useState(false);
  const {
    transcript,
    listening,
    resetTranscript,
    browserSupportsSpeechRecognition,
  } = useSpeechRecognition();
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  // ✅ DEBUG: Log state changes
  useEffect(() => {
    console.log('💾 Current activeUI state:', activeUI);
    console.log('💾 Current editedItinerary state:', editedItinerary);
  }, [activeUI, editedItinerary]);

  // ✅ FIXED: Don't clear activeUI when loading messages
  // The persistent state hook will automatically load the saved UI
  const loadMessages = useCallback((id) => {
    if (!id) return; 

    // ❌ REMOVED: setActiveUI(null); 
    // The usePersistentState hook will load the persisted UI automatically
    
    messagesApi
      .getMessages(id)
      .then((msgs) => {
        if (msgs.length === 0) {
          setMessages([
            {
              _id: "welcome",
              sender: "bot",
              text: "👋 Hi! I'm Itneria, your AI travel assistant!\n\nWhere would you like to go? ✈️",
              timestamp: new Date().toISOString(),
            },
          ]);
        } else {
          setMessages(msgs);
        }
      })
      .catch((err) => {
        console.error("Failed to load messages:", err);
        setMessages([
          {
            _id: "error",
            sender: "bot",
            text: "❌ Failed to load chat history. Please try refreshing or starting a new chat.",
            timestamp: new Date().toISOString(),
          },
        ]);
      });
  }, []); // No dependencies needed since we're not using any state inside

  const handleChatSelect = (id) => {
    if (id !== chatId) {
      setChatId(id); // This triggers the persistent state hook to load saved UI
    }
  };

  // EFFECT 1: Load chats list OR create new chat on component mount/user change
  useEffect(() => {
    if (!user || chatId) return;

    const fetchChats = async () => {
      try {
        const existingChats = await chatsApi.listChats();
        setChatsList(existingChats);

        if (existingChats.length > 0) {
          const mostRecentChatId = existingChats[0].chatId;
          setChatId(mostRecentChatId); 
        } else {
          const chat = await chatsApi.createChat("New Chat");
          setChatsList([chat]);
          setChatId(chat.chatId || chat.id);
        }
      } catch (err) {
        console.error("Failed to list chats, attempting to create new chat:", err);
        try {
          const chat = await chatsApi.createChat("New Chat");
          setChatsList([chat]);
          setChatId(chat.chatId || chat.id);
        } catch (createErr) {
          console.error("Failed to create chat session after error:", createErr);
        }
      }
    };
    
    fetchChats();
  }, [user, chatId]);

  // EFFECT 2: Set the sessionId 
  useEffect(() => {
    if (user && chatId) {
      setSessionId(`session_${user.id || user._id}_${chatId}`);
    }
  }, [user, chatId]);

  // EFFECT 3: Load messages when chatId is set or changes 
  useEffect(() => {
    if (chatId) {
      loadMessages(chatId);
    }
  }, [chatId, loadMessages]);

  // EFFECT 4: Scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading, activeUI]);

  const addAndSaveMessage = async (chatId, sender, text) => {
    const optimisticMsg = {
      _id: "tmp" + Math.random(),
      chatId,
      sender,
      text,
      timestamp: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, optimisticMsg]);
    try {
      await messagesApi.saveMessage(chatId, sender, text);
    } catch (err) {}
  };

  const sendMessageFromText = async (text, e) => {
    if (e && e.preventDefault) e.preventDefault();
    if (!text.trim() || isLoading || !chatId) return;
    const cleanText = text.trim();

    setIsLoading(true);
    await addAndSaveMessage(chatId, "user", cleanText);
    setInputValue("");

    try {
      const response = await chatApi.sendMessage(cleanText, sessionId);
      const replyText = response.data;
      console.log("Chat API response:", response);
      await addAndSaveMessage(chatId, "bot", replyText);

      const UI = response.rawData?.UI || response.UI;
      setActiveUI(isValidUI(UI) ? UI : null);
    } catch (err) {
      await addAndSaveMessage(chatId, "bot", "❌ Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
      setIsVoiceMode(false);
      resetTranscript();
    }
  };

  const handleAction = async (action, data) => {
    let text = "";
    
    if (action === "dates-selected") {
      text = `📅 Selected dates:\nCheck-in: ${data.checkin}\nCheck-out: ${data.checkout}\n(${data.nights} nights)`;
    } else if (action === "occupancy-selected") {
      text = `👥 Guests: ${data.adults} adult${data.adults !== 1 ? "s" : ""}`;
      if (data.children > 0)
        text += `, ${data.children} child${data.children !== 1 ? "ren" : ""} (ages: ${data.childrenAges})`;
    } else if (action === "type-of-trip-selected") {
      const selectedTypes = Array.isArray(data.types) ? data.types : [data.types];
      if (selectedTypes.length > 0) {
        const typeLabels = selectedTypes.map((val) => TRIP_TYPES.find((t) => t.value === val)?.label || val).join(", ");
        text = `🌎 Trip Type: ${typeLabels}`;
      } else {
        text = "🌎 Trip Type: (none selected)";
      }
    } else if (action === "suggestion-selected") {
      let selections = [];
      if (Array.isArray(data.selections)) selections = data.selections;
      else if (typeof data.suggestion === "string") selections = [data.suggestion];
      text = selections.length > 0 ? `✨ Selected: ${selections.join(", ")}` : "✨ Selected: (none)";
    } else if (action === "itinerary-confirmed") {
      text = `✅ Itinerary Confirmed!\n\n${formatItineraryForMessage(data.itinerary)}`;
      console.log("Confirmed Itinerary JSON:", JSON.stringify(data.itinerary, null, 2));
    }

    // ✅ Clear UI before sending (user has made their selection)
    setActiveUI(null);
    setIsLoading(true);
    await addAndSaveMessage(chatId, "user", text);

    try {
      const response = await chatApi.sendMessage(text, sessionId);
      const replyText = response.data;
      await addAndSaveMessage(chatId, "bot", replyText);

      const UI = response.rawData?.UI || response.UI;
      setActiveUI(isValidUI(UI) ? UI : null);
    } catch (err) {
      await addAndSaveMessage(chatId, "bot", "❌ Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const sendMessage = async (e) => {
    e.preventDefault();
    await sendMessageFromText(inputValue, e);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(e);
    }
  };

  const handleNewChat = async () => {
    if (!window.confirm("Start a new conversation? Current chat will be saved.")) return;
    try {
      const chat = await chatsApi.createChat("New Chat");
      
      setChatsList(prev => [chat, ...prev]);
      setChatId(chat.chatId || chat.id);
      
      // ✅ Clear UI for new chat (hook will handle persistence)
      setActiveUI(null);
      setMessages([
        {
          _id: "welcome",
          sender: "bot",
          text: "👋 Hi! I'm Itneria, your AI travel assistant!\n\nWhere would you like to go? ✈️",
          timestamp: new Date().toISOString(),
        },
      ]);
    } catch (error) {
      alert("Could not create new chat. Please try again.");
    }
  };

  const startVoiceInput = async () => {
    if (!browserSupportsSpeechRecognition) {
      console.warn("Browser doesn't support speech recognition");
      return;
    }
    setIsVoiceMode(true);
    resetTranscript();
    setInputValue("");
    await SpeechRecognition.startListening({ continuous: true, language: "en-US" });
  };

  const stopVoiceInput = async () => {
    await SpeechRecognition.stopListening();
    const spokenText = transcript.trim();
    if (spokenText) {
      setInputValue(spokenText);
    } else {
      setIsVoiceMode(false);
      resetTranscript();
    }
  };

  return (
    <div className="main-layout">
        <div className="chat-sidebar"> 
            <div className="sidebar-header">
                <h2>Chat History</h2>
                <button onClick={handleNewChat} className="new-chat-btn" title="Start new conversation">
                    + New Chat
                </button>
            </div>
            <div className="chat-list">
                {chatsList.length > 0 ? (
                    chatsList.map((chat) => (
                        <div
                            key={chat.chatId}
                            className={`chat-item ${chat.chatId === chatId ? 'active' : ''}`}
                            onClick={() => handleChatSelect(chat.chatId)}
                        >
                            {chat.title || `Chat ${chat.chatId.substring(0, 5)}...`}
                            <small>{new Date(chat.updatedAt).toLocaleDateString()}</small>
                        </div>
                    ))
                ) : (
                    <p className="no-chats">No previous chats found.</p>
                )}
            </div>
            <div className="sidebar-footer">
                {user && <span className="user-label">Signed in as {user.username || user.email}</span>}
                <button
                    onClick={() => {
                        logout();
                        window.location.href = "/login";
                    }}
                    className="logout-btn"
                    title="Logout"
                >
                    Logout
                </button>
            </div>
        </div>

        <div className="chat-container">
            <div className="chat-header">
                <div className="header-content">
                    <div className="header-icon">🌍</div>
                    <div>
                        <h1>Itneria</h1>
                        <p>AI Travel Planner</p>
                    </div>
                </div>
                <div className="header-actions">
                    <button onClick={handleNewChat} className="new-chat-btn" title="Start new conversation">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M12 5v14M5 12h14" />
                        </svg>
                        New Chat
                    </button>
                </div>
            </div>
            <div className="chat-messages">
                {messages.map((msg) => (
                    <MessageBubble key={msg._id} message={msg.text} sender={msg.sender} timestamp={msg.timestamp} />
                ))}
                {activeUI && (
                    <div className="mcp-ui-container">
                        {activeUI.type === "date-picker" && (
                            <DateRangePicker onDateSelect={(dates) => handleAction("dates-selected", dates)} />
                        )}
                        {activeUI.type === "occupancy-selector" && (
                            <OccupancySelector onOccupancySelect={(occ) => handleAction("occupancy-selected", occ)} />
                        )}
                        {activeUI.type === "type-of-trip" && (
                            <TripTypeSelector data = {activeUI.data} onSelect={(types) => handleAction("type-of-trip-selected", { types })} />
                        )}
                        {activeUI.type === "suggestion" && (
                            <SuggestionList data={activeUI.data} onSelectSuggestions={(selections) => handleAction("suggestion-selected", { selections })} />
                        )}
                        {activeUI.type === "link-final-output" && (
                            <LinkFinalOutput 
                            data={activeUI.data}/>
  )}
                        {activeUI.type === "place-visit" && (
                            <PlaceVisitPlanner 
                                itinerary={activeUI.data}
                                onEdit={(updatedItinerary) => {
                                    setEditedItinerary(updatedItinerary);
                                    console.log("Itinerary saved locally:", updatedItinerary);
                                }}
                                onConfirm={(finalItinerary) => {
                                    handleAction("itinerary-confirmed", { 
                                        itinerary: finalItinerary 
                                    });
                                }}
                            />
                        )}
                    </div>
                )}
                {isLoading && (
                    <div className="message bot">
                        <div className="message-content">
                            <TypingIndicator />
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>
            <form className="chat-input-form" onSubmit={sendMessage} autoComplete="off">
                <div className="input-wrapper">
                    <input
                        ref={inputRef}
                        type="text"
                        value={listening ? transcript : inputValue}
                        onChange={(e) => {
                            if (!listening) setInputValue(e.target.value);
                        }}
                        onKeyUp={handleKeyPress}
                        placeholder={listening ? "Listening... speak now" : "Tell me about your travel plans..."}
                        disabled={isLoading || !!activeUI}
                        autoFocus
                    />
                    <button
                        type="button"
                        className={`mic-btn ${listening ? "mic-active" : ""}`}
                        onClick={listening ? stopVoiceInput : startVoiceInput}
                        disabled={isLoading || !!activeUI || !browserSupportsSpeechRecognition}
                        title={
                            !browserSupportsSpeechRecognition
                                ? "Speech not supported in this browser"
                                : listening
                                ? "Stop voice input"
                                : "Start voice input"
                        }
                    >
                        {listening ? (
                            <span style={{ color: "#e02424", fontSize: 16 }}>●</span>
                        ) : (
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 14a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v5a3 3 0 0 0 3 3z" />
                                <path d="M19 11a1 1 0 0 0-2 0 5 5 0 0 1-10 0 1 1 0 0 0-2 0 7 7 0 0 0 6 6.92V21H9a1 1 0 0 0 0 2h6a1 1 0 0 0 0-2h-2v-3.08A7 7 0 0 0 19 11z" />
                            </svg>
                        )}
                    </button>
                    <button
                        type="submit"
                        disabled={isLoading || !inputValue.trim() || !!activeUI}
                        className="send-btn"
                    >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
                        </svg>
                    </button>
                </div>
                {listening && (
                    <div className="voice-preview">
                        🎙 {transcript || "Listening... speak now"}
                    </div>
                )}
            </form>
        </div>
    </div>
  );
};

export default ChatInterface;