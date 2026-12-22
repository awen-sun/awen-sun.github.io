(() => {
  "use strict";

  const stageData = [
    {
      title: "定思路框架",
      role: "人 + Gemini（规划）",
      tools: "人先结合任务阅读研报、与带教讨论，确定研究问题与边界；Gemini 协助梳理思路、补出候选目录。Gemini 负责规划协助，不替人做方向取舍。",
      input: "用户任务原文、已知背景、带教讨论和可用研报；如材料缺失，先列为待补项。",
      output: "待确认的研究问题、范围边界、章节目录和关键问题清单；必要时回到此站重定框架。",
      human: "确认研究对象、问题定义、时间与业务边界、交付形式；不把模型给出的假设当成事实。",
      artifact: "研究问题、范围和目录的占位草案；具体假设与材料仍待人补齐。"
    },
    {
      title: "查数底稿",
      role: "GPT（批量执行 / 分类整理）",
      tools: "GPT 可协助批量查数与分类整理。底稿逐项预留来源链接、来源日期、数据口径和单位/期间，来源必须可点击回原文核验；本模拟不会联网检索。",
      input: "已确认的研究框架、指标清单、可用的公开/授权资料与数据口径要求。",
      output: "带字段、引用位置和待核验标记的数据底稿；缺项明确留白，不补造数值或来源。",
      human: "人工确认研究对象、指标定义、统计期间、单位与口径，再决定可比性；此闸门只确认待查范围，不表示事实已核验。",
      artifact: "数据底稿字段骨架：指标 / 定义 / 单位期间 / 数值 / 来源链接 / 来源日期 / 核验状态。所有事实栏待填。"
    },
    {
      title: "核查返工",
      role: "Gemini 初查 · GPT 返工 · 按需定向补证",
      tools: "Gemini 协助初查逻辑或异常；发现疑点时可退回 GPT 补数、分类并同步底稿；确有需要再用 Perplexity 或 IMA 定向补证。新线索要回到底稿并留可点击来源，不假设 Agent 自动挑选工具。",
      input: "带来源字段的底稿、异常项、口径差异和待证问题。",
      output: "待核差异清单、补证任务和底稿更新标记；没有可核验来源的项目保持未确认。",
      human: "判断证据是否来自合适原始来源、口径是否可比、差异能否解释；不把初查或模拟返工叫作核实完成。",
      artifact: "待核疑点与来源追踪清单；点击返工只演示 GPT 补证回路，不增加真实数据。"
    },
    {
      title: "结论与逐页逻辑",
      role: "人 + Gemini（提炼与论证）",
      tools: "人负责判断和取舍；Gemini 可协助提炼 insights、打磨论证与逐页结构。若证据不支持原问题，应回到第一站调整框架。",
      input: "由人审核后的证据底稿（如有）、异常处理记录（如有）、已确认框架和交付对象。",
      output: "页间论证顺序、单页文字/图表逻辑、待填结论和关联数据；结论须逐条回链证据。",
      human: "确认每个判断有证据支撑，区分事实、推论和假设；定稿前锁定文稿与数据，不用模型填空。",
      artifact: "逐页论证结构草案：结论栏留空、证据链待挂接，逻辑与数据由人确认。"
    },
    {
      title: "范式与分批排版",
      role: "GPT（范式 / 母版参考）→ Manus（模板排版）",
      tools: "把参考 PPT / 模板交给 GPT，先做两页参考范式图片；人反馈后再让 GPT 整理母版 PPT 参考。随后交 Manus 在既定模板上分批排版。排版严格不改已锁定的逻辑、文稿和数据。",
      input: "人工确认的逐页逻辑、锁定文稿与数据、参考模板、两页范式反馈和母版 PPT 参考。",
      output: "按模板分批排版的页面草稿和待检查列表；本地模拟不会制作或声称已有 PPT。",
      human: "确认内容与模板锁定后再排版；逐批比对原始文稿、图表数据与模板规范。闸门只记录人工确认，不代表 PPT 已制作。",
      artifact: "待锁定的文稿、数据和模板清单；这里只演示闸门状态，不生成实际幻灯片。"
    },
    {
      title: "检查复盘",
      role: "人 + AI（辅助检查）",
      tools: "人主导终审，AI 可辅助查找数据、文本、逻辑和版式问题；检查结果要定位到页码/底稿行，并返回相应站点修改。",
      input: "模板内页面草稿、锁定稿、数据底稿和质量检查清单。",
      output: "问题清单、回退站点、修改记录与下一轮复核事项；本模拟只生成交接模板。",
      human: "由人复核数据来源和口径、文稿表述、论证逻辑、版式规范及所有改动；签收前确认问题均有记录。",
      artifact: "终检清单与回退路径占位稿；没有真实数据核验、文稿审阅或版式检查结果。"
    }
  ];

  const examples = {
    report: "围绕美的集团，梳理家电业务的核心增长驱动与风险，并形成一份可讨论的研报提纲。",
    generic: "把一项跨部门调研任务拆成可执行步骤，明确交付物、依赖、风险和人工验收点。"
  };
  const stageNames = stageData.map((stage) => stage.title);
  const reportPlan = [
    "定思路框架：结合任务、阅读研报并与带教讨论，写明研究问题、范围、目录和待补背景。",
    "查数底稿：由 GPT 批量查数/分类；逐条预留指标定义、单位期间、来源链接、来源日期与核验状态。",
    "核查返工：Gemini 协助初查；疑点按需退回 GPT 补充并同步底稿，必要时用 Perplexity / IMA 定向补证。",
    "结论与逐页逻辑：人判断、Gemini 协助提炼；必要时重定框架；逐页锁定论证、文稿和数据。",
    "范式与分批排版：GPT 先做两页参考范式，经人反馈形成母版 PPT 参考；Manus 在模板上分批排版，不改锁定内容。",
    "检查复盘：人 + AI 对照清单检查数据、文本、逻辑、版式；问题返回相应环节。"
  ];
  const genericPlan = [
    "明确任务：保留用户原始目标，补充范围、对象、成功标准、时间和约束；缺项标为待确认。",
    "拆解与建底稿：建立输入材料、任务项、责任人、依赖和来源/日期/口径字段；未提供信息留空。",
    "核查与返工：列出不一致、待证问题和风险；指定人工确认点与按需补充材料的路径。",
    "组织结论与逻辑：按交付对象组织论点和逐项证据；区分事实、判断与待确认假设。",
    "对齐范式并编排：在确认的模板/规范中分批组织内容；未经同意不改已锁定的要求和数据。",
    "检查复盘：检查覆盖度、准确性、依赖、格式和验收条件；把未完成项交接给负责人处理。"
  ];

  document.addEventListener("DOMContentLoaded", () => {
    const byId = (id) => document.getElementById(id);
    const page = document.querySelector(".workflow-main");
    const body = document.body;
    const viewport = byId("factoryViewport");
    const frame = document.querySelector(".factory-frame");
    const world = byId("factoryWorld");
    const nodes = Array.from(document.querySelectorAll(".station-node"));
    const taskForm = byId("taskForm");
    const taskInput = byId("taskInput");
    const startButton = byId("startButton");
    const pauseButton = byId("pauseButton");
    const resetButton = byId("resetButton");
    const modeButtons = Array.from(document.querySelectorAll(".mode-button"));
    const preview = byId("inputPreview");
    const taskPreviewText = byId("taskPreviewText");
    const taskError = byId("taskError");
    const humanGate = byId("humanGate");
    const gateConfirm = byId("gateConfirm");
    const finalOutput = byId("finalOutput");
    const markdownOutput = byId("markdownOutput");
    const progressBar = document.querySelector(".progress-track");
    const progressFill = byId("progressFill");
    const runLog = byId("runLog");
    const logEmpty = byId("logEmpty");
    const reworkBox = byId("reworkBox");
    const reworkButton = byId("reworkButton");
    const reworkStatus = byId("reworkStatus");

    if (!page || !viewport || !world || !taskForm || !taskInput || nodes.length !== stageData.length) return;
    body.classList.add("workflow-ready");

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let state = "idle";
    let mode = "report";
    let currentTask = "";
    let currentIndex = -1;
    let gateNumber = 0;
    let gateStageIndex = -1;
    let selectedIndex = 0;
    let completed = new Set();
    let runLogCount = 0;
    let startedAt = 0;
    let timerId = 0;
    let timerDueAt = 0;
    let remainingMs = 0;
    let runToken = 0;
    let reworkPhase = 0;
    let downloadUrl = "";
    let downloadTimer = 0;
    let clickGuardTimer = 0;
    let suppressClick = false;
    let pointerSession = null;
    let rotation = { x: 54, y: -7, z: -7, zoom: 1 };
    let flatMode = reducedMotion.matches;

    const progressLabel = byId("progressLabel");
    const workflowStateLabel = byId("workflowStateLabel");
    const lineStatus = byId("lineStatus");
    const artifactText = byId("artifactText");
    const logCount = byId("logCount");
    const charCount = byId("charCount");
    const detailIndex = byId("detailIndex");
    const detailTitle = byId("detailTitle");
    const detailRole = byId("detailRole");
    const detailTools = byId("detailTools");
    const detailInput = byId("detailInput");
    const detailOutput = byId("detailOutput");
    const detailHuman = byId("detailHuman");
    const detailStageState = byId("detailStageState");
    const flatToggle = byId("flatToggle");

    function clearTimer() {
      if (timerId) window.clearTimeout(timerId);
      timerId = 0;
      timerDueAt = 0;
    }

    function stateText(next) {
      const labels = {
        idle: ["等待任务", "工位待命"],
        running: ["模拟运行中", `第 ${Math.max(1, currentIndex + 1)} 站运行演示`],
        paused: ["演示已暂停", "演示已暂停"],
        "waiting-gate": ["等待人工确认", gateNumber === 1 ? "等待口径确认" : "等待内容与模板锁定"],
        "waiting-rework": ["等待补证动作", "等待补证回到核查"],
        complete: ["演示结束", "六站演示完成"]
      };
      return labels[next] || ["等待任务", "工位待命"];
    }

    function updateProgress() {
      const count = completed.size;
      progressLabel.textContent = `${count} / 6 站`;
      progressBar.setAttribute("aria-valuenow", String(count));
      progressFill.style.width = `${(count / stageData.length) * 100}%`;
    }

    function updateNodes() {
      nodes.forEach((node, index) => {
        const isCurrent = index === currentIndex;
        const isDone = completed.has(index);
        node.classList.toggle("is-selected", index === selectedIndex);
        node.classList.toggle("is-done", isDone);
        node.classList.toggle("is-running", isCurrent && (state === "running" || state === "paused"));
        node.classList.toggle("is-gate", isCurrent && state === "waiting-gate");
        node.setAttribute("aria-pressed", String(index === selectedIndex));
      });
      frame.classList.toggle("has-focus", selectedIndex >= 0);
    }

    function selectedStatus(index) {
      if (index === currentIndex && state === "waiting-gate") return "等待人工确认 · 不代表事实已核验";
      if (index === currentIndex && state === "waiting-rework") return "等待补证动作 · 点击确认后继续";
      if (index === currentIndex && state === "running") return "当前站点 · 流程演示中";
      if (index === currentIndex && state === "paused") return "当前站点 · 演示已暂停";
      if (completed.has(index)) return "流程步骤已演示 · 非实际完成";
      if (state === "complete") return "未执行的返工环节 · 需人工触发";
      return "查看分工 · 尚未执行";
    }

    function updateReworkControl() {
      const isVerification = selectedIndex === 2;
      reworkBox.hidden = !isVerification;
      const canStart = state === "running" && currentIndex === 2;
      const canResume = state === "waiting-rework";
      const canPauseReturn = state === "paused" && currentIndex === 2;
      reworkButton.disabled = !(canStart || canResume || canPauseReturn);
      reworkButton.textContent = reworkPhase === 1 ? "补证已记入，继续核查" : "退回 GPT 补证";
      if (reworkPhase === 1) {
        reworkStatus.textContent = "返工回路已暂停在核查站；确认模拟补证回填后，流程从本步继续。未新增真实数据或来源。";
      } else if (state === "running" && currentIndex === 2) {
        reworkStatus.textContent = "可将疑点模拟退回 GPT 补证，再把状态带回核查；不会检索或填入真实来源。";
      } else {
        reworkStatus.textContent = "仅在第 3 站运行或暂停时开放；点击可模拟退回 GPT 补证，再回到核查。";
      }
    }

    function updateState(next) {
      state = next;
      body.dataset.workflowState = next;
      body.dataset.currentStage = String(currentIndex >= 0 ? currentIndex + 1 : 0);
      page.dataset.state = next;
      page.dataset.currentStage = body.dataset.currentStage;
      const labels = stateText(next);
      workflowStateLabel.textContent = labels[0];
      lineStatus.textContent = labels[1];
      pauseButton.disabled = !(next === "running" || next === "paused");
      pauseButton.textContent = next === "paused" ? "继续" : "暂停";
      startButton.disabled = next !== "idle";
      updateNodes();
      updateReworkControl();
    }

    function updateSelection(index) {
      selectedIndex = index;
      const stage = stageData[index];
      detailIndex.textContent = `${String(index + 1).padStart(2, "0")} / 06`;
      detailTitle.textContent = stage.title;
      detailRole.textContent = stage.role;
      detailTools.textContent = stage.tools;
      detailInput.textContent = stage.input;
      detailOutput.textContent = stage.output;
      detailHuman.textContent = stage.human;
      detailStageState.textContent = selectedStatus(index);
      updateNodes();
      updateReworkControl();
    }

    function updateSelectedStatus() {
      detailStageState.textContent = selectedStatus(selectedIndex);
      updateNodes();
      updateReworkControl();
    }

    function addLog(message) {
      const item = document.createElement("li");
      const time = document.createElement("time");
      const text = document.createElement("span");
      const elapsed = Math.max(0, Math.floor((Date.now() - startedAt) / 1000));
      time.textContent = `${String(Math.floor(elapsed / 60)).padStart(2, "0")}:${String(elapsed % 60).padStart(2, "0")}`;
      text.textContent = message;
      item.append(time, text);
      runLog.append(item);
      runLogCount += 1;
      logCount.textContent = `${runLogCount} 条`;
      logEmpty.hidden = true;
    }

    function setMode(next) {
      mode = next === "generic" ? "generic" : "report";
      modeButtons.forEach((button) => {
        const active = button.dataset.mode === mode;
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", String(active));
      });
    }

    function setInputLocked(locked) {
      taskInput.disabled = locked;
      modeButtons.forEach((button) => { button.disabled = locked; });
      document.querySelectorAll("[data-example]").forEach((button) => { button.disabled = locked; });
    }

    function setFlatMode(flat) {
      flatMode = Boolean(flat);
      page.classList.toggle("is-flat", flatMode);
      flatToggle.setAttribute("aria-pressed", String(flatMode));
      flatToggle.setAttribute("aria-label", flatMode ? "切换到 3D 工厂视图" : "切换到二维阅读模式");
      flatToggle.textContent = flatMode ? "开启 3D" : "二维阅读";
    }

    function setRotation() {
      world.style.setProperty("--rx", `${rotation.x.toFixed(1)}deg`);
      world.style.setProperty("--ry", `${rotation.y.toFixed(1)}deg`);
      world.style.setProperty("--rz", `${rotation.z.toFixed(1)}deg`);
      world.style.setProperty("--zoom", rotation.zoom.toFixed(2));
    }

    function resetView() {
      rotation = { x: 54, y: -7, z: -7, zoom: 1 };
      setRotation();
    }

    function zoomBy(amount) {
      rotation.zoom = Math.min(1.2, Math.max(.78, rotation.zoom + amount));
      setRotation();
    }

    function scheduleStage(delay, token) {
      clearTimer();
      remainingMs = delay;
      timerDueAt = Date.now() + delay;
      timerId = window.setTimeout(() => {
        timerId = 0;
        timerDueAt = 0;
        if (token !== runToken || state !== "running") return;
        completeCurrentStage(token);
      }, delay);
    }

    function activateStage(index, token) {
      if (token !== runToken) return;
      currentIndex = index;
      remainingMs = 0;
      gateStageIndex = -1;
      artifactText.textContent = stageData[index].artifact;
      updateState("running");
      updateSelectedStatus();
      addLog(`第 ${index + 1} 站开始：${stageNames[index]}（流程模拟）`);
      const delay = index === 2 ? 1120 : 820;
      scheduleStage(delay, token);
    }

    function openGate(number, token) {
      if (token !== runToken) return;
      gateNumber = number;
      gateStageIndex = number === 1 ? 1 : 4;
      const first = number === 1;
      byId("gateOverline").textContent = first ? "HUMAN CHECKPOINT 01" : "HUMAN CHECKPOINT 02";
      byId("gateTitle").textContent = first ? "证据口径确认" : "内容与模板锁定";
      byId("gateBody").textContent = first
        ? "请由人确认研究范围、指标定义、期间、单位与比较口径是否适当。点击确认只表示同意进入下一步，不代表事实已核验、数据已查实或来源已打开。"
        : "请由人确认逐页逻辑、文稿和数据已锁定，并确认可按指定模板分批排版。点击确认只记录工作顺序，不代表模板已执行、PPT 已完成或内容已审阅。";
      gateConfirm.textContent = first ? "确认口径，继续演示 →" : "确认锁定，继续演示 →";
      humanGate.hidden = false;
      updateState("waiting-gate");
      detailStageState.textContent = selectedStatus(selectedIndex);
      addLog(first ? "第 2 站完成流程展示；暂停等待人工确认研究范围与证据口径（不是事实核验）。" : "第 5 站完成流程展示；暂停等待人工确认内容与模板锁定（不是 PPT 完成）。");
      humanGate.scrollIntoView({ behavior: reducedMotion.matches ? "auto" : "smooth", block: "nearest" });
    }

    function completeCurrentStage(token) {
      if (token !== runToken || state !== "running" || currentIndex < 0) return;
      const index = currentIndex;
      completed.add(index);
      updateProgress();
      addLog(`第 ${index + 1} 站流程展示完成：${stageNames[index]}。该状态不代表真实研究产出。`);
      if (index === 1) {
        openGate(1, token);
        return;
      }
      if (index === 4) {
        openGate(2, token);
        return;
      }
      if (index >= stageData.length - 1) {
        finishRun(token);
        return;
      }
      activateStage(index + 1, token);
    }

    function gateContinue() {
      if (state !== "waiting-gate") return;
      const wasFirst = gateNumber === 1;
      const nextIndex = gateStageIndex + 1;
      addLog(wasFirst
        ? "人工确认已记录：同意按当前待查范围继续；没有标记任何数据为已核验。"
        : "人工确认已记录：同意按锁定内容与模板继续演示；没有生成实际页面。"
      );
      humanGate.hidden = true;
      gateNumber = 0;
      gateStageIndex = -1;
      activateStage(nextIndex, runToken);
    }

    function pauseRun() {
      if (state === "running") {
        remainingMs = timerId ? Math.max(0, timerDueAt - Date.now()) : 0;
        clearTimer();
        updateState("paused");
        addLog(`演示已暂停在第 ${currentIndex + 1} 站；可继续或在核查站模拟返工。`);
        updateSelectedStatus();
      } else if (state === "paused") {
        updateState("running");
        addLog(`继续第 ${currentIndex + 1} 站的流程演示。`);
        scheduleStage(remainingMs || 820, runToken);
        updateSelectedStatus();
      }
    }

    function beginRework() {
      if (selectedIndex !== 2) return;
      if (state === "running" && currentIndex === 2) {
        remainingMs = 0;
        clearTimer();
        reworkPhase = 1;
        updateState("waiting-rework");
        artifactText.textContent = "返工回路占位：疑点已模拟退回 GPT 补证；未联网、未新增数据或来源。";
        addLog("人工点击模拟返工：核查疑点退回 GPT 补证，随后同步底稿；未调用模型。点击确认模拟回填以继续。");
        updateSelectedStatus();
      } else if (state === "paused" && currentIndex === 2 && reworkPhase === 0) {
        clearTimer();
        reworkPhase = 1;
        updateState("waiting-rework");
        artifactText.textContent = "返工回路占位：疑点已模拟退回 GPT 补证；未联网、未新增数据或来源。";
        addLog("暂停状态下模拟返工：疑点退回 GPT 补证并等待人工点击回填；没有实际补证。");
        updateSelectedStatus();
      } else if (state === "waiting-rework" && reworkPhase === 1) {
        reworkPhase = 2;
        addLog("人工点击模拟补证回填：回到第 3 站继续核查；本地模板状态变更，不代表证据已补齐。");
        artifactText.textContent = "补证回路已记录并返回核查站；待真实来源、日期、口径和复核结果补齐。";
        updateState("running");
        scheduleStage(820, runToken);
        updateSelectedStatus();
      }
    }

    function longestBacktickRun(text) {
      const runs = text.match(/`+/g) || [];
      return Math.max(0, ...runs.map((run) => run.length));
    }

    function fenced(text) {
      const fence = "`".repeat(Math.max(3, longestBacktickRun(text) + 1));
      return `${fence}\n${text}\n${fence}`;
    }

    function buildMarkdown() {
      const isReport = mode === "report";
      const plan = isReport ? reportPlan : genericPlan;
      const kind = isReport ? "研报工作流" : "通用任务结构";
      const slides = isReport
        ? [
            "01｜封面：研究对象、主题、版本与日期（待填写）",
            "02｜关键问题与结论：结论占位、证据链接待补，不预填观点",
            "03｜研究范围与方法：定义、期间、口径与边界待确认",
            "04｜业务/行业拆解：逐项对应可核验材料，数据待补",
            "05｜关键指标与图表：图表题、单位、期间、来源字段待补",
            "06｜风险与待验证假设：区分事实、推论和未证实假设",
            "07｜结论与跟踪清单：结论待证据支持，行动项待人工确认",
            "附录｜数据底稿、来源索引、口径说明与问题记录（待填写）"
          ]
        : [
            "01｜任务目标与验收标准（待确认）",
            "02｜范围、输入材料与约束（待填写）",
            "03｜依赖、任务拆解与责任分配（待填写）",
            "04｜执行结果或交付章节（占位，不自动生成）",
            "05｜风险、异常与证据引用（待补齐）",
            "06｜验收、未完成项与后续安排（待人工确认）"
          ];
      const lines = [
        "# 结构化任务交接单",
        "",
        `- 模式：${kind}`,
        "- 生成方式：浏览器本地交互模拟；未调用模型、未联网查数、未上传输入。",
        "- 状态边界：此文件是任务计划/待填写模板，不代表事实核验结果、研究结论或已完成 PPT。",
        "",
        "## 用户原始输入",
        "",
        fenced(currentTask),
        "",
        "## 六阶段计划",
        "",
        ...plan.map((item, index) => `${index + 1}. **${stageNames[index]}** — ${item}`),
        "",
        "## 数据底稿字段（待填；此处没有查得的数据或来源）",
        "",
        "| 指标/字段 | 定义 | 数值 | 单位/期间 | 来源链接（待填） | 来源日期（待填） | 口径/核验状态 |",
        "| --- | --- | --- | --- | --- | --- | --- |",
        "| [待填写] | [待定义] | [待查] | [待确认] | [待补可点击原始来源] | [待补] | [待核验] |",
        "| [待填写] | [待定义] | [待查] | [待确认] | [待补可点击原始来源] | [待补] | [待核验] |",
        "",
        isReport ? "## 逐页规划草案（仅结构，不含事实结论）" : "## 交付结构草案（仅任务结构，不含事实结果）",
        "",
        ...slides.map((slide) => `- ${slide}`),
        "",
        "## 质量检查清单（执行时逐项勾选）",
        "",
        "- [ ] 任务范围、研究对象、时间边界与验收标准已由人确认。",
        "- [ ] 每个数据项均有可点击来源、来源日期、定义、单位/期间和口径；缺失项明确留白。",
        "- [ ] 已由人对照原始来源核验数值与引用，模型初查不作为核验结论。",
        "- [ ] 事实、推论、假设与待确认问题分开表达；没有未经证据支持的结论。",
        "- [ ] 逐页逻辑、单页文字/图表逻辑与文稿、数据已由人审核并锁定。",
        "- [ ] 排版遵照确认的模板；未擅自改动锁定的逻辑、文稿或数据。",
        "- [ ] 人工复核文本、计算口径、逻辑、版式与未完成事项，并记录问题回退站点。",
        "",
        "## 当前限制",
        "",
        "- 本地模拟没有实际执行查数、来源点击核验、模型分析、PPT 排版或事实复核。",
        "- 人工闸门的点击只记录流程确认，不表示事实已核实、内容已审阅或交付已完成。",
        "- 所有方括号字段均需由任务负责人补齐；禁止将空白模板当作研究成果。",
        ""
      ];
      return lines.join("\n");
    }

    function finishRun(token) {
      if (token !== runToken) return;
      currentIndex = stageData.length - 1;
      updateProgress();
      updateState("complete");
      artifactText.textContent = "六站流程演示到达出口。仅生成空白交接结构，未生成事实、来源、结论或 PPT。";
      addLog("流程演示结束：交接单为待补充模板，不含已核查事实或已完成内容。");
      markdownOutput.textContent = buildMarkdown();
      finalOutput.hidden = false;
      finalOutput.scrollIntoView({ behavior: reducedMotion.matches ? "auto" : "smooth", block: "nearest" });
    }

    function cancelDownload() {
      if (downloadTimer) window.clearTimeout(downloadTimer);
      downloadTimer = 0;
      if (downloadUrl) URL.revokeObjectURL(downloadUrl);
      downloadUrl = "";
    }

    function resetRun(clearInput) {
      runToken += 1;
      clearTimer();
      if (clickGuardTimer) window.clearTimeout(clickGuardTimer);
      clickGuardTimer = 0;
      suppressClick = false;
      pointerSession = null;
      cancelDownload();
      remainingMs = 0;
      currentIndex = -1;
      gateNumber = 0;
      gateStageIndex = -1;
      completed = new Set();
      runLogCount = 0;
      startedAt = 0;
      reworkPhase = 0;
      currentTask = "";
      runLog.replaceChildren();
      logCount.textContent = "0 条";
      logEmpty.hidden = false;
      humanGate.hidden = true;
      finalOutput.hidden = true;
      markdownOutput.textContent = "";
      byId("copyStatus").textContent = "";
      preview.hidden = true;
      taskPreviewText.textContent = "";
      artifactText.textContent = "等待输入任务。开始后仅生成阶段占位说明，不生成事实或结论。";
      taskError.hidden = true;
      if (clearInput) {
        taskInput.value = "";
        charCount.textContent = "0";
        setMode("report");
      }
      taskInput.disabled = false;
      modeButtons.forEach((button) => { button.disabled = false; });
      document.querySelectorAll("[data-example]").forEach((button) => { button.disabled = false; });
      updateProgress();
      updateState("idle");
      updateSelection(0);
      byId("gateBody").textContent = "";
      byId("gateTitle").textContent = "证据口径确认";
      byId("gateOverline").textContent = "HUMAN CHECKPOINT 01";
      gateConfirm.textContent = "确认口径，继续演示 →";
    }

    function beginRun() {
      if (state !== "idle") return;
      const rawTask = taskInput.value;
      if (!rawTask.trim()) {
        taskError.hidden = false;
        taskInput.focus();
        return;
      }
      taskError.hidden = true;
      cancelDownload();
      currentTask = rawTask;
      completed = new Set();
      currentIndex = -1;
      gateNumber = 0;
      gateStageIndex = -1;
      runLog.replaceChildren();
      runLogCount = 0;
      logCount.textContent = "0 条";
      logEmpty.hidden = false;
      startedAt = Date.now();
      runToken += 1;
      const token = runToken;
      taskPreviewText.textContent = rawTask;
      preview.hidden = false;
      finalOutput.hidden = true;
      markdownOutput.textContent = "";
      byId("copyStatus").textContent = "";
      setInputLocked(true);
      addLog(`开始${mode === "report" ? "研报工作流" : "通用任务结构"}流程模拟；输入仅留在当前页面。`);
      activateStage(0, token);
      updateProgress();
    }

    taskForm.addEventListener("submit", (event) => {
      event.preventDefault();
      beginRun();
    });

    taskInput.addEventListener("input", () => {
      charCount.textContent = String(taskInput.value.length);
      if (taskInput.value.trim()) taskError.hidden = true;
    });

    modeButtons.forEach((button) => button.addEventListener("click", () => {
      if (state !== "idle") return;
      setMode(button.dataset.mode);
    }));

    document.querySelectorAll("[data-example]").forEach((button) => button.addEventListener("click", () => {
      if (state !== "idle") return;
      const exampleMode = button.dataset.example === "generic" ? "generic" : "report";
      setMode(exampleMode);
      taskInput.value = examples[exampleMode];
      charCount.textContent = String(taskInput.value.length);
      taskError.hidden = true;
      taskInput.focus();
    }));

    nodes.forEach((node, index) => node.addEventListener("click", () => {
      if (suppressClick) return;
      updateSelection(index);
    }));

    gateConfirm.addEventListener("click", gateContinue);
    pauseButton.addEventListener("click", pauseRun);
    resetButton.addEventListener("click", () => resetRun(true));
    reworkButton.addEventListener("click", beginRework);
    byId("zoomIn").addEventListener("click", () => zoomBy(.08));
    byId("zoomOut").addEventListener("click", () => zoomBy(-.08));
    byId("resetView").addEventListener("click", resetView);
    flatToggle.addEventListener("click", () => setFlatMode(!flatMode));

    viewport.addEventListener("pointerdown", (event) => {
      if (event.button !== undefined && event.button !== 0) return;
      if (flatMode) return;
      pointerSession = {
        id: event.pointerId,
        pointerType: event.pointerType,
        startX: event.clientX,
        startY: event.clientY,
        lastX: event.clientX,
        lastY: event.clientY,
        moved: 0,
        rotating: event.pointerType !== "touch"
      };
    });

    document.addEventListener("pointermove", (event) => {
      if (!pointerSession || event.pointerId !== pointerSession.id || flatMode) return;
      const dx = event.clientX - pointerSession.lastX;
      const dy = event.clientY - pointerSession.lastY;
      const totalX = event.clientX - pointerSession.startX;
      const totalY = event.clientY - pointerSession.startY;
      pointerSession.moved = Math.max(pointerSession.moved, Math.hypot(totalX, totalY));
      if (!pointerSession.rotating && pointerSession.moved > 5) {
        if (Math.abs(totalX) > Math.abs(totalY) * 1.08) {
          pointerSession.rotating = true;
          frame.classList.add("is-dragging");
          viewport.classList.add("is-dragging");
        } else if (Math.abs(totalY) > Math.abs(totalX) * 1.08) {
          pointerSession = null;
          return;
        }
      }
      if (!pointerSession.rotating) return;
      if (pointerSession.moved > 4) {
        frame.classList.add("is-dragging");
        viewport.classList.add("is-dragging");
      }
      rotation.y += dx * .34;
      rotation.x = Math.max(34, Math.min(72, rotation.x - dy * .22));
      setRotation();
      pointerSession.lastX = event.clientX;
      pointerSession.lastY = event.clientY;
    });

    function endPointer(event) {
      if (!pointerSession || (event && event.pointerId !== undefined && event.pointerId !== pointerSession.id)) return;
      const moved = pointerSession.moved;
      pointerSession = null;
      frame.classList.remove("is-dragging");
      viewport.classList.remove("is-dragging");
      if (moved > 7) {
        suppressClick = true;
        if (clickGuardTimer) window.clearTimeout(clickGuardTimer);
        clickGuardTimer = window.setTimeout(() => { suppressClick = false; clickGuardTimer = 0; }, 160);
      }
    }
    document.addEventListener("pointerup", endPointer);
    document.addEventListener("pointercancel", endPointer);

    viewport.addEventListener("keydown", (event) => {
      const node = event.target.closest(".station-node");
      if (node && ["ArrowLeft", "ArrowRight"].includes(event.key)) {
        event.preventDefault();
        const index = nodes.indexOf(node);
        const next = (index + (event.key === "ArrowRight" ? 1 : nodes.length - 1)) % nodes.length;
        nodes[next].focus();
        updateSelection(next);
        return;
      }
      if (node) return;
      const changes = { ArrowLeft: [0, -7], ArrowRight: [0, 7], ArrowUp: [-4, 0], ArrowDown: [4, 0] };
      if (changes[event.key]) {
        event.preventDefault();
        rotation.x = Math.max(34, Math.min(72, rotation.x + changes[event.key][0]));
        rotation.y += changes[event.key][1];
        setRotation();
      } else if (event.key === "Home") {
        event.preventDefault();
        resetView();
      } else if (event.key === "+" || event.key === "=") {
        event.preventDefault();
        zoomBy(.08);
      } else if (event.key === "-") {
        event.preventDefault();
        zoomBy(-.08);
      }
    });

    byId("copyOutput").addEventListener("click", async () => {
      const text = markdownOutput.textContent;
      try {
        await navigator.clipboard.writeText(text);
        byId("copyStatus").textContent = "已复制交接模板。";
      } catch (_) {
        byId("copyStatus").textContent = "浏览器未授予剪贴板权限；可选择下方文本后手动复制。";
      }
    });

    byId("downloadOutput").addEventListener("click", () => {
      if (!markdownOutput.textContent) return;
      cancelDownload();
      const blob = new Blob([markdownOutput.textContent], { type: "text/markdown;charset=utf-8" });
      downloadUrl = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = downloadUrl;
      anchor.download = mode === "report" ? "personal-research-handoff.md" : "generic-task-handoff.md";
      anchor.hidden = true;
      document.body.append(anchor);
      anchor.click();
      anchor.remove();
      downloadTimer = window.setTimeout(() => {
        if (downloadUrl) URL.revokeObjectURL(downloadUrl);
        downloadUrl = "";
        downloadTimer = 0;
      }, 30000);
    });

    setRotation();
    setFlatMode(flatMode);
    updateProgress();
    updateState("idle");
    updateSelection(0);
  });
})();
