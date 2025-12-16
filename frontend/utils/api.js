import axios from "axios";
import { dateMatchModifiers } from "react-day-picker";

const N8N_WEBHOOK_URL =
  "/n8n/webhook/ab5540ad-d259-4093-bae0-dcc6ea66f292";

export const chatApi = {
  sendMessage: async (message, sessionId) => {
    try {
      const response = await axios.post(
        N8N_WEBHOOK_URL,
        { chatInput: message, sessionId, action: "sendMessage" },
        { headers: { "Content-Type": "application/json" } }
      );

      const data = response.data || {};
      console.log(data)
      return {
        success: true,
        data:
          data.output ||
          data.text ||
          (typeof data === "string" ? data : JSON.stringify(data)),
        rawData: data,
        UI: data.UI || null,
      };
    } catch (error) {
      console.error("API Error:", error);
      return { success: false, error: error.message };
    }
  },
};

export const generateSessionId = () =>
  `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
