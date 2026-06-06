import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { App } from "../src/App";

describe("App workflow", () => {
  it("keeps non-knee joints disabled and opens the location-driven knee workflow by default", async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(screen.getByRole("button", { name: /肩关节/ })).toBeDisabled();
    await user.click(screen.getByRole("button", { name: /膝关节/ }));

    expect(screen.getByRole("button", { name: "按部位推理" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("疼痛定位")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "左膝" })).toHaveAttribute("aria-pressed", "false");
    expect(screen.getByRole("button", { name: "右膝" })).toHaveAttribute("aria-pressed", "true");
  });

  it("selects pain regions, shows recommended three-state exams, and updates diagnosis tones", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("button", { name: /膝关节/ }));
    await user.click(screen.getByRole("button", { name: "内侧关节间隙" }));
    await user.click(screen.getByRole("button", { name: "鹅足区" }));

    expect(screen.getByText("McMurray试验")).toBeInTheDocument();
    expect(screen.getByText("鹅足区压痛")).toBeInTheDocument();

    const meniscusCard = screen.getByTestId("diagnosis-meniscus-injury");
    const pesCard = screen.getByTestId("diagnosis-pes-anserine-bursitis");
    expect(meniscusCard).toHaveClass("tone-normal");
    expect(pesCard).toHaveClass("tone-normal");

    await user.click(screen.getByRole("button", { name: "McMurray试验 阳性" }));
    await user.click(screen.getByRole("button", { name: "鹅足区压痛 阴性" }));

    expect(screen.getByTestId("diagnosis-meniscus-injury")).toHaveClass("tone-strong");
    expect(screen.getByTestId("diagnosis-pes-anserine-bursitis")).toHaveClass("tone-muted");
    expect(screen.getByText("感染性关节炎警示")).toBeInTheDocument();
  });

  it("opens an exam guide modal with text guidance and a diagram", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("button", { name: /膝关节/ }));
    await user.click(screen.getByRole("button", { name: "内侧关节间隙" }));
    await user.click(screen.getByRole("button", { name: "McMurray试验说明" }));

    const dialog = screen.getByRole("dialog", { name: "McMurray试验" });
    expect(within(dialog).getByText(/患者仰卧/)).toBeInTheDocument();
    expect(within(dialog).getByAltText("McMurray试验示意图")).toHaveAttribute("src", "/assets/exam-guides/generated/meniscus-mcmurray.png");
    expect(within(dialog).getByText("来源已核对，待医生审核")).toBeInTheDocument();
    expect(within(dialog).getByText(/AAFP/)).toBeInTheDocument();
  });

  it("opens a specific guide for patellar or quadriceps tendon pole tenderness", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("button", { name: /膝关节/ }));
    await user.click(screen.getByRole("button", { name: "髌下/髌腱区" }));
    await user.click(screen.getByRole("button", { name: "髌骨下极/上极压痛说明" }));

    const dialog = screen.getByRole("dialog", { name: "髌骨下极/上极压痛" });
    expect(within(dialog).getByText(/先观察有无肿胀/)).toBeInTheDocument();
    expect(within(dialog).getByText(/触诊髌骨下极、近端髌腱、髌腱走行至胫骨结节/)).toBeInTheDocument();
    expect(within(dialog).queryByText(/按常规体格检查方法/)).not.toBeInTheDocument();
    expect(within(dialog).getByAltText("髌骨下极/上极压痛示意图")).toHaveAttribute(
      "src",
      "/assets/exam-guides/generated/tendon-pole-tenderness.png"
    );
  });

  it("uses knee map image assets while keeping region hot spots selectable", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("button", { name: /膝关节/ }));

    expect(screen.getByAltText("膝关节正面定位底图")).toHaveAttribute("src", "/assets/knee-map/knee-anterior.png");
    expect(screen.getByAltText("膝关节背面定位底图")).toHaveAttribute("src", "/assets/knee-map/knee-posterior.png");

    await user.click(screen.getByRole("button", { name: "腘窝区" }));
    expect(screen.getByText("腘窝饱满/包块")).toBeInTheDocument();
  });

  it("leaves danger screening unselected by default and uses chip-style multi-select fields", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("button", { name: /膝关节/ }));

    expect(screen.getByLabelText("危险排查 无发热")).not.toBeChecked();
    expect(screen.getByText("现病史预览").parentElement?.textContent).not.toContain("危险情况排查");

    await user.click(screen.getByRole("checkbox", { name: "加重因素 上下楼" }));
    await user.click(screen.getByRole("checkbox", { name: "加重因素 下蹲" }));
    await user.click(screen.getByRole("checkbox", { name: "缓解因素 休息" }));
    await user.click(screen.getByRole("checkbox", { name: "缓解因素 减少活动" }));
    await user.click(screen.getByRole("checkbox", { name: "伴随症状 卡顿" }));
    await user.click(screen.getByRole("checkbox", { name: "伴随症状 活动受限" }));

    const preview = screen.getByText("现病史预览").parentElement?.textContent ?? "";
    expect(preview).toContain("上下楼、下蹲时加重");
    expect(preview).toContain("休息、减少活动后缓解");
    expect(preview).toContain("伴卡顿、活动受限");
  });

  it("generates the record only after confirming diagnoses and preserves doctor order", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("button", { name: /膝关节/ }));
    await user.type(screen.getByLabelText("姓名"), "赵六");
    await user.type(screen.getByLabelText("性别"), "女");
    await user.type(screen.getByLabelText("年龄"), "61");
    await user.click(screen.getByRole("button", { name: "内侧关节间隙" }));
    await user.click(screen.getByRole("button", { name: "McMurray试验 阳性" }));
    await user.clear(screen.getByLabelText("起病时间"));
    await user.type(screen.getByLabelText("起病时间"), "2天前");
    await user.selectOptions(screen.getByLabelText("起病缓急"), "急性起病");
    await user.type(screen.getByLabelText("诱因"), "运动扭伤后出现");
    await user.click(screen.getByRole("checkbox", { name: "疼痛性质 刺痛" }));
    await user.clear(screen.getByLabelText("疼痛评分"));
    await user.type(screen.getByLabelText("疼痛评分"), "6");
    await user.type(screen.getByLabelText("病程特点"), "活动后加重");
    await user.click(screen.getByRole("button", { name: /生成病历/ }));

    const dialog = screen.getByRole("dialog", { name: "确认诊断" });
    await user.selectOptions(within(dialog).getByLabelText("添加诊断"), "knee-osteoarthritis");
    await user.click(within(dialog).getByRole("button", { name: "上移 膝骨关节炎" }));
    await user.click(within(dialog).getByRole("button", { name: "确认生成" }));

    const output = screen.getByTestId("record-output");
    expect(output.textContent).toContain("现病史：患者2天前急性起病");
    expect(output.textContent).toContain("初步诊断：1. 膝骨关节炎；2. 半月板损伤/退变");
    expect(output.textContent).toContain("McMurray试验阳性");
    expect(output.textContent).toContain("健康宣教");
    expect(output.textContent).toContain("治疗性运动");
  });

  it("keeps the disease shortcut mode and disease-specific chief complaint templates", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("button", { name: /膝关节/ }));
    await user.click(screen.getByRole("button", { name: "按疾病快捷" }));
    await user.selectOptions(screen.getByLabelText("疑似疾病"), "meniscus-injury");
    await user.selectOptions(screen.getByLabelText("主诉模板"), "meniscus-acute-twist");

    expect(screen.getByLabelText("主诉")).toHaveValue("右膝扭伤后疼痛2天");
    expect(screen.getByText("易混淆诊断")).toBeInTheDocument();
  });
});
