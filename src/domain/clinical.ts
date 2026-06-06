export type PainType = "chronic" | "acute-trauma" | "chronic-flare";
export type KneeSide = "left" | "right" | "bilateral";
export type KneeView = "anterior" | "posterior";
export type ExamFindingStatus = "unknown" | "positive" | "negative";
export type ExamFindingMap = Record<string, ExamFindingStatus>;
export type DiagnosisLayer = "common" | "differential" | "red-flag";
export type MatchTone = "strong" | "normal" | "muted" | "danger";

export interface JointOption {
  id: string;
  name: string;
  enabled: boolean;
  note: string;
}

export interface ExamItem {
  id: string;
  name: string;
  purpose: string;
  positiveMeaning: string;
  negativeTemplate: string;
}

export interface DiseaseProfile {
  id: string;
  name: string;
  category: "degenerative" | "trauma" | "tendon-bursa" | "inflammatory" | "warning";
  painTypes: PainType[];
  typicalSymptoms: string[];
  supportiveSigns: ExamItem[];
  negativeSigns: ExamItem[];
  differentials: string[];
  redFlags: string[];
}

export interface ChiefComplaintTemplate {
  id: string;
  diseaseId: string;
  text: string;
}

export interface PainRegion {
  id: string;
  name: string;
  view: KneeView;
  description: string;
  commonDiagnosisIds: string[];
  differentialDiagnosisIds: string[];
  redFlagDiagnosisIds: string[];
  recommendedExamIds: string[];
}

export interface DiagnosisCandidate {
  id: string;
  name: string;
  layer: DiagnosisLayer;
  typicalSymptoms: string[];
  score: number;
  matchTone: MatchTone;
  supportEvidence: string[];
  againstEvidence: string[];
  redFlags: string[];
}

export interface StructuredHpiInput {
  kneeSide: KneeSide;
  onsetTime: string;
  onsetPattern: string;
  trigger: string;
  painRegions: string[];
  painQuality: string[];
  painScore: string;
  course: string;
  aggravatingFactors: string[];
  relievingFactors: string[];
  associatedSymptoms: string[];
  neurologicSymptoms: string[];
  skinChanges: string[];
  functionalImpact: string;
  priorCare: string;
  dangerScreening: string[];
  patientWords: string;
}

export interface ConfirmedDiagnosis {
  id: string;
  name: string;
}

export interface SourceRef {
  title: string;
  url: string;
  note: string;
}

export type ReviewStatus = "draft" | "source-checked" | "doctor-approved";

export interface ExamGuide {
  id: string;
  title: string;
  purpose: string;
  indications: string[];
  steps: string[];
  positiveFinding: string;
  cautions: string[];
  diagramPath: string;
  imageAuditNote: string;
  sourceRefs: SourceRef[];
  reviewStatus: ReviewStatus;
  lastReviewedAt: string;
}

export interface PatientEducationTemplate {
  diagnosisId: string;
  summary: string;
  activityAdvice: string;
  exerciseAdvice: string;
  weightAdvice: string;
  followUpAdvice: string;
  redFlagReturnAdvice: string;
  sourceRefs: SourceRef[];
}

export interface SafetyAlert {
  id: string;
  title: string;
  detail: string;
  severity: "notice" | "urgent";
}

export interface SafetyAlertInput {
  painType: PainType;
  redFlagIds: string[];
}

export interface VisitCaseInput {
  patientName: string;
  gender: string;
  age: string;
  chiefComplaint: string;
  history: string;
  pastHistory: string;
  painType: PainType;
  diseaseId: string;
  positiveExamIds: string[];
  negativeExamIds: string[];
  redFlagIds: string[];
  notes: string;
  kneeSide?: KneeSide;
  painRegionIds?: string[];
  examFindings?: ExamFindingMap;
  structuredHpi?: StructuredHpiInput;
  confirmedDiagnoses?: ConfirmedDiagnosis[];
}

export interface GeneratedRecord {
  recordText: string;
  copied: boolean;
  saved: boolean;
  requiresDoctorConfirmation: boolean;
  generatedAt: string;
}

export const redFlagOptions = [
  { id: "fever", label: "发热或全身感染表现" },
  { id: "hot-swollen-joint", label: "明显红肿热痛或关节积液明显" },
  { id: "unable-weight-bearing", label: "不能负重或步行明显受限" },
  { id: "deformity", label: "明显畸形或疑似脱位/骨折" },
  { id: "neurovascular-deficit", label: "远端感觉、运动或血运异常" },
  { id: "rapid-progressive-pain", label: "疼痛快速进展或夜间静息痛明显" }
] as const;

const exam = (
  id: string,
  name: string,
  purpose: string,
  positiveMeaning: string,
  negativeTemplate: string
): ExamItem => ({
  id,
  name,
  purpose,
  positiveMeaning,
  negativeTemplate
});

const commonNeurovascularNegative = exam(
  "neurovascular-normal",
  "远端神经血管检查",
  "排查急性损伤相关神经血管受累",
  "远端感觉、运动或血运异常，需优先处理",
  "远端感觉、运动及末梢循环未见明显异常"
);

export function getJointOptions(): JointOption[] {
  return [
    { id: "knee", name: "膝关节", enabled: true, note: "第一版已开放" },
    { id: "shoulder", name: "肩关节", enabled: false, note: "待完善" },
    { id: "elbow", name: "肘关节", enabled: false, note: "待完善" },
    { id: "wrist", name: "腕/手关节", enabled: false, note: "待完善" },
    { id: "hip", name: "髋关节", enabled: false, note: "待完善" },
    { id: "ankle", name: "踝/足关节", enabled: false, note: "待完善" }
  ];
}

export function getEnabledJoints(joints = getJointOptions()): JointOption[] {
  return joints.filter((joint) => joint.enabled);
}

const chiefComplaintTemplates: ChiefComplaintTemplate[] = [
  { id: "oa-chronic-right", diseaseId: "knee-osteoarthritis", text: "右膝疼痛半年，加重1周" },
  { id: "oa-chronic-left", diseaseId: "knee-osteoarthritis", text: "左膝反复疼痛1年" },
  { id: "oa-bilateral", diseaseId: "knee-osteoarthritis", text: "双膝疼痛伴活动受限3月" },
  { id: "pf-anterior", diseaseId: "patellofemoral-pain", text: "右膝前方疼痛1月" },
  { id: "pf-stairs", diseaseId: "patellofemoral-pain", text: "左膝上下楼疼痛2月" },
  { id: "pf-squat", diseaseId: "patellofemoral-pain", text: "右膝蹲起时疼痛3周" },
  { id: "meniscus-acute-twist", diseaseId: "meniscus-injury", text: "右膝扭伤后疼痛2天" },
  { id: "meniscus-locking", diseaseId: "meniscus-injury", text: "左膝疼痛伴卡顿1月" },
  { id: "meniscus-chronic", diseaseId: "meniscus-injury", text: "右膝关节间隙疼痛3月" },
  { id: "cl-medial", diseaseId: "collateral-ligament-injury", text: "右膝内侧疼痛3天" },
  { id: "cl-lateral", diseaseId: "collateral-ligament-injury", text: "左膝外侧疼痛1周" },
  { id: "cl-instability", diseaseId: "collateral-ligament-injury", text: "右膝外伤后疼痛伴不稳2天" },
  { id: "acl-pop", diseaseId: "cruciate-ligament-injury", text: "右膝扭伤后疼痛肿胀1天" },
  { id: "acl-instability", diseaseId: "cruciate-ligament-injury", text: "左膝外伤后疼痛伴打软腿3天" },
  { id: "acl-sports", diseaseId: "cruciate-ligament-injury", text: "运动后右膝疼痛不稳2周" },
  { id: "pes-medial", diseaseId: "pes-anserine-bursitis", text: "右膝内下方疼痛2周" },
  { id: "pes-stairs", diseaseId: "pes-anserine-bursitis", text: "左膝上下楼时内侧疼痛1月" },
  { id: "pes-standing", diseaseId: "pes-anserine-bursitis", text: "右膝起立行走时内下方疼痛3周" },
  { id: "tendon-patellar", diseaseId: "patellar-quadriceps-tendinopathy", text: "右膝髌骨下方疼痛1月" },
  { id: "tendon-extension", diseaseId: "patellar-quadriceps-tendinopathy", text: "左膝伸膝用力时疼痛2周" },
  { id: "tendon-jump", diseaseId: "patellar-quadriceps-tendinopathy", text: "运动后右膝前方疼痛3周" },
  { id: "itb-lateral", diseaseId: "iliotibial-band-syndrome", text: "右膝外侧疼痛1月" },
  { id: "itb-running", diseaseId: "iliotibial-band-syndrome", text: "跑步后左膝外侧疼痛2周" },
  { id: "itb-repetitive", diseaseId: "iliotibial-band-syndrome", text: "右膝反复屈伸后外侧疼痛3周" },
  { id: "cyst-popliteal", diseaseId: "popliteal-cyst", text: "右膝后方胀痛1月" },
  { id: "cyst-mass", diseaseId: "popliteal-cyst", text: "左膝腘窝包块伴胀痛2周" },
  { id: "cyst-flexion", diseaseId: "popliteal-cyst", text: "右膝后方疼痛伴屈膝受限3周" },
  { id: "gout-acute", diseaseId: "gout-inflammatory-arthritis", text: "右膝红肿热痛1天" },
  { id: "gout-recurrent", diseaseId: "gout-inflammatory-arthritis", text: "左膝反复红肿疼痛半年" },
  { id: "gout-flare", diseaseId: "gout-inflammatory-arthritis", text: "右膝疼痛肿胀加重3天" },
  { id: "septic-acute", diseaseId: "septic-arthritis-warning", text: "右膝急性红肿热痛伴发热1天" },
  { id: "septic-passive", diseaseId: "septic-arthritis-warning", text: "左膝剧痛伴活动受限1天" },
  { id: "septic-procedure", diseaseId: "septic-arthritis-warning", text: "右膝术后疼痛红肿2天" }
];

export function getChiefComplaintTemplates(diseaseId: string): ChiefComplaintTemplate[] {
  return chiefComplaintTemplates.filter((template) => template.diseaseId === diseaseId);
}

const painRegions: PainRegion[] = [
  {
    id: "patellofemoral",
    name: "髌前/髌周",
    view: "anterior",
    description: "髌骨周围或膝前方疼痛",
    commonDiagnosisIds: ["patellofemoral-pain", "knee-osteoarthritis"],
    differentialDiagnosisIds: ["patellar-quadriceps-tendinopathy", "meniscus-injury"],
    redFlagDiagnosisIds: ["septic-arthritis-warning"],
    recommendedExamIds: ["pf-grind", "pf-tracking", "pf-squat-pain", "pf-no-effusion"]
  },
  {
    id: "suprapatellar",
    name: "髌上区",
    view: "anterior",
    description: "髌骨上方或股四头肌腱区域疼痛",
    commonDiagnosisIds: ["patellar-quadriceps-tendinopathy", "knee-osteoarthritis"],
    differentialDiagnosisIds: ["gout-inflammatory-arthritis"],
    redFlagDiagnosisIds: ["septic-arthritis-warning"],
    recommendedExamIds: ["tendon-pole-tenderness", "tendon-resisted-extension", "tendon-no-extension-loss", "infl-effusion"]
  },
  {
    id: "patellar-tendon",
    name: "髌下/髌腱区",
    view: "anterior",
    description: "髌骨下极、髌腱或胫骨结节附近疼痛",
    commonDiagnosisIds: ["patellar-quadriceps-tendinopathy", "patellofemoral-pain"],
    differentialDiagnosisIds: ["knee-osteoarthritis"],
    redFlagDiagnosisIds: ["septic-arthritis-warning"],
    recommendedExamIds: ["tendon-pole-tenderness", "tendon-resisted-extension", "tendon-single-leg-squat", "tendon-no-extension-loss"]
  },
  {
    id: "medial-joint-line",
    name: "内侧关节间隙",
    view: "anterior",
    description: "内侧胫股关节线附近疼痛",
    commonDiagnosisIds: ["meniscus-injury", "knee-osteoarthritis", "collateral-ligament-injury"],
    differentialDiagnosisIds: ["pes-anserine-bursitis", "gout-inflammatory-arthritis"],
    redFlagDiagnosisIds: ["septic-arthritis-warning"],
    recommendedExamIds: ["meniscus-mcmurray", "meniscus-joint-line", "meniscus-thessaly", "meniscus-no-lachman", "cl-varus-valgus"]
  },
  {
    id: "lateral-joint-line",
    name: "外侧关节间隙",
    view: "anterior",
    description: "外侧胫股关节线附近疼痛",
    commonDiagnosisIds: ["meniscus-injury", "iliotibial-band-syndrome", "collateral-ligament-injury"],
    differentialDiagnosisIds: ["knee-osteoarthritis", "patellofemoral-pain"],
    redFlagDiagnosisIds: ["septic-arthritis-warning"],
    recommendedExamIds: ["meniscus-mcmurray", "meniscus-joint-line", "meniscus-thessaly", "itb-lateral-epicondyle", "itb-noble", "cl-varus-valgus"]
  },
  {
    id: "pes-anserine",
    name: "鹅足区",
    view: "anterior",
    description: "膝内下方、胫骨内侧近端疼痛",
    commonDiagnosisIds: ["pes-anserine-bursitis", "knee-osteoarthritis"],
    differentialDiagnosisIds: ["meniscus-injury", "collateral-ligament-injury"],
    redFlagDiagnosisIds: ["septic-arthritis-warning"],
    recommendedExamIds: ["pes-local-tenderness", "pes-resisted-flexion", "pes-stair-pain", "pes-no-joint-line"]
  },
  {
    id: "it-band",
    name: "髂胫束区",
    view: "anterior",
    description: "膝外侧、股骨外上髁附近疼痛",
    commonDiagnosisIds: ["iliotibial-band-syndrome", "collateral-ligament-injury"],
    differentialDiagnosisIds: ["meniscus-injury", "patellofemoral-pain"],
    redFlagDiagnosisIds: ["septic-arthritis-warning"],
    recommendedExamIds: ["itb-lateral-epicondyle", "itb-noble", "itb-ober", "itb-no-meniscus"]
  },
  {
    id: "popliteal",
    name: "腘窝区",
    view: "posterior",
    description: "膝后方、腘窝胀痛或包块感",
    commonDiagnosisIds: ["popliteal-cyst", "knee-osteoarthritis"],
    differentialDiagnosisIds: ["meniscus-injury"],
    redFlagDiagnosisIds: ["septic-arthritis-warning", "gout-inflammatory-arthritis"],
    recommendedExamIds: ["cyst-popliteal-fullness", "cyst-flexion-tightness", "cyst-no-dvt-like", "cyst-no-neurovascular"]
  },
  {
    id: "diffuse-swelling",
    name: "全膝弥漫肿胀",
    view: "anterior",
    description: "全膝疼痛、明显肿胀或积液",
    commonDiagnosisIds: ["gout-inflammatory-arthritis", "knee-osteoarthritis"],
    differentialDiagnosisIds: ["meniscus-injury", "cruciate-ligament-injury"],
    redFlagDiagnosisIds: ["septic-arthritis-warning"],
    recommendedExamIds: ["infl-hot-swollen", "infl-effusion", "infl-rom-pain", "infl-no-systemic", "septic-passive-pain"]
  },
  {
    id: "referred-hip-lumbar",
    name: "腰髋牵涉样膝痛",
    view: "posterior",
    description: "膝痛定位不清，伴腰髋痛、麻木或放射痛",
    commonDiagnosisIds: ["knee-osteoarthritis", "patellofemoral-pain"],
    differentialDiagnosisIds: ["meniscus-injury", "pes-anserine-bursitis"],
    redFlagDiagnosisIds: ["septic-arthritis-warning"],
    recommendedExamIds: ["neurovascular-normal", "oa-no-hot-swelling", "pf-no-joint-line-lock", "cyst-no-neurovascular"]
  }
];

const lastMedicalReviewDate = "2026-06-04";

const aafpKneePainSource: SourceRef = {
  title: "AAFP Knee Pain in Adults and Adolescents: The Initial Evaluation",
  url: "https://www.aafp.org/pubs/afp/issues/2018/1101/p576.html",
  note: "用于核对膝痛初评、McMurray、Thessaly、Lachman、内外翻应力及红旗评估要点。"
};

const aptaLigamentSource: SourceRef = {
  title: "APTA/JOSPT Knee Ligament Sprain Clinical Practice Guideline",
  url: "https://pubmed.ncbi.nlm.nih.gov/29089004/",
  note: "用于核对膝韧带损伤体查和稳定性评估框架。"
};

const aptaPatellofemoralSource: SourceRef = {
  title: "APTA Patellofemoral Pain Clinical Practice Guideline",
  url: "https://www.apta.org/patient-care/evidence-based-practice-resources/cpgs/patellofemoral-pain",
  note: "用于核对髌股疼痛体查和运动康复宣教方向。"
};

const aafpRunningInjuriesSource: SourceRef = {
  title: "AAFP Common Running Injuries: Evaluation and Management",
  url: "https://www.aafp.org/pubs/afp/issues/2018/0415/p510.html",
  note: "用于核对髌腱病的下极压痛、下蹲诱发痛和髌股疼痛鉴别要点。"
};

const josptPatellarTendinopathySource: SourceRef = {
  title: "JOSPT Patellar Tendinopathy: Clinical Diagnosis, Load Management, and Advice",
  url: "https://pubmed.ncbi.nlm.nih.gov/26390269/",
  note: "用于核对髌腱病以髌骨下极局限痛和伸膝装置负荷痛为核心的诊断表述。"
};

const niceOaSource: SourceRef = {
  title: "NICE NG226 Osteoarthritis in over 16s: diagnosis and management",
  url: "https://www.nice.org.uk/guidance/NG226/chapter/recommendations",
  note: "用于核对骨关节炎诊疗沟通、运动、体重管理和复诊宣教。"
};

const aaosOaSource: SourceRef = {
  title: "AAOS Osteoarthritis of the Knee Guideline Resources",
  url: "https://www.aaos.org/quality/quality-programs/osteoarthritis-of-the-knee/",
  note: "用于补充膝骨关节炎循证资源和患者教育方向。"
};

const ottawaKneeRuleSource: SourceRef = {
  title: "Ottawa Knee Rule validation and rule description",
  url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3523897/",
  note: "用于急性膝外伤影像筛查提醒。"
};

const fallbackExamSource: SourceRef = {
  title: "Local rule template pending disease-specific source review",
  url: "https://www.aafp.org/pubs/afp/issues/2018/1101/p576.html",
  note: "通用占位体查说明，需继续按具体试验补充来源。"
};

const sourceCheckedGuide = (
  guide: Omit<ExamGuide, "reviewStatus" | "lastReviewedAt">
): ExamGuide => ({
  ...guide,
  reviewStatus: "source-checked",
  lastReviewedAt: lastMedicalReviewDate
});

const placeholderImageAuditNote = "当前为本地占位线稿资产位，未由 imagegen 生成；正式示意图替换后仍需医生审核。";

const examGuides: ExamGuide[] = [
  sourceCheckedGuide({
    id: "meniscus-mcmurray",
    title: "McMurray试验",
    purpose: "评估半月板相关疼痛、弹响或机械性卡顿。",
    indications: ["关节间隙疼痛", "扭转后疼痛", "疑似半月板损伤"],
    steps: [
      "患者仰卧，髋膝屈曲，检查者一手握足跟或小腿远端，另一手触诊内外侧关节间隙。",
      "评估内侧半月板时常配合胫骨外旋和外翻应力；评估外侧半月板时常配合胫骨内旋和内翻应力。",
      "在保持轻柔控制的同时逐渐伸膝，观察是否诱发患者熟悉的关节间隙疼痛、弹响或卡顿。"
    ],
    positiveFinding: "诱发对应关节间隙疼痛、可触及/可闻弹响或卡顿，提示半月板病变可能；需结合病史、其他体查和影像判断。",
    cautions: ["急性明显肿胀、剧痛、疑似骨折/脱位或不能配合时避免强行旋转。", "单个特殊试验不能作为最终诊断依据。"],
    diagramPath: "/assets/exam-guides/generated/meniscus-mcmurray.png",
    imageAuditNote: placeholderImageAuditNote,
    sourceRefs: [aafpKneePainSource]
  }),
  sourceCheckedGuide({
    id: "meniscus-thessaly",
    title: "Thessaly试验",
    purpose: "通过负重旋转诱发半月板症状。",
    indications: ["疑似半月板损伤", "关节间隙痛伴卡顿"],
    steps: [
      "患者单腿站立，检查者可扶持患者双手以防跌倒。",
      "受检膝屈曲约20度，足底保持接触地面。",
      "嘱患者在可控范围内向内、向外旋转身体和膝部，观察是否诱发关节间隙疼痛、卡顿或绞锁感。"
    ],
    positiveFinding: "负重旋转时诱发关节间隙疼痛、卡顿或绞锁感，提示半月板病变可能。",
    cautions: ["不能负重、明显不稳、急性剧痛或跌倒风险高时不做该试验。", "检查者应全程保护，避免患者失衡。"],
    diagramPath: "/assets/exam-guides/generated/meniscus-thessaly.png",
    imageAuditNote: placeholderImageAuditNote,
    sourceRefs: [aafpKneePainSource]
  }),
  sourceCheckedGuide({
    id: "acl-lachman",
    title: "Lachman试验",
    purpose: "评估前交叉韧带稳定性。",
    indications: ["急性扭伤后不稳", "短时间内明显肿胀", "疑似前交叉韧带损伤"],
    steps: [
      "患者仰卧，膝关节屈曲约20-30度，股四头肌尽量放松。",
      "检查者一手稳定股骨远端，另一手握持胫骨近端。",
      "沿胫骨近端向前牵拉，比较双侧胫骨前移量和终末感。"
    ],
    positiveFinding: "与健侧相比胫骨前移增加，或终末感变软/缺失，提示前交叉韧带损伤可能。",
    cautions: ["需与健侧比较；疼痛保护、肌肉紧张和急性肿胀会影响判断。", "疑似膝关节脱位或神经血管异常时先处理安全问题。"],
    diagramPath: "/assets/exam-guides/generated/acl-lachman.png",
    imageAuditNote: placeholderImageAuditNote,
    sourceRefs: [aafpKneePainSource, aptaLigamentSource]
  }),
  sourceCheckedGuide({
    id: "cl-varus-valgus",
    title: "内外翻应力试验",
    purpose: "评估内/外侧副韧带疼痛和松弛。",
    indications: ["膝内侧或外侧疼痛", "内翻/外翻外伤机制"],
    steps: [
      "患者仰卧，先在膝伸直位轻柔评估，再在膝屈曲约20-30度位重复检查。",
      "固定股骨远端，向小腿施加外翻应力评估内侧副韧带，施加内翻应力评估外侧副韧带。",
      "记录疼痛部位、关节间隙开口程度、终末感，并与健侧比较。"
    ],
    positiveFinding: "局部韧带走行区疼痛、关节间隙开口增大或终末感异常，提示侧副韧带损伤可能。",
    cautions: ["急性外伤明显畸形、骨性压痛显著或疑似骨折/脱位时先行影像和安全评估。", "伸直位明显松弛需警惕复合韧带损伤。"],
    diagramPath: "/assets/exam-guides/generated/cl-varus-valgus.png",
    imageAuditNote: placeholderImageAuditNote,
    sourceRefs: [aafpKneePainSource, aptaLigamentSource]
  }),
  sourceCheckedGuide({
    id: "pf-grind",
    title: "髌骨研磨/压迫试验",
    purpose: "评估髌股关节来源疼痛。",
    indications: ["膝前痛", "上下楼或蹲起疼痛"],
    steps: [
      "患者仰卧或坐位，膝关节伸直放松，先观察髌骨位置和活动度。",
      "检查者轻柔压迫髌骨并可轻推髌骨向远端或沿滑车方向活动。",
      "必要时嘱患者轻收缩股四头肌，观察是否诱发其熟悉的膝前痛或明显摩擦感。"
    ],
    positiveFinding: "诱发熟悉的膝前痛、明显髌股摩擦痛或不适，可支持髌股关节受累；该试验刺激性较强，不能单独确诊。",
    cautions: ["避免用力过大；髌骨研磨/Clarke类试验假阳性较多，应结合下蹲痛、髌骨轨迹和功能表现判断。"],
    diagramPath: "/assets/exam-guides/generated/pf-grind.png",
    imageAuditNote: placeholderImageAuditNote,
    sourceRefs: [aafpKneePainSource, aptaPatellofemoralSource]
  }),
  sourceCheckedGuide({
    id: "tendon-pole-tenderness",
    title: "髌骨下极/上极压痛",
    purpose: "定位髌腱、股四头肌腱及其附着点来源的膝前方疼痛。",
    indications: ["髌骨下极疼痛", "髌骨上极疼痛", "跳跃、下蹲、上下楼或抗阻伸膝疼痛"],
    steps: [
      "患者仰卧或坐位，膝关节放松，先观察有无肿胀、瘀斑、髌骨位置异常、伸膝装置凹陷或不能主动伸膝。",
      "请患者先指出最痛点，再用指腹轻柔触诊髌骨下极、近端髌腱、髌腱走行至胫骨结节，记录是否复现其熟悉疼痛。",
      "若疼痛位于髌骨上方，继续触诊髌骨上极、股四头肌腱附着点及股四头肌腱近端，必要时与健侧比较。",
      "结合抗阻伸膝、单腿下蹲或下斜板下蹲诱发痛，区分单纯局部压痛、髌腱病、股四头肌腱病及髌股疼痛。"
    ],
    positiveFinding:
      "髌骨下极或近端髌腱局限压痛并复现患者熟悉疼痛，支持髌腱病；髌骨上极或股四头肌腱附着点局限压痛并复现疼痛，支持股四头肌腱病。单纯弥漫性髌周痛或髌骨关节面痛需考虑髌股疼痛等鉴别。",
    cautions: [
      "急性外伤后不能主动伸膝、可触及腱性缺损、髌骨位置异常、明显瘀斑肿胀或不能负重时，先排除髌腱/股四头肌腱断裂、髌骨骨折或脱位。",
      "触诊应轻柔并与健侧比较，不能把单点压痛单独作为最终诊断。"
    ],
    diagramPath: "/assets/exam-guides/generated/tendon-pole-tenderness.png",
    imageAuditNote: placeholderImageAuditNote,
    sourceRefs: [aafpRunningInjuriesSource, josptPatellarTendinopathySource, aafpKneePainSource]
  })
];

export function getKneePainRegions(): PainRegion[] {
  return painRegions;
}

export function getExamItemsByIds(ids: string[]): ExamItem[] {
  const seen = new Set<string>();
  const all = getKneeDiseaseProfiles().flatMap((disease) => [...disease.supportiveSigns, ...disease.negativeSigns]);
  return ids
    .map((id) => all.find((item) => item.id === id))
    .filter((item): item is ExamItem => Boolean(item))
    .filter((item) => {
      if (seen.has(item.id)) return false;
      seen.add(item.id);
      return true;
    });
}

export function getRecommendedExamItems(regionIds: string[]): ExamItem[] {
  const ids = painRegions.filter((region) => regionIds.includes(region.id)).flatMap((region) => region.recommendedExamIds);
  return getExamItemsByIds(ids);
}

interface ExamGuideProtocol {
  steps: string[];
  positiveFinding: string;
  cautions: string[];
  sourceRefs: SourceRef[];
  purpose?: string;
  indications?: string[];
}

const gentleExamCaution = "检查动作应轻柔并与健侧比较；急性外伤、明显畸形、不能负重或神经血管异常时先进行安全评估。";

function buildExamGuideForItem(item: ExamItem): ExamGuide {
  const protocol = getExamGuideProtocol(item);
  return sourceCheckedGuide({
    id: item.id,
    title: item.name,
    purpose: protocol.purpose ?? item.purpose,
    indications: protocol.indications ?? ["结合疼痛区域、病史和候选诊断选择使用"],
    steps: protocol.steps,
    positiveFinding: protocol.positiveFinding,
    cautions: protocol.cautions,
    diagramPath: `/assets/exam-guides/generated/${item.id}.png`,
    imageAuditNote: placeholderImageAuditNote,
    sourceRefs: protocol.sourceRefs
  });
}

function getExamGuideProtocol(item: ExamItem): ExamGuideProtocol {
  const id = item.id;
  const name = item.name;

  if (id.includes("lachman")) {
    return {
      purpose: "评估或排除前交叉韧带前向稳定性异常。",
      indications: ["扭转伤后肿胀或不稳", "半月板/侧副韧带损伤需要鉴别", "前交叉韧带损伤排查"],
      steps: [
        "患者仰卧，膝关节屈曲约20-30度，股四头肌尽量放松。",
        "检查者一手稳定股骨远端，另一手握持胫骨近端，避免直接压迫疼痛点。",
        "沿胫骨近端向前牵拉，比较双侧胫骨前移量和终末感，并记录是否诱发疼痛或不稳感。"
      ],
      positiveFinding: "与健侧相比胫骨前移增加、终末感变软或缺失，提示前交叉韧带损伤可能；阴性记录应说明未见明显前向不稳。",
      cautions: ["疼痛保护、肌肉紧张和急性肿胀会影响判断。", "疑似膝关节脱位或远端神经血管异常时不应反复应力检查。"],
      sourceRefs: [aafpKneePainSource, aptaLigamentSource]
    };
  }

  if (id.includes("varus-valgus") || id.includes("instability") || id.includes("opening") || id.includes("lcl")) {
    return {
      purpose: "评估内外侧副韧带疼痛、松弛和侧向稳定性。",
      indications: ["膝内侧或外侧疼痛", "外翻/内翻应力后发病", "需要排除侧副韧带不稳"],
      steps: [
        "患者仰卧，先观察有无畸形、明显肿胀、局部瘀斑和不能负重表现。",
        "先在膝伸直位轻柔施加内翻和外翻应力，再在膝屈曲约20-30度位重复检查。",
        "记录疼痛部位、关节间隙开口程度、终末感，并与健侧比较；必要时结合韧带走行区压痛定位。"
      ],
      positiveFinding: "局部韧带走行区疼痛、关节间隙开口增大或终末感异常，提示侧副韧带损伤或复合稳定性异常；阴性记录应说明未见明显侧向不稳。",
      cautions: ["疑似骨折/脱位、明显畸形或神经血管异常时先行影像和安全评估。", "伸直位明显松弛需警惕复合韧带损伤。"],
      sourceRefs: [aafpKneePainSource, aptaLigamentSource]
    };
  }

  if (id.includes("anterior-drawer")) {
    return {
      purpose: "评估前交叉韧带相关前向不稳。",
      indications: ["Lachman受限或需补充稳定性评估", "前交叉韧带损伤怀疑"],
      steps: [
        "患者仰卧，髋关节屈曲约45度、膝关节屈曲约90度，足部稳定于检查床。",
        "双手握住胫骨近端，确认腘绳肌尽量放松。",
        "向前牵拉胫骨近端，比较双侧前移量和终末感。"
      ],
      positiveFinding: "胫骨前移增加或终末感变软，提示前交叉韧带损伤可能；急性期阴性不能完全排除。",
      cautions: ["腘绳肌紧张会造成假阴性。", gentleExamCaution],
      sourceRefs: [aafpKneePainSource, aptaLigamentSource]
    };
  }

  if (id.includes("posterior-drawer")) {
    return {
      purpose: "评估后交叉韧带相关后向不稳。",
      indications: ["仪表盘样撞击伤", "胫骨后坠或后向不稳怀疑", "交叉韧带损伤鉴别"],
      steps: [
        "患者仰卧，髋关节屈曲约45度、膝关节屈曲约90度，足部稳定。",
        "先从侧面观察胫骨平台是否后坠，再双手握胫骨近端。",
        "向后推胫骨近端，比较双侧后移量和终末感。"
      ],
      positiveFinding: "胫骨后移增加、后坠征明显或终末感异常，提示后交叉韧带损伤可能。",
      cautions: ["明显多向不稳或神经血管异常时避免反复应力检查。", gentleExamCaution],
      sourceRefs: [aafpKneePainSource, aptaLigamentSource]
    };
  }

  if (id.includes("fracture-signs")) {
    return {
      purpose: "识别骨折、脱位或需要优先影像评估的骨性损伤表现。",
      indications: ["急性外伤", "不能负重", "局限骨性压痛或明显肿胀"],
      steps: [
        "观察膝关节力线、畸形、瘀斑、肿胀和皮肤破损情况。",
        "轻柔触诊髌骨、腓骨小头、胫骨平台、股骨髁及疼痛最明显骨性区域。",
        "核对 Ottawa Knee Rule：年龄、髌骨孤立压痛、腓骨小头压痛、屈膝90度能力和连续负重行走4步能力。"
      ],
      positiveFinding: "局限骨性压痛、畸形、不能负重或符合 Ottawa Knee Rule 任一影像筛查条件时，应优先考虑影像评估。",
      cautions: ["疑似骨折/脱位时不应强行完成疼痛性活动度或稳定性试验。"],
      sourceRefs: [aafpKneePainSource, ottawaKneeRuleSource]
    };
  }

  if (id.includes("joint-line") || id.includes("meniscus") || id.includes("lock")) {
    return {
      purpose: "评估关节间隙压痛、半月板相关机械症状和关节内病变线索。",
      indications: ["内外侧关节间隙疼痛", "卡顿、弹响、绞锁", "半月板或关节内病变鉴别"],
      steps: [
        "患者坐位或仰卧，膝关节轻度屈曲，使内外侧关节间隙更易触及。",
        "沿内侧和外侧关节线从前向后轻柔触诊，询问是否复现患者熟悉疼痛。",
        "询问并记录是否存在真正绞锁、伸直受限、弹响或卡顿；可在安全时结合 McMurray 或 Thessaly 试验。"
      ],
      positiveFinding: "固定关节间隙压痛、复现熟悉疼痛，或伴绞锁/卡顿等机械症状，支持半月板或关节内病变可能。",
      cautions: ["急性肿胀剧痛或不能负重时避免强行旋转诱发试验。", "关节间隙压痛不等同于半月板确诊，需结合病史、其他体查和影像。"],
      sourceRefs: [aafpKneePainSource]
    };
  }

  if (id.includes("effusion")) {
    return {
      purpose: "评估膝关节积液，帮助鉴别炎症、关节内损伤或退变急性加重。",
      indications: ["明显肿胀", "活动度受限", "急性炎症或关节内损伤怀疑"],
      steps: [
        "患者仰卧，膝关节伸直或轻度屈曲放松，双侧对比观察髌上囊和关节周围肿胀。",
        "少量积液可用挤压/波动试验；中大量积液可轻压髌上囊后做浮髌试验。",
        "记录积液程度、皮温、疼痛和活动受限情况，并结合红肿热痛及外伤史判断。"
      ],
      positiveFinding: "出现液波、浮髌感或髌上囊饱满，提示关节积液；伴红热或被动活动剧痛时需警惕感染或急性炎症。",
      cautions: ["疑似感染性关节炎时不要用普通康复建议替代进一步评估。", gentleExamCaution],
      sourceRefs: [aafpKneePainSource]
    };
  }

  if (id.includes("hot") || id.includes("swollen") || id.includes("rom-pain") || id.includes("passive-pain")) {
    return {
      purpose: "识别急性炎症、感染性关节炎或晶体性关节炎的红旗体征。",
      indications: ["红肿热痛", "急性单关节剧痛", "被动活动痛明显"],
      steps: [
        "观察膝关节有无弥漫红斑、明显肿胀、皮肤破损或穿刺/手术痕迹。",
        "用手背比较双膝皮温，轻柔评估压痛范围和积液情况。",
        "在患者可耐受范围内小幅度被动屈伸膝关节，记录是否出现明显深部关节痛或保护性抗拒。"
      ],
      positiveFinding: "明显红肿热痛、积液伴被动活动剧痛或全身感染表现时，应优先考虑感染性或急性炎症性关节炎评估。",
      cautions: ["疑似感染时应优先进一步检查或转诊，不应反复刺激检查。", "急性剧痛时只做必要的轻柔评估。"],
      sourceRefs: [aafpKneePainSource]
    };
  }

  if (id.includes("systemic") || id.includes("fever") || id.includes("immunosuppression")) {
    return {
      purpose: "排查感染性关节炎和全身感染风险背景。",
      indications: ["急性红肿热痛", "发热或寒战", "近期穿刺/手术或免疫抑制"],
      steps: [
        "测量或询问体温，记录寒战、乏力、全身不适等全身感染表现。",
        "追问糖尿病、免疫抑制用药、近期关节穿刺/注射/手术、皮肤感染或菌血症风险。",
        "结合关节红热、积液和被动活动痛判断是否需要优先实验室、关节液或急诊评估。"
      ],
      positiveFinding: "发热、寒战、免疫抑制或近期关节操作背景合并急性单关节红肿热痛时，应高度警惕感染性关节炎。",
      cautions: ["红旗风险存在时不应仅按痛风、滑膜炎或劳损处理。"],
      sourceRefs: [aafpKneePainSource]
    };
  }

  if (id.includes("trauma-instability") || id.includes("trauma-only")) {
    return {
      purpose: "核对外伤机制、机械诱因和结构损伤线索，避免漏诊急性损伤或感染。",
      indications: ["急性疼痛", "病因不清", "炎症与结构损伤鉴别"],
      steps: [
        "询问是否存在扭转、摔倒、撞击、运动急停变向或直接外伤机制。",
        "观察肿胀出现时间、是否能负重、是否有不稳、卡顿或不能伸直。",
        "根据病史选择必要的韧带、半月板、骨性压痛和红旗排查，不把缺乏外伤简单等同于低风险。"
      ],
      positiveFinding: "明确外伤机制、短时间肿胀、不能负重、不稳或锁定提示结构损伤风险；缺乏机械诱因而炎症表现明显时需警惕感染或炎症性关节炎。",
      cautions: ["病史筛查不能替代体查和必要辅助检查。"],
      sourceRefs: [aafpKneePainSource, ottawaKneeRuleSource]
    };
  }

  if (id.includes("crepitus")) {
    return {
      purpose: "评估膝关节活动时骨擦感或摩擦音，辅助判断退变性改变。",
      indications: ["慢性膝痛", "活动后加重", "疑似骨关节炎"],
      steps: [
        "患者坐位或仰卧，暴露双膝并先观察肿胀、力线和活动受限。",
        "一手轻扶髌骨或关节线区域，嘱患者主动屈伸膝关节，必要时检查者轻柔被动屈伸。",
        "记录是否出现可触及或可闻及摩擦感、粗糙感，并说明是否伴随患者熟悉疼痛。"
      ],
      positiveFinding: "活动中出现骨擦感/摩擦音并伴慢性负荷痛，可支持退变性关节病变；单独摩擦音不能作为诊断依据。",
      cautions: ["不要为了听到摩擦音而反复强行屈伸疼痛膝。"],
      sourceRefs: [niceOaSource, aafpKneePainSource]
    };
  }

  if (id.includes("rom-limited")) {
    return {
      purpose: "评估膝关节屈伸活动度和疼痛性受限。",
      indications: ["活动受限", "关节积液", "退变、炎症或结构损伤鉴别"],
      steps: [
        "先让患者主动伸膝、屈膝，观察是否能完全伸直及屈曲范围。",
        "在疼痛可耐受范围内轻柔被动屈伸，比较主动和被动活动差异。",
        "记录伸直缺失、屈曲角度、疼痛位置、是否机械性卡阻或因疼痛保护受限。"
      ],
      positiveFinding: "屈伸活动度下降、伸直缺失或机械性卡阻提示关节内病变、积液、退变或疼痛保护，需要结合其他体查判断。",
      cautions: ["急性外伤后不能伸直或怀疑锁定时不要强行被动伸直。"],
      sourceRefs: [aafpKneePainSource]
    };
  }

  if (id.includes("tracking")) {
    return {
      purpose: "观察髌骨运动轨迹和髌股关节控制。",
      indications: ["膝前痛", "上下楼或蹲起痛", "髌股疼痛或髌骨不稳鉴别"],
      steps: [
        "患者坐位或仰卧，膝从屈曲到伸直主动活动，观察髌骨是否偏移、跳动或倾斜。",
        "必要时在站立位做小幅下蹲或台阶下落，观察动态力线和膝前痛是否复现。",
        "记录髌骨轨迹、疼痛诱发角度、股四头肌控制和双侧差异。"
      ],
      positiveFinding: "髌骨轨迹异常、动态内扣或活动中复现熟悉膝前痛，可支持髌股疼痛或髌骨控制异常。",
      cautions: ["急性脱位后明显肿胀或不稳时避免反复诱发。"],
      sourceRefs: [aptaPatellofemoralSource, aafpKneePainSource]
    };
  }

  if (id.includes("squat")) {
    return {
      purpose: "通过负重屈膝动作复现膝前痛、伸膝装置痛或功能性疼痛。",
      indications: ["上下楼或蹲起痛", "髌股疼痛", "髌腱/股四头肌腱病"],
      steps: [
        "确认患者能安全站立并可扶持墙面或检查床防跌倒。",
        "嘱患者做小幅双腿下蹲；若安全且需要，可做单腿下蹲或台阶下落观察。",
        "记录疼痛部位、诱发角度、膝内扣、髌骨轨迹和能否完成动作。"
      ],
      positiveFinding: "下蹲或单腿下蹲复现熟悉膝前痛、髌腱区痛或功能受限，支持髌股疼痛或伸膝装置负荷痛。",
      cautions: ["明显不稳、不能负重、急性外伤剧痛或跌倒风险高时不做负重诱发试验。"],
      sourceRefs: [aptaPatellofemoralSource, aafpRunningInjuriesSource]
    };
  }

  if (id.includes("extension-loss")) {
    return {
      purpose: "排查伸膝装置断裂或严重伸膝功能障碍。",
      indications: ["髌骨上下极外伤痛", "不能主动伸膝", "伸膝装置腱病或断裂鉴别"],
      steps: [
        "患者坐位或仰卧，先观察髌骨位置、局部凹陷、肿胀和瘀斑。",
        "嘱患者主动伸直膝关节或完成直腿抬高，必要时与健侧比较。",
        "轻柔触诊髌腱、髌骨下极、髌骨上极和股四头肌腱连续性。"
      ],
      positiveFinding: "不能主动伸膝、不能直腿抬高或触及腱性缺损，需警惕髌腱/股四头肌腱断裂或髌骨骨折。",
      cautions: ["疑似断裂或骨折时不要强行抗阻伸膝。"],
      sourceRefs: [aafpRunningInjuriesSource, aafpKneePainSource]
    };
  }

  if (id.includes("resisted-extension")) {
    return {
      purpose: "评估伸膝装置负荷痛，辅助判断髌腱或股四头肌腱受累。",
      indications: ["髌骨下极或上极疼痛", "跳跃、上下楼或蹲起痛", "伸膝用力痛"],
      steps: [
        "患者坐位，膝关节屈曲约30-60度，先确认可主动伸膝且无断裂红旗。",
        "检查者在小腿远端施加轻到中等阻力，嘱患者缓慢伸膝。",
        "记录疼痛是否位于髌骨下极/髌腱或髌骨上极/股四头肌腱，并与健侧比较。"
      ],
      positiveFinding: "抗阻伸膝复现髌腱或股四头肌腱附着点熟悉疼痛，支持伸膝装置腱病或负荷痛。",
      cautions: ["急性外伤后不能主动伸膝、明显凹陷或髌骨位置异常时禁做抗阻诱发。"],
      sourceRefs: [aafpRunningInjuriesSource, josptPatellarTendinopathySource]
    };
  }

  if (id.includes("pes")) {
    return {
      purpose: "定位鹅足滑囊或鹅足肌腱区域疼痛，并与关节内病变鉴别。",
      indications: ["膝内下方疼痛", "上下楼或起立痛", "鹅足滑囊炎/肌腱痛鉴别"],
      steps: [
        "患者仰卧或坐位，膝轻度屈曲，先让患者指出内下方最痛点。",
        "在胫骨内侧近端、关节线下方约数厘米处轻柔触诊鹅足区，并与内侧关节间隙区分。",
        "可在安全时做抗阻屈膝或上下台阶动作，记录是否复现鹅足区熟悉疼痛。"
      ],
      positiveFinding: "鹅足区局限压痛或抗阻屈膝/上下楼复现内下方熟悉疼痛，支持鹅足滑囊炎或鹅足肌腱痛。",
      cautions: ["局部红热明显、发热或疼痛快速加重时需排除感染或其他急性炎症。"],
      sourceRefs: [aafpKneePainSource, niceOaSource]
    };
  }

  if (id.includes("itb") || id.includes("ober") || id.includes("noble")) {
    return {
      purpose: "评估膝外侧髂胫束相关压痛、摩擦痛和软组织紧张。",
      indications: ["膝外侧疼痛", "跑步或反复屈伸后加重", "髂胫束综合征鉴别"],
      steps: [
        "先触诊股骨外上髁、外侧关节间隙和外侧副韧带走行，明确最痛点。",
        "Noble压迫可在膝屈伸过程中轻压股骨外上髁附近，观察约30度屈膝附近是否复现外侧痛。",
        "Ober试验可侧卧评估髂胫束紧张，同时记录髋膝代偿和是否诱发外侧膝痛。"
      ],
      positiveFinding: "股骨外上髁附近局限压痛、Noble压迫复现外侧膝痛或髂胫束紧张，支持髂胫束综合征；需与外侧半月板和外侧副韧带病变鉴别。",
      cautions: ["急性外伤、腓骨小头压痛或足背伸无力/麻木时优先排除骨性或神经损伤。"],
      sourceRefs: [aafpRunningInjuriesSource, aafpKneePainSource]
    };
  }

  if (id.includes("popliteal") || id.includes("flexion-tightness") || id.includes("dvt") || id.includes("neurovascular")) {
    if (id.includes("neurovascular")) {
      return {
        purpose: "排查远端神经血管受累或压迫风险。",
        indications: ["急性外伤", "腘窝包块或小腿症状", "麻木、无力或血运异常"],
        steps: [
          "检查足背动脉和胫后动脉搏动、足趾毛细血管再充盈和皮温颜色。",
          "检查足背伸、足跖屈、足趾活动及小腿/足部主要感觉区域。",
          "询问麻木、刺痛、无力、足冷或进行性肿胀，并与健侧比较记录。"
        ],
        positiveFinding: "远端脉搏减弱、毛细血管再充盈延迟、感觉运动异常或足冷，提示神经血管受累风险，需优先处理。",
        cautions: ["任何神经血管异常都不应被普通膝痛流程覆盖。"],
        sourceRefs: [aafpKneePainSource, ottawaKneeRuleSource]
      };
    }
    return {
      purpose: "评估腘窝囊肿、后方紧张以及小腿血管相关红旗鉴别。",
      indications: ["腘窝胀痛或包块感", "屈膝受限", "小腿突然肿痛"],
      steps: [
        "患者俯卧或站立放松，观察腘窝是否饱满、包块、红热或双侧不对称。",
        "轻柔触诊腘窝包块边界、压痛和张力，屈伸膝关节观察紧胀变化。",
        "若小腿弥漫肿胀、压痛、皮温改变或突发疼痛，记录并优先考虑血管问题或囊肿破裂鉴别。"
      ],
      positiveFinding: "腘窝饱满/包块、屈膝紧胀或伴关节积液支持腘窝囊肿可能；小腿弥漫肿痛需警惕血栓或囊肿破裂。",
      cautions: ["疑似DVT或神经血管受压时应优先进一步评估，不做用力按压或按摩。"],
      sourceRefs: [aafpKneePainSource]
    };
  }

  return {
    purpose: item.purpose,
    indications: ["结合疼痛区域、病史和候选诊断选择使用"],
    steps: [
      `核对${name}的适用场景、疼痛部位和红旗禁忌。`,
      "按该体查的解剖定位轻柔完成检查，并与健侧或邻近区域比较。",
      "记录是否复现患者熟悉疼痛、出现异常活动、明显功能受限或需要进一步评估的表现。"
    ],
    positiveFinding: `${item.positiveMeaning}；需结合病史、其他体查和必要辅助检查综合判断。`,
    cautions: [gentleExamCaution],
    sourceRefs: [aafpKneePainSource]
  };
}

export function getExamGuide(examId: string): ExamGuide {
  const explicit = examGuides.find((guide) => guide.id === examId);
  if (explicit) return explicit;
  const item = getExamItemsByIds([examId])[0];
  if (!item) {
    throw new Error(`Unknown exam guide: ${examId}`);
  }
  return buildExamGuideForItem(item);
}

const layerWeight: Record<DiagnosisLayer, number> = {
  common: 5,
  differential: 2,
  "red-flag": 0
};

export function getDiagnosisCandidates(regionIds: string[], findings: ExamFindingMap = {}): DiagnosisCandidate[] {
  const selectedRegions = painRegions.filter((region) => regionIds.includes(region.id));
  const candidateLayers = new Map<string, DiagnosisLayer>();
  const scoreMap = new Map<string, number>();

  for (const region of selectedRegions) {
    for (const id of region.commonDiagnosisIds) {
      candidateLayers.set(id, candidateLayers.get(id) ?? "common");
      scoreMap.set(id, (scoreMap.get(id) ?? 0) + layerWeight.common);
    }
    for (const id of region.differentialDiagnosisIds) {
      if (!candidateLayers.has(id)) candidateLayers.set(id, "differential");
      scoreMap.set(id, (scoreMap.get(id) ?? 0) + layerWeight.differential);
    }
    for (const id of region.redFlagDiagnosisIds) {
      candidateLayers.set(id, "red-flag");
      scoreMap.set(id, scoreMap.get(id) ?? 0);
    }
  }

  if (candidateLayers.size === 0) {
    for (const disease of getKneeDiseaseProfiles().slice(0, 5)) {
      candidateLayers.set(disease.id, disease.category === "warning" ? "red-flag" : "common");
      scoreMap.set(disease.id, disease.category === "warning" ? 0 : 1);
    }
  }

  return Array.from(candidateLayers.entries())
    .map(([id, layer]) => {
      const disease = getDiseaseById(id);
      const supportEvidence: string[] = [];
      const againstEvidence: string[] = [];
      let score = scoreMap.get(id) ?? 0;

      for (const item of disease.supportiveSigns) {
        const status = findings[item.id];
        if (status === "positive") {
          score += 4;
          supportEvidence.push(`${item.name}阳性`);
        }
        if (status === "negative") {
          score -= 3;
          againstEvidence.push(`${item.name}阴性`);
        }
      }
      for (const item of disease.negativeSigns) {
        const status = findings[item.id];
        if (status === "negative") {
          score += 1;
          supportEvidence.push(`${item.name}阴性`);
        }
        if (status === "positive") {
          score -= 3;
          againstEvidence.push(`${item.name}阳性`);
        }
      }

      const matchTone: MatchTone = layer === "red-flag" ? "danger" : score >= 7 ? "strong" : score <= 4 ? "muted" : "normal";
      return {
        id,
        name: disease.name,
        layer,
        typicalSymptoms: disease.typicalSymptoms,
        score,
        matchTone,
        supportEvidence,
        againstEvidence,
        redFlags: disease.redFlags
      };
    })
    .sort((a, b) => {
      if (a.layer === "red-flag" && b.layer !== "red-flag") return 1;
      if (a.layer !== "red-flag" && b.layer === "red-flag") return -1;
      return b.score - a.score || a.name.localeCompare(b.name, "zh-CN");
    });
}

const sideText: Record<KneeSide, string> = {
  left: "左膝",
  right: "右膝",
  bilateral: "双膝"
};

const joinItems = (items: string[]): string => items.filter(Boolean).join("、");

export function buildStructuredHistory(input: StructuredHpiInput): string {
  const regionText = joinItems(input.painRegions);
  const qualityText = joinItems(input.painQuality);
  const aggravatingText = joinItems(input.aggravatingFactors);
  const relievingText = joinItems(input.relievingFactors);
  const associatedText = joinItems(input.associatedSymptoms);
  const neuroText = joinItems(input.neurologicSymptoms);
  const skinText = joinItems(input.skinChanges);
  const dangerText = joinItems(input.dangerScreening);
  const scoreText = input.painScore ? `NRS ${input.painScore}分` : "疼痛评分未填";

  const parts = [
    `患者${input.onsetTime || "起病时间未填"}${input.onsetPattern || "起病情况未填"}`,
    input.trigger ? `，${input.trigger}` : "",
    `，主要表现为${sideText[input.kneeSide]}${regionText ? `${regionText}疼痛` : "疼痛"}`,
    qualityText ? `，性质为${qualityText}` : "",
    `，${scoreText}`,
    input.course ? `，病程特点为${input.course}` : "",
    aggravatingText ? `，${aggravatingText}时加重` : "",
    relievingText ? `，${relievingText}后缓解` : "",
    associatedText ? `，伴${associatedText}` : "",
    neuroText ? `，${neuroText}` : "",
    skinText ? `，局部皮肤情况：${skinText}` : "",
    input.functionalImpact ? `，功能影响：${input.functionalImpact}` : "",
    input.priorCare ? `，既往诊疗：${input.priorCare}` : "",
    dangerText ? `，危险情况排查：${dangerText}` : "",
    input.patientWords ? `。补充：${input.patientWords}` : ""
  ];

  return `${parts.join("")}。`.replace("。。", "。");
}

export function getKneeDiseaseProfiles(): DiseaseProfile[] {
  return [
    {
      id: "knee-osteoarthritis",
      name: "膝骨关节炎",
      category: "degenerative",
      painTypes: ["chronic", "chronic-flare"],
      typicalSymptoms: ["中老年慢性膝痛", "活动后加重", "晨僵通常较短", "上下楼或久行疼痛"],
      supportiveSigns: [
        exam("oa-crepitus", "膝关节骨擦感/摩擦音", "支持退变性关节病变", "活动时骨擦感支持骨关节炎", "膝关节活动未闻及明显骨擦音"),
        exam("oa-joint-line-tenderness", "内/外侧关节间隙压痛", "定位胫股关节受累区域", "关节间隙压痛支持胫股关节退变或半月板病变", "内外侧关节间隙无明显压痛"),
        exam("oa-rom-limited", "屈伸活动度受限", "评估功能受限程度", "屈伸活动受限提示关节退变、积液或疼痛保护", "膝关节屈伸活动度基本可")
      ],
      negativeSigns: [
        exam("oa-no-hot-swelling", "关节红肿热痛", "排除感染或急性炎症", "红肿热痛需警惕感染性或晶体性关节炎", "膝关节局部无明显红肿热痛"),
        exam("oa-no-instability", "内外翻/前后抽屉不稳", "排除韧带不稳", "不稳提示韧带损伤或关节失稳", "内外翻及前后抽屉试验未见明显不稳"),
        commonNeurovascularNegative
      ],
      differentials: ["半月板损伤", "髌股疼痛综合征", "痛风或假性痛风", "感染性关节炎", "腰椎或髋关节来源牵涉痛"],
      redFlags: ["急性红肿热痛伴发热", "不能负重", "明显外伤后畸形", "夜间静息痛持续加重"]
    },
    {
      id: "patellofemoral-pain",
      name: "髌股疼痛综合征",
      category: "degenerative",
      painTypes: ["chronic", "chronic-flare"],
      typicalSymptoms: ["膝前痛", "上下楼、蹲起或久坐后加重", "无明确急性外伤"],
      supportiveSigns: [
        exam("pf-grind", "髌骨研磨/压迫试验", "评估髌股关节疼痛来源", "诱发膝前痛支持髌股关节受累", "髌骨研磨/压迫试验未诱发明显疼痛"),
        exam("pf-tracking", "髌骨轨迹异常", "观察髌骨运动轨迹", "轨迹异常提示髌股力线或软组织控制问题", "屈伸时髌骨轨迹未见明显异常"),
        exam("pf-squat-pain", "下蹲诱发膝前痛", "复现负重屈膝痛", "下蹲诱发膝前痛支持髌股疼痛", "下蹲未明显诱发膝前痛")
      ],
      negativeSigns: [
        exam("pf-no-effusion", "关节积液", "排除明显关节腔炎症或结构损伤", "积液明显需考虑半月板、韧带或炎症病变", "浮髌试验阴性，未见明显关节积液"),
        exam("pf-no-joint-line-lock", "关节间隙压痛/绞锁", "排除半月板病变", "关节间隙压痛伴绞锁提示半月板损伤", "关节间隙无固定压痛，未诉绞锁"),
        commonNeurovascularNegative
      ],
      differentials: ["膝骨关节炎", "髌腱病", "半月板损伤", "髌骨不稳", "髋关节或腰椎牵涉痛"],
      redFlags: ["急性脱位史", "明显关节积液", "不能伸膝", "发热伴膝前红肿"]
    },
    {
      id: "meniscus-injury",
      name: "半月板损伤/退变",
      category: "trauma",
      painTypes: ["acute-trauma", "chronic", "chronic-flare"],
      typicalSymptoms: ["关节间隙痛", "扭转后疼痛", "可伴弹响、卡顿或绞锁", "下蹲或上下楼加重"],
      supportiveSigns: [
        exam("meniscus-mcmurray", "McMurray试验", "诱发半月板相关疼痛或弹响", "疼痛或弹响支持半月板损伤", "McMurray试验阴性"),
        exam("meniscus-joint-line", "关节间隙压痛", "定位内/外侧半月板区域", "固定关节间隙压痛支持半月板病变", "内外侧关节间隙未触及固定压痛"),
        exam("meniscus-thessaly", "Thessaly试验", "负重旋转诱发半月板症状", "诱发关节间隙痛或卡顿支持半月板病变", "Thessaly试验未诱发明显疼痛或卡顿")
      ],
      negativeSigns: [
        exam("meniscus-no-lachman", "Lachman试验", "排除前交叉韧带不稳", "阳性提示前交叉韧带损伤", "Lachman试验阴性"),
        exam("meniscus-no-varus-valgus", "内外翻应力试验", "排除侧副韧带不稳", "疼痛伴松弛提示侧副韧带损伤", "内外翻应力试验未见明显疼痛或松弛"),
        commonNeurovascularNegative
      ],
      differentials: ["膝骨关节炎", "前交叉韧带损伤", "内/外侧副韧带损伤", "游离体", "髌股疼痛综合征"],
      redFlags: ["急性外伤后不能负重", "明显肿胀快速出现", "关节锁定不能伸直", "神经血管异常"]
    },
    {
      id: "collateral-ligament-injury",
      name: "内/外侧副韧带损伤",
      category: "trauma",
      painTypes: ["acute-trauma", "chronic-flare"],
      typicalSymptoms: ["膝内侧或外侧疼痛", "外翻/内翻应力后发病", "可有局部肿胀和不稳感"],
      supportiveSigns: [
        exam("cl-varus-valgus", "内外翻应力试验", "评估侧副韧带疼痛和松弛", "局部疼痛或松弛支持侧副韧带损伤", "内外翻应力试验阴性"),
        exam("cl-local-tenderness", "侧副韧带走行区压痛", "定位韧带附着点或走行区域", "沿韧带压痛支持侧副韧带损伤", "侧副韧带走行区无明显压痛"),
        exam("cl-opening", "关节间隙开口感", "判断损伤程度", "开口感提示韧带稳定性受损", "应力下未见明显开口感")
      ],
      negativeSigns: [
        exam("cl-no-lachman", "Lachman/前抽屉试验", "排除合并前交叉韧带损伤", "阳性提示前交叉韧带受累", "Lachman及前抽屉试验阴性"),
        exam("cl-no-meniscus-lock", "绞锁或明显弹响", "排除半月板损伤", "绞锁或弹响需考虑半月板病变", "未诉明显绞锁，McMurray试验未见阳性"),
        commonNeurovascularNegative
      ],
      differentials: ["半月板损伤", "前交叉韧带损伤", "鹅足滑囊炎", "腓骨小头损伤", "骨折"],
      redFlags: ["明显不稳不能行走", "外伤后畸形", "腓骨小头压痛", "远端麻木或足背动脉异常"]
    },
    {
      id: "cruciate-ligament-injury",
      name: "前/后交叉韧带损伤",
      category: "trauma",
      painTypes: ["acute-trauma"],
      typicalSymptoms: ["扭伤时可有断裂感或响声", "短时间内肿胀", "不稳或打软腿", "运动损伤后发病"],
      supportiveSigns: [
        exam("acl-lachman", "Lachman试验", "评估前交叉韧带稳定性", "胫骨前移增加或终末感差支持前交叉韧带损伤", "Lachman试验阴性"),
        exam("acl-anterior-drawer", "前抽屉试验", "评估前向不稳", "前抽屉阳性支持前交叉韧带损伤", "前抽屉试验阴性"),
        exam("pcl-posterior-drawer", "后抽屉试验", "评估后交叉韧带稳定性", "后抽屉阳性支持后交叉韧带损伤", "后抽屉试验阴性")
      ],
      negativeSigns: [
        exam("acl-no-varus-valgus", "内外翻应力试验", "排除侧副韧带合并损伤", "阳性提示侧副韧带受累", "内外翻应力试验未见明显不稳"),
        exam("acl-no-fracture-signs", "骨性压痛和畸形", "排除骨折或脱位", "骨性压痛或畸形需优先影像评估", "未见明显畸形及局限骨性压痛"),
        commonNeurovascularNegative
      ],
      differentials: ["半月板损伤", "侧副韧带损伤", "髌骨脱位", "胫骨平台骨折", "膝关节脱位后自复位"],
      redFlags: ["膝关节脱位可能", "神经血管异常", "短时间大量积血", "不能负重"]
    },
    {
      id: "pes-anserine-bursitis",
      name: "鹅足滑囊炎/鹅足肌腱痛",
      category: "tendon-bursa",
      painTypes: ["chronic", "chronic-flare"],
      typicalSymptoms: ["膝内下方疼痛", "上下楼或起立时加重", "局部压痛明显"],
      supportiveSigns: [
        exam("pes-local-tenderness", "鹅足区压痛", "定位胫骨内侧近端鹅足区域", "鹅足区局限压痛支持鹅足滑囊炎或肌腱痛", "鹅足区无明显压痛"),
        exam("pes-resisted-flexion", "抗阻屈膝诱发痛", "评估鹅足肌腱受累", "抗阻屈膝诱发疼痛支持肌腱受累", "抗阻屈膝未诱发明显疼痛"),
        exam("pes-stair-pain", "上下楼诱发内下方痛", "复现功能性疼痛", "上下楼诱发内下方痛支持鹅足区域病变", "上下楼未明显诱发鹅足区疼痛")
      ],
      negativeSigns: [
        exam("pes-no-joint-line", "关节间隙压痛", "排除半月板或关节内病变", "关节间隙固定压痛提示关节内病变", "关节间隙无固定压痛"),
        exam("pes-no-instability", "韧带不稳试验", "排除侧副韧带损伤", "内外翻不稳提示侧副韧带损伤", "内外翻应力试验阴性"),
        commonNeurovascularNegative
      ],
      differentials: ["内侧半月板损伤", "膝骨关节炎", "内侧副韧带损伤", "隐神经痛", "腰椎牵涉痛"],
      redFlags: ["局部红热明显", "发热", "近期外伤后不能负重", "夜间痛快速加重"]
    },
    {
      id: "patellar-quadriceps-tendinopathy",
      name: "髌腱/股四头肌腱病",
      category: "tendon-bursa",
      painTypes: ["chronic", "chronic-flare", "acute-trauma"],
      typicalSymptoms: ["髌骨下极或上极疼痛", "跳跃、上下楼、蹲起加重", "局部压痛"],
      supportiveSigns: [
        exam("tendon-pole-tenderness", "髌骨下极/上极压痛", "定位髌腱或股四头肌腱附着点", "附着点压痛支持伸膝装置腱病", "髌骨上下极无明显压痛"),
        exam("tendon-resisted-extension", "抗阻伸膝诱发痛", "评估伸膝装置负荷痛", "抗阻伸膝疼痛支持髌腱或股四头肌腱受累", "抗阻伸膝未诱发明显疼痛"),
        exam("tendon-single-leg-squat", "单腿下蹲诱发痛", "复现负重伸膝装置疼痛", "单腿下蹲诱发局部疼痛支持腱病", "单腿下蹲未明显诱发局部疼痛")
      ],
      negativeSigns: [
        exam("tendon-no-extension-loss", "主动伸膝功能", "排除伸膝装置断裂", "不能主动伸膝需警惕肌腱断裂", "可主动伸直膝关节"),
        exam("tendon-no-effusion", "关节积液", "排除关节内病变", "积液明显提示关节内损伤或炎症", "未见明显关节积液"),
        commonNeurovascularNegative
      ],
      differentials: ["髌股疼痛综合征", "髌骨骨折", "髌腱断裂", "胫骨结节病变", "滑囊炎"],
      redFlags: ["外伤后不能主动伸膝", "髌骨位置异常", "明显凹陷或断裂感", "不能负重"]
    },
    {
      id: "iliotibial-band-syndrome",
      name: "髂胫束综合征",
      category: "tendon-bursa",
      painTypes: ["chronic", "chronic-flare"],
      typicalSymptoms: ["膝外侧疼痛", "跑步或反复屈伸后加重", "股骨外上髁附近压痛"],
      supportiveSigns: [
        exam("itb-lateral-epicondyle", "股骨外上髁压痛", "定位髂胫束摩擦区域", "局部压痛支持髂胫束综合征", "股骨外上髁附近无明显压痛"),
        exam("itb-noble", "Noble压迫试验", "诱发髂胫束摩擦痛", "诱发外侧膝痛支持髂胫束综合征", "Noble压迫试验阴性"),
        exam("itb-ober", "Ober试验", "评估髂胫束紧张", "髂胫束紧张可支持外侧负荷异常", "Ober试验未见明显紧张")
      ],
      negativeSigns: [
        exam("itb-no-lcl", "外侧副韧带应力痛", "排除外侧副韧带损伤", "外翻/内翻应力痛或松弛需考虑韧带损伤", "外侧副韧带应力试验未见明显阳性"),
        exam("itb-no-meniscus", "外侧关节间隙压痛/绞锁", "排除外侧半月板损伤", "外侧关节间隙痛伴绞锁提示半月板病变", "外侧关节间隙无固定压痛，未诉绞锁"),
        commonNeurovascularNegative
      ],
      differentials: ["外侧半月板损伤", "外侧副韧带损伤", "髌股疼痛综合征", "腓总神经卡压", "髋外侧疼痛综合征"],
      redFlags: ["急性外伤后不能负重", "腓骨小头压痛", "足背伸无力或麻木", "局部红肿热痛"]
    },
    {
      id: "popliteal-cyst",
      name: "腘窝囊肿",
      category: "degenerative",
      painTypes: ["chronic", "chronic-flare"],
      typicalSymptoms: ["腘窝胀痛或包块感", "屈膝受限", "常伴关节内退变或积液"],
      supportiveSigns: [
        exam("cyst-popliteal-fullness", "腘窝饱满/包块", "评估腘窝囊性占位", "腘窝饱满或包块支持腘窝囊肿可能", "腘窝未触及明显包块"),
        exam("cyst-flexion-tightness", "屈膝紧胀感", "评估后方占位对活动影响", "屈膝紧胀支持腘窝囊肿或后方病变", "屈膝未诉明显腘窝紧胀"),
        exam("cyst-effusion", "关节积液", "寻找关节内诱因", "积液提示关节内退变或炎症可伴发囊肿", "未见明显关节积液")
      ],
      negativeSigns: [
        exam("cyst-no-dvt-like", "小腿明显肿胀压痛", "排除血栓或囊肿破裂表现", "小腿肿胀压痛需警惕血栓或囊肿破裂", "小腿无明显弥漫肿胀及压痛"),
        exam("cyst-no-neurovascular", "远端神经血管受压", "排除压迫并发症", "远端麻木、无力或血运异常需优先评估", "远端神经血管检查未见明显异常"),
        exam("cyst-no-hot-joint", "关节红热", "排除感染或急性炎症", "红热明显需警惕感染或炎症", "膝关节无明显红热")
      ],
      differentials: ["深静脉血栓", "半月板损伤", "膝骨关节炎伴积液", "软组织肿物", "腓肠肌损伤"],
      redFlags: ["小腿突然肿痛", "远端神经血管异常", "发热伴关节红肿", "包块快速增大"]
    },
    {
      id: "gout-inflammatory-arthritis",
      name: "痛风/炎症性关节炎",
      category: "inflammatory",
      painTypes: ["acute-trauma", "chronic-flare", "chronic"],
      typicalSymptoms: ["急性或反复发作关节痛", "红肿热痛", "可有高尿酸或炎症病史", "也需与感染鉴别"],
      supportiveSigns: [
        exam("infl-hot-swollen", "关节红肿热痛", "识别急性炎症表现", "明显红肿热痛支持炎症性或感染性关节炎", "膝关节无明显红肿热痛"),
        exam("infl-effusion", "浮髌试验/积液", "评估关节腔炎症", "积液支持关节腔炎症或结构损伤", "浮髌试验阴性，未见明显积液"),
        exam("infl-rom-pain", "被动活动痛", "判断炎症或感染刺激", "被动活动明显痛需警惕急性炎症或感染", "被动活动未诱发明显剧痛")
      ],
      negativeSigns: [
        exam("infl-no-trauma-instability", "外伤和不稳试验", "排除急性结构损伤", "不稳或明确外伤机制提示韧带/骨性损伤", "未见明确外伤机制，稳定性试验未见明显异常"),
        exam("infl-no-systemic", "寒战/高热/全身中毒表现", "排除感染性关节炎", "寒战高热或全身症状需优先感染评估", "未诉寒战高热等明显全身感染表现"),
        commonNeurovascularNegative
      ],
      differentials: ["感染性关节炎", "膝骨关节炎急性滑膜炎", "半月板损伤", "类风湿关节炎", "反应性关节炎"],
      redFlags: ["发热或寒战", "单关节急性红肿热痛", "免疫抑制或近期穿刺/手术", "被动活动剧痛"]
    },
    {
      id: "septic-arthritis-warning",
      name: "感染性关节炎警示",
      category: "warning",
      painTypes: ["acute-trauma", "chronic-flare", "chronic"],
      typicalSymptoms: ["急性单关节剧痛", "发热或全身不适", "明显红肿热痛", "被动活动痛明显"],
      supportiveSigns: [
        exam("septic-fever", "体温/全身感染表现", "识别感染风险", "发热或全身感染表现支持感染性关节炎风险", "目前未见明确发热或全身感染表现"),
        exam("septic-passive-pain", "被动活动剧痛", "识别关节腔感染刺激", "被动活动剧痛需高度警惕感染性关节炎", "被动活动未诱发剧痛"),
        exam("septic-hot-effusion", "红热伴积液", "识别急性关节炎表现", "红热伴积液提示感染或晶体性关节炎，需进一步评估", "未见明显红热伴积液")
      ],
      negativeSigns: [
        exam("septic-no-trauma-only", "单纯机械诱因", "避免把感染误判为劳损", "缺乏机械诱因且炎症表现明显时不能按普通劳损处理", "症状可由机械负荷解释，但仍需结合感染风险判断"),
        exam("septic-no-immunosuppression", "免疫抑制/近期穿刺手术", "识别感染高危背景", "免疫抑制或近期穿刺手术增加感染风险", "未询及免疫抑制或近期关节穿刺/手术史"),
        commonNeurovascularNegative
      ],
      differentials: ["痛风或假性痛风", "蜂窝织炎", "膝骨关节炎急性滑膜炎", "化脓性滑囊炎", "外伤后血肿"],
      redFlags: ["感染性关节炎疑似时不应延误转诊或进一步检查", "发热", "被动活动剧痛", "免疫抑制"]
    }
  ];
}

export function getDiseaseById(diseaseId: string): DiseaseProfile {
  const disease = getKneeDiseaseProfiles().find((item) => item.id === diseaseId);
  if (!disease) {
    throw new Error(`Unknown knee disease profile: ${diseaseId}`);
  }
  return disease;
}

export function getSafetyAlerts(input: SafetyAlertInput): SafetyAlert[] {
  const selectedLabels = redFlagOptions
    .filter((option) => input.redFlagIds.includes(option.id))
    .map((option) => option.label);
  const alerts: SafetyAlert[] = [];

  if (input.painType === "acute-trauma") {
    alerts.push({
      id: "ottawa-knee-rule",
      title: "Ottawa Knee Rule 影像筛查提醒",
      severity: "notice",
      detail:
        "急性膝外伤请核对：年龄≥55岁、髌骨孤立压痛、腓骨小头压痛、屈膝不能达90度、不能负重（伤后及门诊不能连续负重行走4步）。满足任一项时应考虑先行影像评估。"
    });
  }

  if (selectedLabels.length > 0) {
    const infectionRelated = input.redFlagIds.some((id) => id === "fever" || id === "hot-swollen-joint");
    const neurovascularRelated = input.redFlagIds.includes("neurovascular-deficit");
    alerts.push({
      id: "urgent-red-flags",
      title: "红旗征象优先处理",
      severity: "urgent",
      detail: `已勾选：${selectedLabels.join("、")}。请优先排除${
        infectionRelated ? "感染、" : ""
      }骨折/脱位${neurovascularRelated ? "及神经血管损伤" : ""}，必要时转急诊或进一步检查。`
    });
  }

  return alerts;
}

const patientEducationTemplates: PatientEducationTemplate[] = [
  {
    diagnosisId: "knee-osteoarthritis",
    summary: "辅助宣教：膝骨关节炎多与退变、负荷和肌力控制相关，治疗目标是减痛、改善功能和减少急性加重。",
    activityAdvice: "活动调整：避免长时间连续上下楼、深蹲和负重久行；保留能耐受的日常活动，避免完全卧床。",
    exerciseAdvice: "运动/康复：建议在疼痛可耐受范围内进行治疗性运动，包括股四头肌和髋周肌力训练、关节活动度训练和低冲击有氧活动。",
    weightAdvice: "体重管理：如超重，建议逐步减重以降低膝关节负荷。",
    followUpAdvice: "复诊/检查：若疼痛持续、功能下降或反复积液，可结合病情完善负重位X线、超声或其他检查并复诊评估。",
    redFlagReturnAdvice: "急诊/提前复诊：出现发热、明显红肿热痛、不能负重、外伤后畸形或夜间静息痛明显加重时及时就医。",
    sourceRefs: [niceOaSource, aaosOaSource]
  },
  {
    diagnosisId: "patellofemoral-pain",
    summary: "辅助宣教：髌股疼痛常与髌股负荷、下肢力线控制和肌力耐力不足相关。",
    activityAdvice: "活动调整：短期减少反复深蹲、跑跳、长时间下楼和久坐后突然起立等诱发动作。",
    exerciseAdvice: "运动/康复：以髋周和股四头肌训练、髌股负荷管理、动作控制训练为主，循序渐进恢复上下楼和下蹲。",
    weightAdvice: "体重管理：如体重增加明显，建议配合体重管理以降低髌股关节负荷。",
    followUpAdvice: "复诊/检查：若规范活动调整和训练后仍持续疼痛、明显积液或不稳，应复诊评估是否存在半月板、韧带或髌骨不稳等问题。",
    redFlagReturnAdvice: "急诊/提前复诊：出现急性脱位、不能主动伸膝、明显红肿热痛或发热时及时就医。",
    sourceRefs: [aptaPatellofemoralSource, aafpKneePainSource]
  },
  {
    diagnosisId: "meniscus-injury",
    summary: "辅助宣教：半月板损伤/退变常表现为关节间隙痛，可伴卡顿、弹响或绞锁，需结合体查和影像判断。",
    activityAdvice: "活动调整：短期避免反复扭转、深蹲、跪地和突然变向；可按疼痛耐受保留平地短距离活动。",
    exerciseAdvice: "运动/康复：以恢复关节活动度、股四头肌激活和逐步负重训练为主，避免在明显绞锁或急性肿胀时强行训练。",
    weightAdvice: "体重管理：如合并退变或体重超标，建议控制体重以减少胫股关节负荷。",
    followUpAdvice: "复诊/检查：若反复绞锁、不能伸直、急性肿胀或保守处理后症状持续，建议复诊并考虑MRI等进一步评估。",
    redFlagReturnAdvice: "急诊/提前复诊：外伤后不能负重、关节锁定不能伸直、明显畸形或远端麻木血运异常时及时就医。",
    sourceRefs: [aafpKneePainSource, ottawaKneeRuleSource]
  },
  {
    diagnosisId: "collateral-ligament-injury",
    summary: "辅助宣教：内/外侧副韧带损伤多与内翻或外翻应力有关，重点是保护稳定性和避免再次牵拉。",
    activityAdvice: "活动调整：急性期减少侧向应力、急转急停和不平地行走；必要时按医生判断使用保护性支具或辅助负重。",
    exerciseAdvice: "运动/康复：在疼痛和肿胀控制后逐步进行活动度、股四头肌和髋周稳定训练，再恢复变向运动。",
    weightAdvice: "体重管理：如超重，建议减轻体重以减少膝关节内外侧负荷。",
    followUpAdvice: "复诊/检查：若存在明显松弛、不稳、合并韧带损伤可能或急性外伤后不能负重，应复诊并考虑影像评估。",
    redFlagReturnAdvice: "急诊/提前复诊：明显畸形、神经血管异常、腓骨小头压痛或不能负重时及时就医。",
    sourceRefs: [aafpKneePainSource, aptaLigamentSource, ottawaKneeRuleSource]
  },
  {
    diagnosisId: "cruciate-ligament-injury",
    summary: "辅助宣教：前/后交叉韧带损伤常与扭转、急停或直接撞击有关，可出现快速肿胀和不稳。",
    activityAdvice: "活动调整：在明确稳定性前避免跑跳、变向、下蹲负重和自行测试不稳动作。",
    exerciseAdvice: "运动/康复：早期以消肿、恢复伸膝和股四头肌激活为主，后续是否进行渐进抗阻和运动重返训练需结合稳定性评估。",
    weightAdvice: "体重管理：保持合理体重有助于减轻膝关节负荷和康复压力。",
    followUpAdvice: "复诊/检查：明显不稳、快速积血、运动损伤后打软腿或合并半月板体征时，建议复诊并考虑MRI或专科评估。",
    redFlagReturnAdvice: "急诊/提前复诊：疑似膝关节脱位、自复位后麻木/血运异常、不能负重或明显畸形时及时就医。",
    sourceRefs: [aafpKneePainSource, aptaLigamentSource, ottawaKneeRuleSource]
  },
  {
    diagnosisId: "pes-anserine-bursitis",
    summary: "辅助宣教：鹅足滑囊炎/鹅足肌腱痛常表现为膝内下方局限疼痛，与反复负荷、下肢力线和邻近退变有关。",
    activityAdvice: "活动调整：短期减少反复上下楼、久站后突然起步、深蹲和内侧受力明显的活动。",
    exerciseAdvice: "运动/康复：可逐步进行腘绳肌、股四头肌和髋周肌群训练，配合柔韧性和步态负荷调整。",
    weightAdvice: "体重管理：如超重，建议体重管理以减轻内侧膝负荷。",
    followUpAdvice: "复诊/检查：若局部红热明显、疼痛快速加重或与关节间隙痛难以区分，应复诊评估半月板、骨关节炎或炎症问题。",
    redFlagReturnAdvice: "急诊/提前复诊：发热、局部红热明显、不能负重或夜间痛快速加重时及时就医。",
    sourceRefs: [aafpKneePainSource, niceOaSource]
  },
  {
    diagnosisId: "patellar-quadriceps-tendinopathy",
    summary: "辅助宣教：髌腱/股四头肌腱病多与伸膝装置反复负荷相关，疼痛常位于髌骨下极或上极。",
    activityAdvice: "活动调整：短期降低跳跃、跑步冲刺、深蹲和上下楼量，避免疼痛明显时硬撑训练。",
    exerciseAdvice: "运动/康复：在疼痛可控范围内逐步进行伸膝装置负荷训练和髋膝控制训练，训练量应分级递增。",
    weightAdvice: "体重管理：合理体重可降低伸膝装置和髌股关节负荷。",
    followUpAdvice: "复诊/检查：若外伤后不能主动伸膝、髌骨位置异常或持续疼痛影响功能，应复诊评估肌腱断裂或其他病变。",
    redFlagReturnAdvice: "急诊/提前复诊：突然不能主动伸膝、明显凹陷或断裂感、不能负重时及时就医。",
    sourceRefs: [aafpKneePainSource, aptaPatellofemoralSource]
  },
  {
    diagnosisId: "iliotibial-band-syndrome",
    summary: "辅助宣教：髂胫束综合征常见于跑步或反复屈伸后膝外侧疼痛，重点是负荷管理和髋膝控制。",
    activityAdvice: "活动调整：短期减少跑量、下坡跑、反复屈伸和引起膝外侧疼痛的训练内容。",
    exerciseAdvice: "运动/康复：逐步进行髋外展/外旋肌群力量、下肢力线控制和柔韧性训练，恢复跑步需循序渐进。",
    weightAdvice: "体重管理：如体重明显增加，建议控制体重以减少外侧膝负荷。",
    followUpAdvice: "复诊/检查：若伴外伤、关节间隙绞锁、外侧副韧带不稳或神经症状，应复诊排除其他疾病。",
    redFlagReturnAdvice: "急诊/提前复诊：腓骨小头压痛、足背伸无力/麻木、不能负重或局部红肿热痛时及时就医。",
    sourceRefs: [aafpKneePainSource]
  },
  {
    diagnosisId: "popliteal-cyst",
    summary: "辅助宣教：腘窝囊肿常与关节内积液或退变相关，表现为膝后方胀痛、包块感或屈膝紧张。",
    activityAdvice: "活动调整：避免长时间深屈膝、反复蹲跪和引起后方胀痛的活动。",
    exerciseAdvice: "运动/康复：在明确无红旗问题后，可围绕原发膝关节病变进行活动度和肌力训练，避免压迫包块。",
    weightAdvice: "体重管理：如合并退变和超重，建议体重管理以降低关节积液和负荷相关症状。",
    followUpAdvice: "复诊/检查：若包块增大、反复积液或需鉴别血栓/软组织肿物，可复诊完善超声等检查。",
    redFlagReturnAdvice: "急诊/提前复诊：小腿突然肿痛、远端麻木无力、血运异常、发热伴红肿时及时就医。",
    sourceRefs: [aafpKneePainSource, niceOaSource]
  },
  {
    diagnosisId: "gout-inflammatory-arthritis",
    summary: "辅助宣教：痛风/炎症性关节炎可表现为急性红肿热痛，也需与感染性关节炎鉴别。",
    activityAdvice: "活动调整：急性红肿热痛期减少负重和刺激，避免自行强行热敷或训练。",
    exerciseAdvice: "运动/康复：急性炎症控制后再逐步恢复活动度和低冲击运动，不在明显红肿热痛期进行强负荷训练。",
    weightAdvice: "体重管理：如合并肥胖或代谢异常，建议长期体重和生活方式管理，并由医生评估相关实验室检查。",
    followUpAdvice: "复诊/检查：反复发作、单关节明显积液或诊断不清时，建议复诊评估炎症指标、尿酸、关节液或影像。",
    redFlagReturnAdvice: "急诊/提前复诊：发热、寒战、被动活动剧痛、免疫抑制或近期穿刺/手术后红肿热痛时及时就医。",
    sourceRefs: [aafpKneePainSource]
  },
  {
    diagnosisId: "septic-arthritis-warning",
    summary: "辅助宣教：感染性关节炎警示属于红旗层提示，疑似时应优先进一步评估或转诊。",
    activityAdvice: "活动调整：不要以普通劳损或退变处理替代感染排查，避免自行按摩、强行活动或延误就医。",
    exerciseAdvice: "运动/康复：不要以普通康复训练替代进一步评估；在感染排除或处理前不建议进行主动强化训练。",
    weightAdvice: "体重管理：当前重点不是体重管理，而是尽快明确是否存在感染或其他急症。",
    followUpAdvice: "复诊/检查：需根据医生判断尽快完善血常规、炎症指标、关节液检查、影像或急诊/专科评估。",
    redFlagReturnAdvice: "急诊/提前复诊：发热、寒战、明显红肿热痛、被动活动剧痛、免疫抑制或近期关节穿刺/手术后症状加重时立即就医。",
    sourceRefs: [aafpKneePainSource]
  }
];

export function getPatientEducationTemplate(diagnosisId: string): PatientEducationTemplate | undefined {
  return patientEducationTemplates.find((template) => template.diagnosisId === diagnosisId);
}

export function buildPatientEducation(confirmedDiagnoses: ConfirmedDiagnosis[] = []): string {
  if (confirmedDiagnoses.length === 0) {
    return "健康宣教：未确认最终诊断，暂不按候选诊断自动生成宣教。";
  }

  const hasRedFlagDiagnosis = confirmedDiagnoses.some((diagnosis) => getDiseaseById(diagnosis.id).category === "warning");
  const templates = confirmedDiagnoses
    .map((diagnosis) => ({ diagnosis, template: getPatientEducationTemplate(diagnosis.id) }))
    .filter((item): item is { diagnosis: ConfirmedDiagnosis; template: PatientEducationTemplate } => Boolean(item.template));

  if (hasRedFlagDiagnosis) {
    const redFlagTemplates = templates.filter((item) => getDiseaseById(item.diagnosis.id).category === "warning");
    const lines = redFlagTemplates.map(
      ({ diagnosis, template }, index) =>
        `${index + 1}. ${diagnosis.name}：${template.summary}${template.activityAdvice}${template.exerciseAdvice}${template.followUpAdvice}${template.redFlagReturnAdvice}`
    );
    return ["健康宣教", ...lines].join("\n");
  }

  return [
    "健康宣教",
    ...templates.map(
      ({ diagnosis, template }, index) =>
        `${index + 1}. ${diagnosis.name}：${template.summary}${template.activityAdvice}${template.exerciseAdvice}${template.weightAdvice}${template.followUpAdvice}${template.redFlagReturnAdvice}`
    )
  ].join("\n");
}

const formatList = (items: string[]): string => (items.length > 0 ? items.join("；") : "未填写");

const formatNumberedDiagnoses = (diagnoses: ConfirmedDiagnosis[]): string =>
  diagnoses.map((diagnosis, index) => `${index + 1}. ${diagnosis.name}`).join("；");

export function buildGeneratedRecord(input: VisitCaseInput): GeneratedRecord {
  const disease = getDiseaseById(input.diseaseId);
  const baseExamItems =
    input.painRegionIds && input.painRegionIds.length > 0 ? getRecommendedExamItems(input.painRegionIds) : [
      ...disease.supportiveSigns,
      ...disease.negativeSigns
    ];
  const findingMap: ExamFindingMap =
    input.examFindings ??
    Object.fromEntries([
      ...input.positiveExamIds.map((id) => [id, "positive" as const]),
      ...input.negativeExamIds.map((id) => [id, "negative" as const])
    ]);
  const explicitFindingItems = getExamItemsByIds(Object.keys(findingMap));
  const allExamItems = [...explicitFindingItems, ...baseExamItems].filter(
    (item, index, items) => items.findIndex((candidate) => candidate.id === item.id) === index
  );
  const positiveLines = allExamItems
    .filter((item) => findingMap[item.id] === "positive")
    .map((item) => `${item.name}阳性（${item.positiveMeaning}）`);
  const checkedNegativeLines = allExamItems
    .filter((item) => findingMap[item.id] === "negative")
    .map((item) => `${item.name}阴性（${item.negativeTemplate}）`);
  const unconfirmedSupportive = baseExamItems
    .filter((item) => !findingMap[item.id] || findingMap[item.id] === "unknown")
    .map((item) => `${item.name}未确认`);
  const redFlagLabels = redFlagOptions
    .filter((option) => input.redFlagIds.includes(option.id))
    .map((option) => option.label);
  const alerts = getSafetyAlerts({
    painType: input.painType,
    redFlagIds: input.redFlagIds
  });

  const patientLine = [input.patientName || "未填写姓名", input.gender || "未填写性别", input.age ? `${input.age}岁` : "未填写年龄"].join("，");
  const painTypeText: Record<PainType, string> = {
    chronic: "慢性膝痛",
    "acute-trauma": "急性外伤相关膝痛",
    "chronic-flare": "慢性膝痛近期加重"
  };
  const historyText = input.structuredHpi ? buildStructuredHistory(input.structuredHpi) : input.history || "未填写";
  const diagnosisText =
    input.confirmedDiagnoses && input.confirmedDiagnoses.length > 0
      ? formatNumberedDiagnoses(input.confirmedDiagnoses)
      : `${disease.name}？（辅助提示，最终诊断由医生结合病史、查体及辅助检查确认）`;
  const confirmedDiagnosisNames = new Set((input.confirmedDiagnoses ?? []).map((diagnosis) => diagnosis.name));
  const candidateDifferentials =
    input.painRegionIds && input.painRegionIds.length > 0
      ? getDiagnosisCandidates(input.painRegionIds, findingMap)
          .filter((candidate) => !confirmedDiagnosisNames.has(candidate.name))
          .map((candidate) => candidate.name)
      : disease.differentials;
  const educationText = buildPatientEducation(input.confirmedDiagnoses ?? []);

  const recordText = [
    "门诊病历草稿（医生审核后复制）",
    "",
    `患者信息：${patientLine}`,
    `主诉：${input.chiefComplaint || "未填写"}`,
    `现病史：${historyText} 疼痛类型：${painTypeText[input.painType]}。疑似方向：${disease.name}。典型症状参考：${formatList(
      disease.typicalSymptoms
    )}。`,
    `既往史/相关病史：${input.pastHistory || "未填写"}`,
    "",
    "专科查体：",
    `阳性体征：${positiveLines.length > 0 ? positiveLines.join("；") : "本次尚未勾选明确阳性体征"}`,
    `阴性/排除体征：${checkedNegativeLines.length > 0 ? checkedNegativeLines.join("；") : "本次尚未勾选明确阴性体征"}`,
    `待补查体：${unconfirmedSupportive.length > 0 ? unconfirmedSupportive.join("；") : "疑似疾病相关支持体征均已确认"}`,
    `红旗征象：${redFlagLabels.length > 0 ? redFlagLabels.join("；") : "未勾选明显红旗征象"}`,
    "",
    `辅助检查：根据病情及医生判断完善影像、实验室或超声等检查。`,
    `初步诊断：${diagnosisText}`,
    `鉴别诊断提示：${formatList(candidateDifferentials)}`,
    `处理意见占位：本工具不生成处方剂量；请医生结合病情制定检查、治疗、宣教及复诊计划。`,
    educationText,
    alerts.length > 0 ? `安全提醒：${alerts.map((alert) => `${alert.title}：${alert.detail}`).join("；")}` : "安全提醒：无额外红旗提醒。",
    input.notes ? `医生补充：${input.notes}` : "医生补充：",
    "",
    "提示：以上内容为规则模板生成的辅助草稿，需医生逐项核对后再复制进正式门诊病历系统。"
  ].join("\n");

  return {
    recordText,
    copied: false,
    saved: false,
    requiresDoctorConfirmation: true,
    generatedAt: new Date().toISOString()
  };
}
