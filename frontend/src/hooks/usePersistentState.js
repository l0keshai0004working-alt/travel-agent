// hooks/usePersistentState.js
import { useState, useEffect, useRef } from 'react';

/**
 * Custom hook to persist state in localStorage or sessionStorage
 * @param {string} key - Storage key (unique identifier)
 * @param {*} defaultValue - Default value if no stored value exists
 * @param {string} storage - 'local' or 'session' (default: 'local')
 * @returns {Array} [state, setState] - Same API as useState
 */
export const usePersistentState = (key, defaultValue, storage = 'local') => {
  // Choose storage type - use useRef to maintain stable reference
  const storageObject = useRef(storage === 'session' ? sessionStorage : localStorage).current;
  
  // Keep track of the previous key
  const prevKeyRef = useRef(key);
  
  // Track if this is the first render
  const isFirstRender = useRef(true);

  // Initialize state from storage or use default value
  const [state, setState] = useState(() => {
    // Return default value if key is null/undefined
    if (!key) {
      console.log(`[usePersistentState] No key provided, using default value`);
      return defaultValue;
    }

    try {
      const saved = storageObject.getItem(key);
      if (saved !== null) {
        console.log(`[usePersistentState] Loaded from ${storage}Storage for key: ${key}`);
        return JSON.parse(saved);
      }
      console.log(`[usePersistentState] No saved data for key: ${key}, using default`);
      return defaultValue;
    } catch (error) {
      console.error(`[usePersistentState] Error loading "${key}":`, error);
      return defaultValue;
    }
  });

  // Effect to handle key changes (loading new data when switching chats)
  useEffect(() => {
    // Skip on first render (already handled in useState initializer)
    if (isFirstRender.current) {
      isFirstRender.current = false;
      prevKeyRef.current = key;
      return;
    }

    // If key changed, load new data
    if (prevKeyRef.current !== key) {
      console.log(`[usePersistentState] Key changed from "${prevKeyRef.current}" to "${key}"`);
      
      if (!key) {
        // Key is now null, reset to default
        setState(defaultValue);
        prevKeyRef.current = key;
        return;
      }

      try {
        const saved = storageObject.getItem(key);
        if (saved !== null) {
          console.log(`[usePersistentState] Loading data for new key: ${key}`);
          setState(JSON.parse(saved));
        } else {
          console.log(`[usePersistentState] No data for new key: ${key}, using default`);
          setState(defaultValue);
        }
      } catch (error) {
        console.error(`[usePersistentState] Error loading new key "${key}":`, error);
        setState(defaultValue);
      }
      
      prevKeyRef.current = key;
    }
  }, [key, defaultValue]);

  // Save state to storage whenever it changes
  useEffect(() => {
    // Don't persist if key is invalid
    if (!key) {
      return;
    }

    // Skip saving on first render to avoid overwriting existing data
    if (isFirstRender.current) {
      return;
    }

    try {
      console.log(`[usePersistentState] Saving to ${storage}Storage for key: ${key}`, state);
      storageObject.setItem(key, JSON.stringify(state));
    } catch (error) {
      console.error(`[usePersistentState] Error saving "${key}":`, error);
    }
  }, [key, state]);

  return [state, setState];
};

/**
 * Hook to clear all persistent state for a specific chat
 * @param {string} chatId - The chat ID to clear storage for
 */
export const useClearChatStorage = (chatId) => {
  const clearStorage = () => {
    if (!chatId) return;

    const keysToRemove = [
      `activeMCPUI_${chatId}`,
      `editedItinerary_${chatId}`,
    ];

    keysToRemove.forEach(key => {
      try {
        localStorage.removeItem(key);
        sessionStorage.removeItem(key);
        console.log(`[useClearChatStorage] Cleared storage for key: ${key}`);
      } catch (error) {
        console.error(`[useClearChatStorage] Error clearing key "${key}":`, error);
      }
    });
  };

  return clearStorage;
};

export default usePersistentState;