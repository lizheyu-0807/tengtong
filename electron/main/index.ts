import { app, BrowserWindow, ipcMain } from "electron";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildGeneratedRecord, type VisitCaseInput } from "../../src/domain/clinical";
import { SqlJsCaseRepository, type VisitCaseRecord } from "../../src/storage/caseRepository";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
let mainWindow: BrowserWindow | null = null;
let repositoryPromise: Promise<SqlJsCaseRepository> | null = null;

if (app.isPackaged) {
  process.env.SQL_JS_DIST_PATH = process.resourcesPath;
}

const getDatabasePath = (): string => path.join(app.getPath("userData"), "tengtong-knee-cases.sqlite");

const getRepository = (): Promise<SqlJsCaseRepository> => {
  repositoryPromise ??= SqlJsCaseRepository.create(getDatabasePath());
  return repositoryPromise;
};

const createWindow = async (): Promise<void> => {
  mainWindow = new BrowserWindow({
    width: 1320,
    height: 860,
    minWidth: 1080,
    minHeight: 720,
    title: "膝关节疼痛门诊助手",
    backgroundColor: "#f4f1ea",
    webPreferences: {
      preload: path.join(__dirname, "../preload/index.js"),
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  if (process.env.ELECTRON_RENDERER_URL) {
    await mainWindow.loadURL(process.env.ELECTRON_RENDERER_URL);
  } else {
    await mainWindow.loadFile(path.join(__dirname, "../renderer/index.html"));
  }
};

ipcMain.handle("cases:list", async (): Promise<VisitCaseRecord[]> => {
  const repo = await getRepository();
  return repo.listCases();
});

ipcMain.handle("cases:create", async (_event, input: VisitCaseInput): Promise<VisitCaseRecord> => {
  const repo = await getRepository();
  const generated = buildGeneratedRecord(input);
  return repo.createCase(input, generated.recordText);
});

ipcMain.handle("cases:update", async (_event, id: string, input: VisitCaseInput): Promise<VisitCaseRecord> => {
  const repo = await getRepository();
  const generated = buildGeneratedRecord(input);
  return repo.updateCase(id, input, generated.recordText);
});

ipcMain.handle("cases:delete", async (_event, id: string): Promise<void> => {
  const repo = await getRepository();
  await repo.deleteCase(id);
});

ipcMain.handle("cases:databasePath", async (): Promise<string> => getDatabasePath());

app.whenReady().then(async () => {
  await getRepository();
  await createWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      void createWindow();
    }
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});
