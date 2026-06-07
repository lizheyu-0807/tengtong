import { mkdtemp, rm } from "node:fs/promises";
import path from "node:path";
import { tmpdir } from "node:os";
import { resolveSqlJsFilePath, SqlJsCaseRepository } from "../src/storage/caseRepository";
import type { VisitCaseInput } from "../src/domain/clinical";

const sampleInput: VisitCaseInput = {
  patientName: "李四",
  gender: "女",
  age: "62",
  chiefComplaint: "左膝疼痛半年",
  history: "久行及上下楼时疼痛加重。",
  pastHistory: "有高血压病史。",
  painType: "chronic",
  diseaseId: "knee-osteoarthritis",
  positiveExamIds: ["oa-crepitus"],
  negativeExamIds: ["oa-no-hot-swelling"],
  redFlagIds: [],
  notes: "建议医生继续核对影像。"
};

describe("SqlJsCaseRepository", () => {
  let tempDir: string;

  beforeEach(async () => {
    tempDir = await mkdtemp(path.join(tmpdir(), "knee-case-repo-"));
  });

  afterEach(async () => {
    await rm(tempDir, { recursive: true, force: true });
  });

  it("creates, lists, updates, and deletes local visit cases", async () => {
    const repo = await SqlJsCaseRepository.create(path.join(tempDir, "cases.sqlite"));

    const created = await repo.createCase(sampleInput, "生成病历文本");
    expect(created.id).toBeTruthy();
    expect(created.patientName).toBe("李四");

    const listed = await repo.listCases();
    expect(listed).toHaveLength(1);
    expect(listed[0].recordText).toContain("生成病历文本");

    const updated = await repo.updateCase(created.id, {
      ...sampleInput,
      patientName: "李四-复核"
    }, "更新后的病历文本");
    expect(updated.patientName).toBe("李四-复核");
    expect(updated.updatedAt >= updated.createdAt).toBe(true);

    await repo.deleteCase(created.id);
    await expect(repo.getCase(created.id)).resolves.toBeNull();
    await expect(repo.listCases()).resolves.toEqual([]);
  });

  it("exposes the sqlite file path for backup", async () => {
    const dbPath = path.join(tempDir, "fixed.sqlite");
    const repo = await SqlJsCaseRepository.create(dbPath);

    expect(repo.databasePath).toBe(dbPath);
  });

  it("can resolve sql.js wasm files from a configured packaged resource directory", () => {
    const originalDistPath = process.env.SQL_JS_DIST_PATH;
    process.env.SQL_JS_DIST_PATH = "C:\\Program Files\\Tengtong\\resources";

    expect(resolveSqlJsFilePath("sql-wasm.wasm")).toBe("C:\\Program Files\\Tengtong\\resources\\sql-wasm.wasm");

    if (originalDistPath === undefined) {
      delete process.env.SQL_JS_DIST_PATH;
    } else {
      process.env.SQL_JS_DIST_PATH = originalDistPath;
    }
  });
});
