# 膝关节疼痛门诊助手

这是一个单机桌面原型：通过关节/疾病下拉选择、体查勾选和规则模板，辅助生成膝关节疼痛门诊病历草稿。

## 当前边界

- 只开放膝关节，其他关节保留入口但暂不实现。
- 不做语音输入，不联网生成诊断，不接入医院系统。
- 不生成处方剂量，病历草稿必须由医生审核后复制进正式系统。
- 桌面版会把病例保存到本机 SQLite 文件；浏览器预览模式不保存病例。

## 运行

```powershell
npm install
npm run dev
```

构建后直接启动桌面版：

```powershell
npm start
```

浏览器预览：

```powershell
npm run preview
```

## 验证

```powershell
npm test
npm run build
```

## 医学资料来源

- AAFP: Knee Pain in Adults and Adolescents: The Initial Evaluation
- NICE NG226: Osteoarthritis in over 16s
- AAOS: Osteoarthritis of the Knee
- Ottawa Knee Rule 相关公开资料
