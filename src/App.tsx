import { useEffect, useMemo, useState, type ReactNode } from "react";
import {
  Activity,
  AlertTriangle,
  ArrowUp,
  ClipboardCheck,
  Copy,
  Database,
  FileText,
  HelpCircle,
  History,
  ListChecks,
  MapPinned,
  Save,
  Stethoscope,
  Trash2,
  X
} from "lucide-react";
import {
  buildGeneratedRecord,
  buildStructuredHistory,
  getChiefComplaintTemplates,
  getDiagnosisCandidates,
  getDiseaseById,
  getExamGuide,
  getJointOptions,
  getKneeDiseaseProfiles,
  getKneePainRegions,
  getRecommendedExamItems,
  getSafetyAlerts,
  redFlagOptions,
  type ConfirmedDiagnosis,
  type DiagnosisCandidate,
  type ExamFindingMap,
  type ExamFindingStatus,
  type ExamGuide,
  type ExamItem,
  type KneeSide,
  type PainRegion,
  type PainType,
  type StructuredHpiInput,
  type VisitCaseInput
} from "./domain/clinical";
import type { VisitCaseRecord } from "./storage/caseRepository";

type WorkflowMode = "location" | "disease";

const painTypeLabels: Record<PainType, string> = {
  chronic: "慢性疼痛",
  "acute-trauma": "急性外伤",
  "chronic-flare": "慢性伴近期加重"
};

const sideLabels: Record<KneeSide, string> = {
  left: "左膝",
  right: "右膝",
  bilateral: "双膝"
};

const onsetPatternOptions = ["逐渐起病", "急性起病", "反复发作", "慢性迁延"];
const painQualityOptions = ["酸胀", "刺痛", "钝痛", "锐痛", "烧灼样痛", "胀痛"];
const factorOptions = ["行走", "上下楼", "下蹲", "久坐后起立", "跑跳", "负重"];
const reliefOptions = ["休息", "热敷", "制动", "减少活动", "口服止痛药后"];
const associatedOptions = ["卡顿", "弹响", "绞锁", "肿胀", "打软腿", "活动受限"];
const dangerOptions = ["无发热", "无不能负重", "无明显畸形", "无夜间静息痛", "无神经血管异常"];

const createStructuredHpi = (kneeSide: KneeSide = "right", painRegions: string[] = []): StructuredHpiInput => ({
  kneeSide,
  onsetTime: "1周前",
  onsetPattern: "逐渐起病",
  trigger: "",
  painRegions,
  painQuality: ["酸胀"],
  painScore: "5",
  course: "",
  aggravatingFactors: [],
  relievingFactors: [],
  associatedSymptoms: [],
  neurologicSymptoms: ["无麻木无力"],
  skinChanges: ["无明显红肿热胀"],
  functionalImpact: "",
  priorCare: "",
  dangerScreening: [],
  patientWords: ""
});

const createEmptyInput = (): VisitCaseInput => ({
  patientName: "",
  gender: "",
  age: "",
  chiefComplaint: "",
  history: "",
  pastHistory: "",
  painType: "chronic",
  diseaseId: "knee-osteoarthritis",
  positiveExamIds: [],
  negativeExamIds: [],
  redFlagIds: [],
  notes: "",
  kneeSide: "right",
  painRegionIds: [],
  examFindings: {},
  structuredHpi: createStructuredHpi()
});

const parseSavedInput = (record: VisitCaseRecord): VisitCaseInput => {
  try {
    const parsed = JSON.parse(record.inputJson) as VisitCaseInput;
    return {
      ...createEmptyInput(),
      ...parsed,
      structuredHpi: {
        ...createStructuredHpi(parsed.kneeSide ?? "right"),
        ...(parsed.structuredHpi ?? {})
      },
      examFindings: parsed.examFindings ?? {}
    };
  } catch {
    return createEmptyInput();
  }
};

const regionNamesFor = (regionIds: string[], regions: PainRegion[]): string[] =>
  regionIds.map((id) => regions.find((region) => region.id === id)?.name).filter((name): name is string => Boolean(name));

const makeChiefComplaint = (kneeSide: KneeSide, regionNames: string[]): string => {
  const regionText = regionNames.length > 0 ? `${regionNames.join("、")}` : "";
  return `${sideLabels[kneeSide]}${regionText}疼痛`;
};

export function App() {
  const [selectedJointId, setSelectedJointId] = useState<string | null>(null);
  const [workflowMode, setWorkflowMode] = useState<WorkflowMode>("location");
  const [input, setInput] = useState<VisitCaseInput>(() => createEmptyInput());
  const [recordText, setRecordText] = useState("");
  const [savedCases, setSavedCases] = useState<VisitCaseRecord[]>([]);
  const [editingCaseId, setEditingCaseId] = useState<string | null>(null);
  const [databasePath, setDatabasePath] = useState("浏览器预览模式不保存到本机数据库");
  const [saveStatus, setSaveStatus] = useState("");
  const [copyStatus, setCopyStatus] = useState("");
  const [selectedChiefComplaintTemplateId, setSelectedChiefComplaintTemplateId] = useState("");
  const [activeExamGuide, setActiveExamGuide] = useState<ExamGuide | null>(null);
  const [diagnosisDraft, setDiagnosisDraft] = useState<ConfirmedDiagnosis[] | null>(null);
  const [diagnosisSelectValue, setDiagnosisSelectValue] = useState("");

  const joints = getJointOptions();
  const regions = getKneePainRegions();
  const diseases = getKneeDiseaseProfiles();
  const selectedDisease = useMemo(() => getDiseaseById(input.diseaseId), [input.diseaseId]);
  const selectedRegionIds = input.painRegionIds ?? [];
  const selectedRegionNames = useMemo(() => regionNamesFor(selectedRegionIds, regions), [regions, selectedRegionIds]);
  const structuredHpi = input.structuredHpi ?? createStructuredHpi(input.kneeSide ?? "right", selectedRegionNames);
  const examFindings = input.examFindings ?? {};
  const recommendedExams = useMemo(() => getRecommendedExamItems(selectedRegionIds), [selectedRegionIds]);
  const diagnosisCandidates = useMemo(
    () => getDiagnosisCandidates(selectedRegionIds, examFindings),
    [selectedRegionIds, examFindings]
  );
  const chiefComplaintTemplates = useMemo(() => getChiefComplaintTemplates(input.diseaseId), [input.diseaseId]);
  const alerts = useMemo(
    () => getSafetyAlerts({ painType: input.painType, redFlagIds: input.redFlagIds }),
    [input.painType, input.redFlagIds]
  );
  const hpiPreview = useMemo(() => buildStructuredHistory({ ...structuredHpi, painRegions: selectedRegionNames }), [structuredHpi, selectedRegionNames]);

  useEffect(() => {
    void refreshSavedCases();
    void window.kneeAssistant?.getDatabasePath().then(setDatabasePath);
  }, []);

  const refreshSavedCases = async () => {
    const cases = await window.kneeAssistant?.listCases();
    if (cases) {
      setSavedCases(cases);
    }
  };

  const updateInput = <K extends keyof VisitCaseInput>(key: K, value: VisitCaseInput[K]) => {
    setInput((current) => ({ ...current, [key]: value }));
  };

  const updateStructuredHpi = <K extends keyof StructuredHpiInput>(key: K, value: StructuredHpiInput[K]) => {
    setInput((current) => ({
      ...current,
      structuredHpi: {
        ...(current.structuredHpi ?? createStructuredHpi(current.kneeSide ?? "right", selectedRegionNames)),
        [key]: value
      }
    }));
  };

  const setKneeSide = (kneeSide: KneeSide) => {
    setInput((current) => {
      const regionNames = regionNamesFor(current.painRegionIds ?? [], regions);
      const currentHpi = current.structuredHpi ?? createStructuredHpi(kneeSide, regionNames);
      const shouldReplaceComplaint = !current.chiefComplaint || current.chiefComplaint === makeChiefComplaint(current.kneeSide ?? "right", regionNames);
      return {
        ...current,
        kneeSide,
        chiefComplaint: shouldReplaceComplaint ? makeChiefComplaint(kneeSide, regionNames) : current.chiefComplaint,
        structuredHpi: {
          ...currentHpi,
          kneeSide,
          painRegions: regionNames
        }
      };
    });
  };

  const togglePainRegion = (regionId: string) => {
    setInput((current) => {
      const currentIds = current.painRegionIds ?? [];
      const nextIds = currentIds.includes(regionId) ? currentIds.filter((id) => id !== regionId) : [...currentIds, regionId];
      const currentRegionNames = regionNamesFor(currentIds, regions);
      const nextRegionNames = regionNamesFor(nextIds, regions);
      const kneeSide = current.kneeSide ?? "right";
      const shouldReplaceComplaint = !current.chiefComplaint || current.chiefComplaint === makeChiefComplaint(kneeSide, currentRegionNames);
      return {
        ...current,
        chiefComplaint: shouldReplaceComplaint ? makeChiefComplaint(kneeSide, nextRegionNames) : current.chiefComplaint,
        painRegionIds: nextIds,
        structuredHpi: {
          ...(current.structuredHpi ?? createStructuredHpi(kneeSide, nextRegionNames)),
          kneeSide,
          painRegions: nextRegionNames
        }
      };
    });
    setRecordText("");
  };

  const setExamFinding = (examId: string, status: ExamFindingStatus) => {
    setInput((current) => {
      const currentStatus = current.examFindings?.[examId] ?? "unknown";
      const nextStatus: ExamFindingStatus = currentStatus === status ? "unknown" : status;
      return {
        ...current,
        examFindings: {
          ...(current.examFindings ?? {}),
          [examId]: nextStatus
        }
      };
    });
    setRecordText("");
  };

  const toggleArrayField = <K extends "redFlagIds">(key: K, id: string) => {
    setInput((current) => {
      const exists = current[key].includes(id);
      return {
        ...current,
        [key]: exists ? current[key].filter((item) => item !== id) : [...current[key], id]
      };
    });
  };

  const toggleQuickExam = (key: "positiveExamIds" | "negativeExamIds", id: string) => {
    setInput((current) => {
      const exists = current[key].includes(id);
      return {
        ...current,
        [key]: exists ? current[key].filter((item) => item !== id) : [...current[key], id]
      };
    });
  };

  const handleDiseaseChange = (diseaseId: string) => {
    setInput((current) => ({
      ...current,
      diseaseId,
      positiveExamIds: [],
      negativeExamIds: []
    }));
    setSelectedChiefComplaintTemplateId("");
    setRecordText("");
  };

  const handleChiefComplaintTemplateChange = (templateId: string) => {
    setSelectedChiefComplaintTemplateId(templateId);
    const template = chiefComplaintTemplates.find((item) => item.id === templateId);
    if (template) {
      updateInput("chiefComplaint", template.text);
    }
  };

  const openDiagnosisConfirmation = () => {
    const firstCandidate = diagnosisCandidates.find((candidate) => candidate.layer !== "red-flag") ?? diagnosisCandidates[0];
    const fallback = firstCandidate ? { id: firstCandidate.id, name: firstCandidate.name } : { id: input.diseaseId, name: selectedDisease.name };
    setDiagnosisDraft(input.confirmedDiagnoses && input.confirmedDiagnoses.length > 0 ? input.confirmedDiagnoses : [fallback]);
    setDiagnosisSelectValue("");
  };

  const generateQuickRecord = () => {
    const generated = buildGeneratedRecord(input);
    setRecordText(generated.recordText);
    setSaveStatus("");
    setCopyStatus("");
  };

  const generateLocationRecord = (confirmedDiagnoses: ConfirmedDiagnosis[]) => {
    const firstDiagnosis = confirmedDiagnoses[0];
    const nextInput: VisitCaseInput = {
      ...input,
      diseaseId: firstDiagnosis?.id ?? input.diseaseId,
      chiefComplaint: input.chiefComplaint || makeChiefComplaint(input.kneeSide ?? "right", selectedRegionNames),
      kneeSide: input.kneeSide ?? "right",
      painRegionIds: selectedRegionIds,
      examFindings,
      structuredHpi: {
        ...structuredHpi,
        painRegions: selectedRegionNames
      },
      confirmedDiagnoses
    };
    const generated = buildGeneratedRecord(nextInput);
    setInput(nextInput);
    setRecordText(generated.recordText);
    setDiagnosisDraft(null);
    setSaveStatus("");
    setCopyStatus("");
  };

  const handleGenerateRecord = () => {
    if (workflowMode === "location") {
      openDiagnosisConfirmation();
      return;
    }
    generateQuickRecord();
  };

  const saveRecord = async () => {
    if (!window.kneeAssistant) {
      setSaveStatus("当前是浏览器预览模式，桌面版可保存到本机数据库。");
      return;
    }

    const text = recordText || buildGeneratedRecord(input).recordText;
    if (editingCaseId) {
      const updated = await window.kneeAssistant.updateCase(editingCaseId, input);
      setRecordText(updated.recordText);
      setSaveStatus("已更新本机病历。");
    } else {
      const created = await window.kneeAssistant.createCase(input);
      setEditingCaseId(created.id);
      setRecordText(created.recordText || text);
      setSaveStatus("已保存到本机数据库。");
    }
    await refreshSavedCases();
  };

  const copyRecord = async () => {
    const text = recordText || buildGeneratedRecord(input).recordText;
    await navigator.clipboard.writeText(text);
    setRecordText(text);
    setCopyStatus("已复制，可粘贴到正式门诊病历系统。");
  };

  const loadCase = (record: VisitCaseRecord) => {
    setSelectedJointId("knee");
    setInput(parseSavedInput(record));
    setRecordText(record.recordText);
    setEditingCaseId(record.id);
    setSelectedChiefComplaintTemplateId("");
    setWorkflowMode("location");
    setSaveStatus("已载入历史病历，可继续修改。");
  };

  const deleteCase = async (id: string) => {
    await window.kneeAssistant?.deleteCase(id);
    if (editingCaseId === id) {
      setEditingCaseId(null);
      setRecordText("");
      setInput(createEmptyInput());
      setSelectedChiefComplaintTemplateId("");
    }
    await refreshSavedCases();
  };

  const resetCase = () => {
    setInput(createEmptyInput());
    setRecordText("");
    setEditingCaseId(null);
    setSelectedChiefComplaintTemplateId("");
    setSaveStatus("");
    setCopyStatus("");
    setDiagnosisDraft(null);
  };

  return (
    <main className="app-shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">本地单机 · 规则模板 · 医生确认</p>
          <h1>膝关节疼痛门诊助手</h1>
        </div>
        <div className="privacy-chip">
          <Database size={18} />
          <span title={databasePath}>{databasePath}</span>
        </div>
      </header>

      <section className="joint-band" aria-label="关节选择">
        {joints.map((joint) => (
          <button
            key={joint.id}
            className={`joint-tile ${selectedJointId === joint.id ? "active" : ""}`}
            disabled={!joint.enabled}
            onClick={() => setSelectedJointId(joint.id)}
          >
            <span>{joint.name}</span>
            <small>{joint.note}</small>
          </button>
        ))}
      </section>

      {selectedJointId === "knee" ? (
        <>
          <div className="mode-strip" role="group" aria-label="工作流模式">
            <button aria-pressed={workflowMode === "location"} onClick={() => setWorkflowMode("location")}>
              <MapPinned size={16} />
              按部位推理
            </button>
            <button aria-pressed={workflowMode === "disease"} onClick={() => setWorkflowMode("disease")}>
              <ListChecks size={16} />
              按疾病快捷
            </button>
          </div>

          {workflowMode === "location" ? (
            <section className="workspace location-workspace">
              <aside className="left-panel">
                <PanelTitle icon={<Stethoscope size={20} />} title="患者与现病史" />
                <PatientFields input={input} updateInput={updateInput} />
                <label>
                  疼痛类型
                  <select value={input.painType} onChange={(event) => updateInput("painType", event.target.value as PainType)}>
                    {Object.entries(painTypeLabels).map(([value, label]) => (
                      <option key={value} value={value}>
                        {label}
                      </option>
                    ))}
                  </select>
                </label>
                <SideSelector selected={input.kneeSide ?? "right"} onSelect={setKneeSide} />
                <StructuredHpiForm hpi={structuredHpi} updateHpi={updateStructuredHpi} preview={hpiPreview} />
                <RedFlagSection selectedIds={input.redFlagIds} onToggle={(id) => toggleArrayField("redFlagIds", id)} />
                <label>
                  既往史/相关病史
                  <textarea value={input.pastHistory} onChange={(event) => updateInput("pastHistory", event.target.value)} />
                </label>
                <label>
                  医生补充
                  <textarea value={input.notes} onChange={(event) => updateInput("notes", event.target.value)} />
                </label>
                <ActionRow onGenerate={handleGenerateRecord} onReset={resetCase} />
              </aside>

              <section className="center-panel">
                <PainMap regions={regions} selectedIds={selectedRegionIds} onToggle={togglePainRegion} />
                <ExamRecommendationPanel
                  exams={recommendedExams}
                  findings={examFindings}
                  onSetFinding={setExamFinding}
                  onOpenGuide={(examId) => setActiveExamGuide(getExamGuide(examId))}
                />
              </section>

              <aside className="right-panel">
                <DiagnosisPanel candidates={diagnosisCandidates} />
                <RecordPanel
                  recordText={recordText}
                  saveStatus={saveStatus}
                  copyStatus={copyStatus}
                  savedCases={savedCases}
                  onCopy={copyRecord}
                  onSave={saveRecord}
                  onLoad={loadCase}
                  onDelete={deleteCase}
                />
              </aside>
            </section>
          ) : (
            <section className="workspace">
              <DiseaseShortcutPanel
                input={input}
                diseases={diseases}
                selectedDisease={selectedDisease}
                alerts={alerts}
                templates={chiefComplaintTemplates}
                selectedTemplateId={selectedChiefComplaintTemplateId}
                updateInput={updateInput}
                onDiseaseChange={handleDiseaseChange}
                onTemplateChange={handleChiefComplaintTemplateChange}
                onToggleExam={toggleQuickExam}
                onToggleRedFlag={(id) => toggleArrayField("redFlagIds", id)}
                onGenerate={handleGenerateRecord}
                onReset={resetCase}
              />
              <aside className="right-panel">
                <RecordPanel
                  recordText={recordText}
                  saveStatus={saveStatus}
                  copyStatus={copyStatus}
                  savedCases={savedCases}
                  onCopy={copyRecord}
                  onSave={saveRecord}
                  onLoad={loadCase}
                  onDelete={deleteCase}
                />
              </aside>
            </section>
          )}
        </>
      ) : (
        <section className="empty-state">
          <Stethoscope size={42} />
          <h2>请选择膝关节开始</h2>
          <p>第一版先把膝关节做深做准，其他关节保留入口但暂不开放。</p>
        </section>
      )}

      {activeExamGuide && <ExamGuideDialog guide={activeExamGuide} onClose={() => setActiveExamGuide(null)} />}
      {diagnosisDraft && (
        <DiagnosisConfirmDialog
          candidates={diagnosisCandidates}
          draft={diagnosisDraft}
          selectValue={diagnosisSelectValue}
          onSelectValueChange={setDiagnosisSelectValue}
          onChange={setDiagnosisDraft}
          onCancel={() => setDiagnosisDraft(null)}
          onConfirm={generateLocationRecord}
        />
      )}
    </main>
  );
}

function PanelTitle({ icon, title }: { icon: ReactNode; title: string }) {
  return (
    <div className="panel-title">
      {icon}
      <h2>{title}</h2>
    </div>
  );
}

function PatientFields({
  input,
  updateInput
}: {
  input: VisitCaseInput;
  updateInput: <K extends keyof VisitCaseInput>(key: K, value: VisitCaseInput[K]) => void;
}) {
  return (
    <>
      <div className="field-grid">
        <label>
          姓名
          <input value={input.patientName} onChange={(event) => updateInput("patientName", event.target.value)} />
        </label>
        <label>
          性别
          <input value={input.gender} onChange={(event) => updateInput("gender", event.target.value)} />
        </label>
        <label>
          年龄
          <input value={input.age} onChange={(event) => updateInput("age", event.target.value)} />
        </label>
      </div>
      <label>
        主诉
        <input value={input.chiefComplaint} onChange={(event) => updateInput("chiefComplaint", event.target.value)} />
      </label>
    </>
  );
}

function SideSelector({ selected, onSelect }: { selected: KneeSide; onSelect: (side: KneeSide) => void }) {
  return (
    <section className="compact-section">
      <h3>患侧</h3>
      <div className="segmented">
        {(Object.keys(sideLabels) as KneeSide[]).map((side) => (
          <button key={side} aria-pressed={selected === side} onClick={() => onSelect(side)}>
            {sideLabels[side]}
          </button>
        ))}
      </div>
    </section>
  );
}

function StructuredHpiForm({
  hpi,
  updateHpi,
  preview
}: {
  hpi: StructuredHpiInput;
  updateHpi: <K extends keyof StructuredHpiInput>(key: K, value: StructuredHpiInput[K]) => void;
  preview: string;
}) {
  return (
    <section className="structured-hpi">
      <h3>结构化现病史</h3>
      <div className="field-grid two">
        <label>
          起病时间
          <input value={hpi.onsetTime} onChange={(event) => updateHpi("onsetTime", event.target.value)} />
        </label>
        <label>
          起病缓急
          <select value={hpi.onsetPattern} onChange={(event) => updateHpi("onsetPattern", event.target.value)}>
            {onsetPatternOptions.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
      </div>
      <label>
        诱因
        <input value={hpi.trigger} onChange={(event) => updateHpi("trigger", event.target.value)} />
      </label>
      <div className="field-grid two">
      <label>
        疼痛性质
        <ChipMultiSelect label="疼痛性质" options={painQualityOptions} values={hpi.painQuality} onChange={(values) => updateHpi("painQuality", values)} />
      </label>
        <label>
          疼痛评分
          <input value={hpi.painScore} onChange={(event) => updateHpi("painScore", event.target.value)} />
        </label>
      </div>
      <label>
        病程特点
        <input value={hpi.course} onChange={(event) => updateHpi("course", event.target.value)} />
      </label>
      <ChipMultiSelect label="加重因素" options={factorOptions} values={hpi.aggravatingFactors} onChange={(values) => updateHpi("aggravatingFactors", values)} />
      <ChipMultiSelect label="缓解因素" options={reliefOptions} values={hpi.relievingFactors} onChange={(values) => updateHpi("relievingFactors", values)} />
      <ChipMultiSelect label="伴随症状" options={associatedOptions} values={hpi.associatedSymptoms} onChange={(values) => updateHpi("associatedSymptoms", values)} />
      <ChipMultiSelect label="危险排查" options={dangerOptions} values={hpi.dangerScreening} onChange={(values) => updateHpi("dangerScreening", values)} />
      <label>
        麻木/无力
        <input value={hpi.neurologicSymptoms.join("、")} onChange={(event) => updateHpi("neurologicSymptoms", event.target.value ? [event.target.value] : [])} />
      </label>
      <label>
        皮肤红肿热胀
        <input value={hpi.skinChanges.join("、")} onChange={(event) => updateHpi("skinChanges", event.target.value ? [event.target.value] : [])} />
      </label>
      <label>
        功能影响
        <input value={hpi.functionalImpact} onChange={(event) => updateHpi("functionalImpact", event.target.value)} />
      </label>
      <label>
        既往检查治疗及效果
        <input value={hpi.priorCare} onChange={(event) => updateHpi("priorCare", event.target.value)} />
      </label>
      <label>
        患者自述补充
        <textarea value={hpi.patientWords} onChange={(event) => updateHpi("patientWords", event.target.value)} />
      </label>
      <div className="hpi-preview">
        <strong>现病史预览</strong>
        <p>{preview}</p>
      </div>
    </section>
  );
}

function ChipMultiSelect({
  label,
  options,
  values,
  onChange
}: {
  label: string;
  options: string[];
  values: string[];
  onChange: (values: string[]) => void;
}) {
  const toggle = (option: string) => {
    onChange(values.includes(option) ? values.filter((value) => value !== option) : [...values, option]);
  };

  return (
    <fieldset className="chip-multiselect">
      <legend>{label}</legend>
      <div>
        {options.map((item) => (
          <label key={item} className={`choice-chip ${values.includes(item) ? "checked" : ""}`}>
            <input type="checkbox" aria-label={`${label} ${item}`} checked={values.includes(item)} onChange={() => toggle(item)} />
            <span>{item}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function PainMap({ regions, selectedIds, onToggle }: { regions: PainRegion[]; selectedIds: string[]; onToggle: (id: string) => void }) {
  const anterior = regions.filter((region) => region.view === "anterior");
  const posterior = regions.filter((region) => region.view === "posterior");
  return (
    <section className="pain-map-panel">
      <div className="clinical-header">
        <div>
          <p className="eyebrow">先定位，再体查</p>
          <h2>疼痛定位</h2>
        </div>
        <span className="count-chip">{selectedIds.length} 个区域</span>
      </div>
      <div className="knee-maps">
        <KneeViewPanel title="正面" regions={anterior} selectedIds={selectedIds} onToggle={onToggle} />
        <KneeViewPanel title="背面" regions={posterior} selectedIds={selectedIds} onToggle={onToggle} />
      </div>
    </section>
  );
}

function KneeViewPanel({
  title,
  regions,
  selectedIds,
  onToggle
}: {
  title: string;
  regions: PainRegion[];
  selectedIds: string[];
  onToggle: (id: string) => void;
}) {
  const isAnterior = title === "正面";
  const imagePath = isAnterior ? "/assets/knee-map/knee-anterior.png" : "/assets/knee-map/knee-posterior.png";
  const altText = isAnterior ? "膝关节正面定位底图" : "膝关节背面定位底图";

  return (
    <section className="knee-view">
      <h3>{title}</h3>
      <div className="knee-silhouette" aria-label={`${title}膝关节疼痛区域`}>
        <img className="knee-map-image" src={imagePath} alt={altText} />
        {regions.map((region) => (
          <button
            key={region.id}
            aria-label={region.name}
            className={`region-dot region-${region.id} ${selectedIds.includes(region.id) ? "selected" : ""}`}
            onClick={() => onToggle(region.id)}
            title={region.description}
          >
            {region.name}
          </button>
        ))}
      </div>
    </section>
  );
}

function ExamRecommendationPanel({
  exams,
  findings,
  onSetFinding,
  onOpenGuide
}: {
  exams: ExamItem[];
  findings: ExamFindingMap;
  onSetFinding: (examId: string, status: ExamFindingStatus) => void;
  onOpenGuide: (examId: string) => void;
}) {
  return (
    <section className="exam-recommendation-panel">
      <PanelTitle icon={<ClipboardCheck size={18} />} title="推荐体查" />
      {exams.length === 0 ? (
        <p className="empty-note">请先在膝关节图上选择疼痛区域。</p>
      ) : (
        <div className="exam-table">
          {exams.map((exam) => {
            const status = findings[exam.id] ?? "unknown";
            return (
              <article key={exam.id} className={`exam-row status-${status}`}>
                <div>
                  <strong>{exam.name}</strong>
                  <small>{exam.purpose}</small>
                </div>
                <div className="tri-state" role="group" aria-label={`${exam.name}结果`}>
                  <button aria-label={`${exam.name} 未查`} aria-pressed={status === "unknown"} onClick={() => onSetFinding(exam.id, "unknown")}>
                    未查
                  </button>
                  <button aria-label={`${exam.name} 阳性`} aria-pressed={status === "positive"} onClick={() => onSetFinding(exam.id, "positive")}>
                    阳性
                  </button>
                  <button aria-label={`${exam.name} 阴性`} aria-pressed={status === "negative"} onClick={() => onSetFinding(exam.id, "negative")}>
                    阴性
                  </button>
                </div>
                <button className="guide-button" aria-label={`${exam.name}说明`} onClick={() => onOpenGuide(exam.id)} title="查看体查方法">
                  <HelpCircle size={17} />
                </button>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}

function DiagnosisPanel({ candidates }: { candidates: DiagnosisCandidate[] }) {
  return (
    <section className="diagnosis-panel">
      <PanelTitle icon={<Activity size={18} />} title="候选诊断" />
      <div className="diagnosis-list">
        {candidates.map((candidate) => {
          const tone = displayTone(candidate);
          return (
            <article
              key={candidate.id}
              data-testid={`diagnosis-${candidate.id}`}
              className={`diagnosis-card tone-${tone} layer-${candidate.layer}`}
            >
              <div className="diagnosis-title">
                <strong>{candidate.name}</strong>
                <span>{layerLabel(candidate.layer)}</span>
              </div>
              <p>{candidate.typicalSymptoms.join("；")}</p>
              <small>匹配分：{candidate.score}</small>
              {candidate.supportEvidence.length > 0 && <em>支持：{candidate.supportEvidence.join("、")}</em>}
              {candidate.againstEvidence.length > 0 && <em>不支持：{candidate.againstEvidence.join("、")}</em>}
              {candidate.redFlags.length > 0 && <small className="danger-text">红旗：{candidate.redFlags.slice(0, 2).join("、")}</small>}
            </article>
          );
        })}
      </div>
    </section>
  );
}

function displayTone(candidate: DiagnosisCandidate): "strong" | "normal" | "muted" | "danger" {
  if (candidate.layer === "red-flag") return "danger";
  if (candidate.againstEvidence.length > 0) return "muted";
  if (candidate.supportEvidence.length > 0 && candidate.score >= 7) return "strong";
  return "normal";
}

function layerLabel(layer: DiagnosisCandidate["layer"]): string {
  if (layer === "common") return "常见";
  if (layer === "differential") return "鉴别";
  return "红旗";
}

function reviewStatusLabel(status: ExamGuide["reviewStatus"]): string {
  if (status === "doctor-approved") return "医生已审核";
  if (status === "source-checked") return "来源已核对，待医生审核";
  return "草稿，待来源核对";
}

function RedFlagSection({ selectedIds, onToggle }: { selectedIds: string[]; onToggle: (id: string) => void }) {
  return (
    <section className="red-flags">
      <h3>红旗征象</h3>
      <div className="check-grid">
        {redFlagOptions.map((flag) => (
          <label key={flag.id} className="check-card compact">
            <input type="checkbox" checked={selectedIds.includes(flag.id)} onChange={() => onToggle(flag.id)} />
            <span>{flag.label}</span>
          </label>
        ))}
      </div>
    </section>
  );
}

function ActionRow({ onGenerate, onReset }: { onGenerate: () => void; onReset: () => void }) {
  return (
    <div className="action-row">
      <button className="primary-action" onClick={onGenerate}>
        <FileText size={18} />
        生成病历
      </button>
      <button className="ghost-action" onClick={onReset}>
        新建
      </button>
    </div>
  );
}

function DiseaseShortcutPanel({
  input,
  diseases,
  selectedDisease,
  alerts,
  templates,
  selectedTemplateId,
  updateInput,
  onDiseaseChange,
  onTemplateChange,
  onToggleExam,
  onToggleRedFlag,
  onGenerate,
  onReset
}: {
  input: VisitCaseInput;
  diseases: ReturnType<typeof getKneeDiseaseProfiles>;
  selectedDisease: ReturnType<typeof getDiseaseById>;
  alerts: ReturnType<typeof getSafetyAlerts>;
  templates: ReturnType<typeof getChiefComplaintTemplates>;
  selectedTemplateId: string;
  updateInput: <K extends keyof VisitCaseInput>(key: K, value: VisitCaseInput[K]) => void;
  onDiseaseChange: (diseaseId: string) => void;
  onTemplateChange: (templateId: string) => void;
  onToggleExam: (key: "positiveExamIds" | "negativeExamIds", id: string) => void;
  onToggleRedFlag: (id: string) => void;
  onGenerate: () => void;
  onReset: () => void;
}) {
  return (
    <>
      <aside className="left-panel">
        <PanelTitle icon={<Stethoscope size={20} />} title="按疾病快捷" />
        <PatientFields input={input} updateInput={updateInput} />
        <label>
          疼痛类型
          <select value={input.painType} onChange={(event) => updateInput("painType", event.target.value as PainType)}>
            {Object.entries(painTypeLabels).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>
        <label>
          疑似疾病
          <select value={input.diseaseId} onChange={(event) => onDiseaseChange(event.target.value)}>
            {diseases.map((disease) => (
              <option key={disease.id} value={disease.id}>
                {disease.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          主诉模板
          <select value={selectedTemplateId} onChange={(event) => onTemplateChange(event.target.value)}>
            <option value="">选择常见主诉模板</option>
            {templates.map((template) => (
              <option key={template.id} value={template.id}>
                {template.text}
              </option>
            ))}
          </select>
        </label>
        <label>
          现病史
          <textarea value={input.history} onChange={(event) => updateInput("history", event.target.value)} />
        </label>
        <label>
          既往史/相关病史
          <textarea value={input.pastHistory} onChange={(event) => updateInput("pastHistory", event.target.value)} />
        </label>
        <label>
          医生补充
          <textarea value={input.notes} onChange={(event) => updateInput("notes", event.target.value)} />
        </label>
        <ActionRow onGenerate={onGenerate} onReset={onReset} />
      </aside>

      <section className="center-panel">
        <div className="clinical-header">
          <div>
            <p className="eyebrow">当前方向</p>
            <h2>{selectedDisease.name}</h2>
          </div>
          <span className={`category ${selectedDisease.category}`}>{selectedDisease.category}</span>
        </div>
        <div className="info-strip">
          {selectedDisease.typicalSymptoms.map((symptom) => (
            <span key={symptom}>{symptom}</span>
          ))}
        </div>
        {alerts.length > 0 && (
          <div className="alert-stack">
            {alerts.map((alert) => (
              <div key={alert.id} className={`alert ${alert.severity}`}>
                <AlertTriangle size={18} />
                <div>
                  <strong>{alert.title}</strong>
                  <p>{alert.detail}</p>
                </div>
              </div>
            ))}
          </div>
        )}
        <div className="exam-columns">
          <ExamChecklist
            title="支持诊断的阳性体征"
            icon={<ClipboardCheck size={18} />}
            items={selectedDisease.supportiveSigns}
            selectedIds={input.positiveExamIds}
            suffix="阳性"
            onToggle={(id) => onToggleExam("positiveExamIds", id)}
          />
          <ExamChecklist
            title="应记录的阴性体征"
            icon={<Activity size={18} />}
            items={selectedDisease.negativeSigns}
            selectedIds={input.negativeExamIds}
            suffix="阴性"
            onToggle={(id) => onToggleExam("negativeExamIds", id)}
          />
        </div>
        <RedFlagSection selectedIds={input.redFlagIds} onToggle={onToggleRedFlag} />
        <section className="differentials">
          <h3>易混淆诊断</h3>
          <div className="tag-list">
            {selectedDisease.differentials.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </section>
      </section>
    </>
  );
}

function ExamChecklist({
  title,
  icon,
  items,
  selectedIds,
  suffix,
  onToggle
}: {
  title: string;
  icon: ReactNode;
  items: ExamItem[];
  selectedIds: string[];
  suffix: "阳性" | "阴性";
  onToggle: (id: string) => void;
}) {
  return (
    <section className="exam-box">
      <h3>
        {icon}
        {title}
      </h3>
      <div className="check-stack">
        {items.map((item) => (
          <label key={item.id} className="check-card">
            <input
              type="checkbox"
              aria-label={`${item.name}${suffix}`}
              checked={selectedIds.includes(item.id)}
              onChange={() => onToggle(item.id)}
            />
            <span>
              <strong>{item.name}</strong>
              <small>{suffix === "阳性" ? item.positiveMeaning : item.negativeTemplate}</small>
            </span>
            <em>{suffix}</em>
          </label>
        ))}
      </div>
    </section>
  );
}

function RecordPanel({
  recordText,
  saveStatus,
  copyStatus,
  savedCases,
  onCopy,
  onSave,
  onLoad,
  onDelete
}: {
  recordText: string;
  saveStatus: string;
  copyStatus: string;
  savedCases: VisitCaseRecord[];
  onCopy: () => void;
  onSave: () => void;
  onLoad: (record: VisitCaseRecord) => void;
  onDelete: (id: string) => void;
}) {
  return (
    <section className="record-panel">
      <div className="output-actions">
        <button className="icon-action" onClick={onCopy} title="复制病历">
          <Copy size={18} />
        </button>
        <button className="icon-action" onClick={onSave} title="保存到本机">
          <Save size={18} />
        </button>
      </div>
      <pre data-testid="record-output" className="record-output">
        {recordText || "点击“生成病历”后，这里会出现可复制的门诊病历草稿。"}
      </pre>
      {(saveStatus || copyStatus) && <p className="status-line">{saveStatus || copyStatus}</p>}

      <section className="history-list">
        <PanelTitle icon={<History size={18} />} title="本机历史" />
        {savedCases.length === 0 ? (
          <p className="empty-note">暂无本机保存病历。</p>
        ) : (
          savedCases.map((item) => (
            <article key={item.id} className="history-item">
              <button onClick={() => onLoad(item)}>
                <strong>{item.patientName || "未命名患者"}</strong>
                <span>{item.chiefComplaint || "无主诉"}</span>
                <small>{new Date(item.updatedAt).toLocaleString("zh-CN")}</small>
              </button>
              <button className="delete-button" onClick={() => onDelete(item.id)} title="删除病历">
                <Trash2 size={16} />
              </button>
            </article>
          ))
        )}
      </section>
    </section>
  );
}

function ExamGuideDialog({ guide, onClose }: { guide: ExamGuide; onClose: () => void }) {
  return (
    <div className="modal-backdrop">
      <section className="modal-card exam-guide-modal" role="dialog" aria-modal="true" aria-label={guide.title}>
        <div className="modal-header">
          <div>
            <p className="eyebrow">体查说明</p>
            <h2>{guide.title}</h2>
          </div>
          <button className="icon-action" onClick={onClose} title="关闭">
            <X size={18} />
          </button>
        </div>
        <div className="guide-layout">
          <img src={guide.diagramPath} alt={`${guide.title}示意图`} />
          <div>
            <div className={`review-badge status-${guide.reviewStatus}`}>{reviewStatusLabel(guide.reviewStatus)}</div>
            <p>{guide.purpose}</p>
            <h3>操作步骤</h3>
            <ol>
              {guide.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <h3>阳性判断</h3>
            <p>{guide.positiveFinding}</p>
            <h3>注意事项</h3>
            <ul>
              {guide.cautions.map((caution) => (
                <li key={caution}>{caution}</li>
              ))}
            </ul>
            <h3>来源</h3>
            <ul className="source-list">
              {guide.sourceRefs.map((source) => (
                <li key={`${source.title}-${source.url}`}>
                  <a href={source.url} target="_blank" rel="noreferrer">
                    {source.title}
                  </a>
                  <span>{source.note}</span>
                </li>
              ))}
            </ul>
            <p className="last-reviewed">最近来源核对：{guide.lastReviewedAt}</p>
            <p className="audit-note">{guide.imageAuditNote}</p>
          </div>
        </div>
      </section>
    </div>
  );
}

function DiagnosisConfirmDialog({
  candidates,
  draft,
  selectValue,
  onSelectValueChange,
  onChange,
  onCancel,
  onConfirm
}: {
  candidates: DiagnosisCandidate[];
  draft: ConfirmedDiagnosis[];
  selectValue: string;
  onSelectValueChange: (value: string) => void;
  onChange: (draft: ConfirmedDiagnosis[]) => void;
  onCancel: () => void;
  onConfirm: (draft: ConfirmedDiagnosis[]) => void;
}) {
  const available = candidates.filter((candidate) => candidate.layer !== "red-flag" && !draft.some((item) => item.id === candidate.id));

  const addDiagnosis = (id: string) => {
    const candidate = candidates.find((item) => item.id === id);
    if (!candidate) return;
    onChange([...draft, { id: candidate.id, name: candidate.name }]);
    onSelectValueChange("");
  };

  const moveUp = (index: number) => {
    if (index === 0) return;
    const next = [...draft];
    [next[index - 1], next[index]] = [next[index], next[index - 1]];
    onChange(next);
  };

  const remove = (id: string) => {
    const next = draft.filter((item) => item.id !== id);
    onChange(next.length > 0 ? next : draft);
  };

  return (
    <div className="modal-backdrop">
      <section className="modal-card diagnosis-confirm-modal" role="dialog" aria-modal="true" aria-label="确认诊断">
        <div className="modal-header">
          <div>
            <p className="eyebrow">生成病历前</p>
            <h2>确认诊断</h2>
          </div>
          <button className="icon-action" onClick={onCancel} title="关闭">
            <X size={18} />
          </button>
        </div>
        <label>
          添加诊断
          <select value={selectValue} onChange={(event) => addDiagnosis(event.target.value)}>
            <option value="">选择候选诊断</option>
            {available.map((candidate) => (
              <option key={candidate.id} value={candidate.id}>
                {candidate.name}
              </option>
            ))}
          </select>
        </label>
        <div className="confirmed-list">
          {draft.map((diagnosis, index) => (
            <article key={diagnosis.id}>
              <span>{index + 1}</span>
              <strong>{diagnosis.name}</strong>
              <button aria-label={`上移 ${diagnosis.name}`} disabled={index === 0} onClick={() => moveUp(index)}>
                <ArrowUp size={16} />
              </button>
              <button aria-label={`移除 ${diagnosis.name}`} disabled={draft.length === 1} onClick={() => remove(diagnosis.id)}>
                <X size={16} />
              </button>
            </article>
          ))}
        </div>
        <div className="modal-actions">
          <button className="ghost-action" onClick={onCancel}>
            取消
          </button>
          <button className="primary-action" onClick={() => onConfirm(draft)}>
            确认生成
          </button>
        </div>
      </section>
    </div>
  );
}
