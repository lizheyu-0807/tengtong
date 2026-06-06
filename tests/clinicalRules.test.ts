import {
  buildGeneratedRecord,
  buildPatientEducation,
  buildStructuredHistory,
  getDiagnosisCandidates,
  getEnabledJoints,
  getChiefComplaintTemplates,
  getExamGuide,
  getJointOptions,
  getKneeDiseaseProfiles,
  getKneePainRegions,
  getPatientEducationTemplate,
  getRecommendedExamItems,
  getSafetyAlerts,
  type ExamFindingMap,
  type StructuredHpiInput,
  type VisitCaseInput
} from "../src/domain/clinical";

describe("joint selection", () => {
  it("only enables the knee joint in the first version", () => {
    const joints = getJointOptions();

    expect(getEnabledJoints(joints).map((joint) => joint.id)).toEqual(["knee"]);
    expect(joints.filter((joint) => !joint.enabled)).toHaveLength(joints.length - 1);
  });
});

describe("knee disease profiles", () => {
  it("provides exam reminders, negative findings, differentials, and red flags for every disease", () => {
    const diseases = getKneeDiseaseProfiles();

    expect(diseases.length).toBeGreaterThanOrEqual(10);
    for (const disease of diseases) {
      expect(disease.supportiveSigns.length).toBeGreaterThan(0);
      expect(disease.negativeSigns.length).toBeGreaterThan(0);
      expect(disease.differentials.length).toBeGreaterThan(0);
      expect(disease.redFlags.length).toBeGreaterThan(0);
    }
  });
});

describe("chief complaint templates", () => {
  it("provides disease-specific chief complaint templates for every knee disease", () => {
    const diseases = getKneeDiseaseProfiles();

    for (const disease of diseases) {
      const templates = getChiefComplaintTemplates(disease.id);
      expect(templates.length).toBeGreaterThanOrEqual(3);
      for (const template of templates) {
        expect(template.text).toContain("膝");
        expect(template.diseaseId).toBe(disease.id);
      }
    }
  });

  it("includes acute twist templates for meniscus injury", () => {
    const templates = getChiefComplaintTemplates("meniscus-injury");

    expect(templates.map((template) => template.text)).toContain("右膝扭伤后疼痛2天");
  });
});

describe("safety alerts", () => {
  it("shows Ottawa Knee Rule reminders for acute trauma", () => {
    const alerts = getSafetyAlerts({
      painType: "acute-trauma",
      redFlagIds: []
    });
    const alertText = alerts.map((alert) => `${alert.title} ${alert.detail}`).join(" ");

    expect(alerts.some((alert) => alert.title.includes("Ottawa"))).toBe(true);
    expect(alertText).toContain("不能负重");
  });

  it("prioritizes urgent evaluation when red flags are selected", () => {
    const alerts = getSafetyAlerts({
      painType: "chronic",
      redFlagIds: ["fever", "neurovascular-deficit"]
    });
    const alertText = alerts.map((alert) => `${alert.title} ${alert.detail}`).join(" ");

    expect(alertText).toContain("优先");
    expect(alertText).toContain("感染");
    expect(alertText).toContain("神经血管");
  });
});

describe("location-driven knee workflow", () => {
  it("defines ten selectable knee pain regions across anterior and posterior views", () => {
    const regions = getKneePainRegions();

    expect(regions).toHaveLength(10);
    expect(regions.some((region) => region.view === "anterior" && region.id === "patellar-tendon")).toBe(true);
    expect(regions.some((region) => region.view === "posterior" && region.id === "popliteal")).toBe(true);
    for (const region of regions) {
      expect(region.commonDiagnosisIds.length).toBeGreaterThan(0);
      expect(region.redFlagDiagnosisIds.length).toBeGreaterThan(0);
      expect(region.recommendedExamIds.length).toBeGreaterThan(0);
    }
  });

  it("recommends unique exam items for multiple selected pain regions", () => {
    const exams = getRecommendedExamItems(["medial-joint-line", "pes-anserine"]);

    expect(exams.map((exam) => exam.id)).toContain("meniscus-mcmurray");
    expect(exams.map((exam) => exam.id)).toContain("pes-local-tenderness");
    expect(new Set(exams.map((exam) => exam.id)).size).toBe(exams.length);
  });

  it("keeps red flag diagnoses visible while ranking common diagnoses by findings", () => {
    const findings: ExamFindingMap = {
      "meniscus-mcmurray": "positive",
      "meniscus-no-lachman": "negative",
      "pes-local-tenderness": "negative"
    };

    const candidates = getDiagnosisCandidates(["medial-joint-line", "pes-anserine"], findings);

    expect(candidates[0].id).toBe("meniscus-injury");
    expect(candidates.find((candidate) => candidate.id === "pes-anserine-bursitis")?.matchTone).toBe("muted");
    expect(candidates.some((candidate) => candidate.layer === "red-flag" && candidate.id === "septic-arthritis-warning")).toBe(true);
  });

  it("provides text guidance and a diagram path for common exam guides", () => {
    const guide = getExamGuide("meniscus-mcmurray");

    expect(guide.title).toBe("McMurray试验");
    expect(guide.steps.length).toBeGreaterThan(2);
    expect(guide.positiveFinding).toContain("疼痛");
    expect(guide.diagramPath).toBe("/assets/exam-guides/generated/meniscus-mcmurray.png");
    expect(guide.sourceRefs.length).toBeGreaterThan(0);
    expect(guide.sourceRefs.map((source) => source.title).join(" ")).toContain("AAFP");
    expect(guide.reviewStatus).toBe("source-checked");
    expect(guide.lastReviewedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  it("marks common exam guide text as source-checked but still pending doctor approval", () => {
    const guideIds = ["meniscus-mcmurray", "meniscus-thessaly", "acl-lachman", "cl-varus-valgus", "pf-grind"];

    for (const guideId of guideIds) {
      const guide = getExamGuide(guideId);

      expect(guide.sourceRefs.length).toBeGreaterThan(0);
      expect(guide.reviewStatus).toBe("source-checked");
      expect(guide.reviewStatus).not.toBe("doctor-approved");
      expect(guide.imageAuditNote).toContain("占位");
    }
  });

  it("uses a specific palpation guide for patellar or quadriceps tendon pole tenderness", () => {
    const guide = getExamGuide("tendon-pole-tenderness");

    expect(guide.title).toBe("髌骨下极/上极压痛");
    expect(guide.steps.join(" ")).toContain("髌腱");
    expect(guide.steps.join(" ")).toContain("股四头肌腱");
    expect(guide.steps.join(" ")).toContain("胫骨结节");
    expect(guide.steps.join(" ")).not.toContain("按常规体格检查方法完成该项目");
    expect(guide.positiveFinding).toContain("患者熟悉疼痛");
    expect(guide.cautions.join(" ")).toContain("不能主动伸膝");
    expect(guide.diagramPath).toBe("/assets/exam-guides/generated/tendon-pole-tenderness.png");
    expect(guide.reviewStatus).toBe("source-checked");
  });

  it("provides a source-checked non-generic guide for every exam item in the knee knowledge base", () => {
    const uniqueExamItems = new Map(
      getKneeDiseaseProfiles()
        .flatMap((disease) => [...disease.supportiveSigns, ...disease.negativeSigns])
        .map((item) => [item.id, item])
    );

    for (const item of uniqueExamItems.values()) {
      const guide = getExamGuide(item.id);
      const steps = guide.steps.join(" ");

      expect(guide.reviewStatus, item.id).toBe("source-checked");
      expect(guide.sourceRefs.length, item.id).toBeGreaterThan(0);
      expect(guide.steps.length, item.id).toBeGreaterThanOrEqual(3);
      expect(steps, item.id).not.toContain("按常规体格检查方法完成该项目");
      expect(guide.diagramPath, item.id).toBe(`/assets/exam-guides/generated/${item.id}.png`);
      expect(guide.positiveFinding, item.id).not.toBe(item.positiveMeaning);
    }
  });
});

describe("structured history generation", () => {
  it("builds a location-aware present illness from structured pain fields", () => {
    const input: StructuredHpiInput = {
      kneeSide: "right",
      onsetTime: "2天前",
      onsetPattern: "急性起病",
      trigger: "运动扭伤后出现",
      painRegions: ["内侧关节间隙", "鹅足区"],
      painQuality: ["刺痛", "酸胀"],
      painScore: "6",
      course: "间断发作，活动后加重",
      aggravatingFactors: ["下蹲", "上下楼"],
      relievingFactors: ["休息"],
      associatedSymptoms: ["卡顿"],
      neurologicSymptoms: ["无麻木无力"],
      skinChanges: ["无明显红肿热胀"],
      functionalImpact: "上下楼受限",
      priorCare: "未系统治疗",
      dangerScreening: ["无发热", "无不能负重", "无夜间静息痛"],
      patientWords: "患者自述按压内侧疼痛明显。"
    };

    const history = buildStructuredHistory(input);

    expect(history).toContain("右膝");
    expect(history).toContain("2天前");
    expect(history).toContain("内侧关节间隙、鹅足区");
    expect(history).toContain("NRS 6分");
    expect(history).toContain("患者自述按压内侧疼痛明显");
  });

  it("omits danger screening text when the doctor leaves it unselected", () => {
    const history = buildStructuredHistory({
      kneeSide: "left",
      onsetTime: "3天前",
      onsetPattern: "逐渐起病",
      trigger: "",
      painRegions: ["髌前/髌周"],
      painQuality: ["酸胀"],
      painScore: "4",
      course: "",
      aggravatingFactors: ["上下楼", "下蹲"],
      relievingFactors: ["休息", "减少活动"],
      associatedSymptoms: ["弹响", "活动受限"],
      neurologicSymptoms: [],
      skinChanges: [],
      functionalImpact: "",
      priorCare: "",
      dangerScreening: [],
      patientWords: ""
    });

    expect(history).toContain("上下楼、下蹲时加重");
    expect(history).toContain("休息、减少活动后缓解");
    expect(history).toContain("伴弹响、活动受限");
    expect(history).not.toContain("危险情况排查");
    expect(history).not.toContain("无发热");
  });
});

describe("patient education templates", () => {
  it("provides an education template for every knee disease profile", () => {
    for (const disease of getKneeDiseaseProfiles()) {
      const template = getPatientEducationTemplate(disease.id);

      expect(template?.diagnosisId).toBe(disease.id);
      expect(template?.summary).toContain("辅助");
      expect(template?.sourceRefs.length).toBeGreaterThan(0);
    }
  });

  it("builds education only from doctor-confirmed diagnoses in confirmed order", () => {
    const education = buildPatientEducation([
      { id: "meniscus-injury", name: "半月板损伤/退变" },
      { id: "knee-osteoarthritis", name: "膝骨关节炎" }
    ]);

    expect(education).toContain("健康宣教");
    expect(education.indexOf("半月板损伤/退变")).toBeLessThan(education.indexOf("膝骨关节炎"));
    expect(education).toContain("避免反复扭转");
    expect(education).toContain("治疗性运动");
  });

  it("prioritizes further evaluation education for confirmed red-flag diagnoses", () => {
    const education = buildPatientEducation([{ id: "septic-arthritis-warning", name: "感染性关节炎警示" }]);

    expect(education).toContain("优先进一步评估或转诊");
    expect(education).toContain("不要以普通康复训练替代");
    expect(education).not.toContain("渐进抗阻");
  });
});

describe("record generation", () => {
  it("writes checked positive signs as positive and unchecked signs as negative or unconfirmed", () => {
    const profile = getKneeDiseaseProfiles().find((item) => item.id === "meniscus-injury");
    expect(profile).toBeDefined();

    const firstPositive = profile!.supportiveSigns[0];
    const uncheckedPositive = profile!.supportiveSigns[1];
    const firstNegative = profile!.negativeSigns[0];
    const input: VisitCaseInput = {
      patientName: "张三",
      gender: "男",
      age: "56",
      chiefComplaint: "右膝疼痛3月",
      history: "上下楼及下蹲时疼痛加重，偶有绞锁感。",
      pastHistory: "否认明确外伤史。",
      painType: "chronic",
      diseaseId: "meniscus-injury",
      positiveExamIds: [firstPositive.id],
      negativeExamIds: [firstNegative.id],
      redFlagIds: [],
      notes: "医生已核对查体结果。"
    };

    const record = buildGeneratedRecord(input);

    expect(record.recordText).toContain(`${firstPositive.name}阳性`);
    expect(record.recordText).not.toContain(`${uncheckedPositive.name}阳性`);
    expect(record.recordText).toContain(`${firstNegative.name}阴性`);
    expect(record.recordText).toContain("医生审核后复制");
    expect(record.requiresDoctorConfirmation).toBe(true);
  });

  it("uses doctor-confirmed diagnosis order and structured history in the generated record", () => {
    const input: VisitCaseInput = {
      patientName: "赵六",
      gender: "女",
      age: "61",
      chiefComplaint: "右膝疼痛2天",
      history: "",
      pastHistory: "否认痛风病史。",
      painType: "acute-trauma",
      diseaseId: "meniscus-injury",
      positiveExamIds: [],
      negativeExamIds: [],
      redFlagIds: [],
      notes: "",
      kneeSide: "right",
      painRegionIds: ["medial-joint-line"],
      examFindings: { "meniscus-mcmurray": "positive" },
      confirmedDiagnoses: [
        { id: "meniscus-injury", name: "半月板损伤/退变" },
        { id: "knee-osteoarthritis", name: "膝骨关节炎" }
      ],
      structuredHpi: {
        kneeSide: "right",
        onsetTime: "2天前",
        onsetPattern: "急性起病",
        trigger: "运动扭伤后出现",
        painRegions: ["内侧关节间隙"],
        painQuality: ["刺痛"],
        painScore: "6",
        course: "活动后加重",
        aggravatingFactors: ["下蹲"],
        relievingFactors: ["休息"],
        associatedSymptoms: ["卡顿"],
        neurologicSymptoms: ["无麻木无力"],
        skinChanges: ["无明显红肿热胀"],
        functionalImpact: "行走受限",
        priorCare: "未系统治疗",
        dangerScreening: ["无发热"],
        patientWords: ""
      }
    };

    const record = buildGeneratedRecord(input);

    expect(record.recordText).toContain("现病史：患者2天前急性起病");
    expect(record.recordText).toContain("初步诊断：1. 半月板损伤/退变；2. 膝骨关节炎");
    expect(record.recordText).toContain("McMurray试验阳性");
    expect(record.recordText).toContain("健康宣教");
    expect(record.recordText).toContain("半月板损伤/退变");
    expect(record.recordText).toContain("膝骨关节炎");
  });
});
