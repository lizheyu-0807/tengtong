import { contextBridge, ipcRenderer } from "electron";
import type { VisitCaseInput } from "../../src/domain/clinical";
import type { VisitCaseRecord } from "../../src/storage/caseRepository";

export interface KneeAssistantApi {
  listCases: () => Promise<VisitCaseRecord[]>;
  createCase: (input: VisitCaseInput) => Promise<VisitCaseRecord>;
  updateCase: (id: string, input: VisitCaseInput) => Promise<VisitCaseRecord>;
  deleteCase: (id: string) => Promise<void>;
  getDatabasePath: () => Promise<string>;
}

const api: KneeAssistantApi = {
  listCases: () => ipcRenderer.invoke("cases:list"),
  createCase: (input) => ipcRenderer.invoke("cases:create", input),
  updateCase: (id, input) => ipcRenderer.invoke("cases:update", id, input),
  deleteCase: (id) => ipcRenderer.invoke("cases:delete", id),
  getDatabasePath: () => ipcRenderer.invoke("cases:databasePath")
};

contextBridge.exposeInMainWorld("kneeAssistant", api);
