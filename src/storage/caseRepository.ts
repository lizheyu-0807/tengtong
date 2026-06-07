import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import initSqlJs, { type Database, type SqlJsStatic } from "sql.js";
import type { VisitCaseInput } from "../domain/clinical";

export interface VisitCaseRecord {
  id: string;
  patientName: string;
  gender: string;
  age: string;
  chiefComplaint: string;
  diseaseId: string;
  painType: string;
  inputJson: string;
  recordText: string;
  createdAt: string;
  updatedAt: string;
}

type SqlValue = string | number | Uint8Array | null;

const createId = (): string => {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
};

const rowToCase = (row: Record<string, unknown>): VisitCaseRecord => ({
  id: String(row.id ?? ""),
  patientName: String(row.patient_name ?? ""),
  gender: String(row.gender ?? ""),
  age: String(row.age ?? ""),
  chiefComplaint: String(row.chief_complaint ?? ""),
  diseaseId: String(row.disease_id ?? ""),
  painType: String(row.pain_type ?? ""),
  inputJson: String(row.input_json ?? "{}"),
  recordText: String(row.record_text ?? ""),
  createdAt: String(row.created_at ?? ""),
  updatedAt: String(row.updated_at ?? "")
});

export class SqlJsCaseRepository {
  private constructor(
    public readonly databasePath: string,
    private readonly db: Database
  ) {}

  static async create(databasePath: string): Promise<SqlJsCaseRepository> {
    const SQL = await loadSqlJs();
    await mkdir(path.dirname(databasePath), { recursive: true });
    const db = await openDatabase(SQL, databasePath);
    const repo = new SqlJsCaseRepository(databasePath, db);
    repo.migrate();
    await repo.persist();
    return repo;
  }

  async createCase(input: VisitCaseInput, recordText: string): Promise<VisitCaseRecord> {
    const id = createId();
    const now = new Date().toISOString();
    this.run(
      `INSERT INTO visit_cases
        (id, patient_name, gender, age, chief_complaint, disease_id, pain_type, input_json, record_text, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id,
        input.patientName,
        input.gender,
        input.age,
        input.chiefComplaint,
        input.diseaseId,
        input.painType,
        JSON.stringify(input),
        recordText,
        now,
        now
      ]
    );
    await this.persist();
    const created = await this.getCase(id);
    if (!created) {
      throw new Error("Failed to create visit case");
    }
    return created;
  }

  async updateCase(id: string, input: VisitCaseInput, recordText: string): Promise<VisitCaseRecord> {
    const now = new Date().toISOString();
    this.run(
      `UPDATE visit_cases
       SET patient_name = ?, gender = ?, age = ?, chief_complaint = ?, disease_id = ?, pain_type = ?, input_json = ?, record_text = ?, updated_at = ?
       WHERE id = ?`,
      [
        input.patientName,
        input.gender,
        input.age,
        input.chiefComplaint,
        input.diseaseId,
        input.painType,
        JSON.stringify(input),
        recordText,
        now,
        id
      ]
    );
    await this.persist();
    const updated = await this.getCase(id);
    if (!updated) {
      throw new Error(`Visit case not found: ${id}`);
    }
    return updated;
  }

  async getCase(id: string): Promise<VisitCaseRecord | null> {
    const rows = this.select("SELECT * FROM visit_cases WHERE id = ? LIMIT 1", [id]);
    return rows[0] ? rowToCase(rows[0]) : null;
  }

  async listCases(): Promise<VisitCaseRecord[]> {
    return this.select("SELECT * FROM visit_cases ORDER BY updated_at DESC", []).map(rowToCase);
  }

  async deleteCase(id: string): Promise<void> {
    this.run("DELETE FROM visit_cases WHERE id = ?", [id]);
    await this.persist();
  }

  private migrate(): void {
    this.db.run(`
      CREATE TABLE IF NOT EXISTS visit_cases (
        id TEXT PRIMARY KEY,
        patient_name TEXT NOT NULL,
        gender TEXT NOT NULL,
        age TEXT NOT NULL,
        chief_complaint TEXT NOT NULL,
        disease_id TEXT NOT NULL,
        pain_type TEXT NOT NULL,
        input_json TEXT NOT NULL,
        record_text TEXT NOT NULL,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL
      );
    `);
  }

  private run(sql: string, values: SqlValue[]): void {
    const stmt = this.db.prepare(sql);
    try {
      stmt.run(values);
    } finally {
      stmt.free();
    }
  }

  private select(sql: string, values: SqlValue[]): Record<string, unknown>[] {
    const stmt = this.db.prepare(sql);
    try {
      stmt.bind(values);
      const rows: Record<string, unknown>[] = [];
      while (stmt.step()) {
        rows.push(stmt.getAsObject());
      }
      return rows;
    } finally {
      stmt.free();
    }
  }

  private async persist(): Promise<void> {
    const data = this.db.export();
    await writeFile(this.databasePath, data);
  }
}

async function loadSqlJs(): Promise<SqlJsStatic> {
  return initSqlJs({
    locateFile: (file) => resolveSqlJsFilePath(file)
  });
}

export function resolveSqlJsFilePath(file: string): string {
  const configuredDistPath = process.env.SQL_JS_DIST_PATH;
  if (configuredDistPath) {
    return path.join(configuredDistPath, file);
  }

  return path.join(process.cwd(), "node_modules", "sql.js", "dist", file);
}

async function openDatabase(SQL: SqlJsStatic, databasePath: string): Promise<Database> {
  try {
    const bytes = await readFile(databasePath);
    return new SQL.Database(bytes);
  } catch (error) {
    const code = (error as NodeJS.ErrnoException).code;
    if (code !== "ENOENT") {
      throw error;
    }
    return new SQL.Database();
  }
}
