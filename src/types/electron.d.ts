import type { KneeAssistantApi } from "../../electron/preload";

declare global {
  interface Window {
    kneeAssistant?: KneeAssistantApi;
  }
}

export {};
