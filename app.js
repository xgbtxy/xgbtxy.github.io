(function () {
  "use strict";

  var PRESETS = {
    light: {
      reduction: 36.7,
      speedup: 1.52,
      en: "Light Refactor",
      zh: "轻度重构"
    },
    balanced: {
      reduction: 58.0,
      speedup: 1.88,
      en: "Balanced Mixed",
      zh: "日常混合开发"
    },
    heavy: {
      reduction: 83.3,
      speedup: 2.36,
      en: "Heavy CI Logs",
      zh: "重度 CI 日志"
    }
  };

  var I18N = {
    en: {
      nav_estimator: "Estimator",
      nav_record: "Track Record",
      nav_demos: "Demos",
      nav_kit: "Lite Kit",
      nav_tip: "Support / Tip",
      nav_home: "Overview",
      hero_status: "MIT · Pure Rust · ap v2.93.0 · Zero External Dependencies",
      hero_title: "Yan Chen (xgbtxy)",
      hero_sub:
        "Independent Rust & AI tooling builder focused on deterministic coding-agent primitives, upstream open-source fixes, and formal internet standards verification.",
      hero_quote:
        "\"I don't think technology has walls anymore—we're in the best era to learn quickly, pick up useful information, and build the right thing at the right time, hhh.\"",
      proof_1_label: "xgbtxy/ap · 7 crates · MIT",
      proof_2_label: "Officially merged upstream PRs",
      proof_3_label: "Official IETF RFC errata · 0 rejected",
      proof_4_label: "1080p isolated terminal runs",
      est_kicker: "Interactive Benchmark Calculator",
      est_title: "ap Context-Waste & Token-Savings Estimator",
      est_desc:
        "Model monthly input-token overhead avoided by symbol-scoped AST reads, SQLite FTS5 log sieving, and Hashline edits.",
      est_controls_title: "Workload Parameters",
      preset_light_name: "Light Refactor",
      preset_balanced_name: "Balanced Mixed",
      preset_heavy_name: "Heavy CI Logs",
      lbl_turns: "Daily Agent Turns",
      lbl_context: "Avg Context / Log Read per Turn",
      lbl_price: "Model Input Price (per 1M tokens)",
      est_output_title: "Projected Monthly Impact (30-Day Window)",
      kpi_tokens_lbl: "Est. Monthly Tokens Saved",
      kpi_cost_lbl: "Est. Monthly Cost Saved",
      kpi_speed_lbl: "Projected Speedup Range",
      kpi_speed_sub: "Empirical v2.93.0 bounds",
      bar_baseline_lbl: "Monthly baseline input",
      bar_saved_lbl: "Estimated reduction",
      est_disclaimer:
        "Honest benchmark note: Estimates use empirical trace bounds (101,108 tool-call traces on xgbtxy/ap v2.93.0, 36.7%–83.3% token-waste reduction, 1.52x–2.36x speedup). Actual savings depend on repo size and task mix; run ap bench locally—including its negative controls—to measure your own repo.",
      code_qs_title: "ap v2.93.0 Quickstart (Direct CLI · Zero MCP Schema Overhead)",
      btn_copy: "Copy",
      btn_copied: "Copied",
      btn_copy_addr: "Copy Address",
      rec_kicker: "Verified Public Artifacts",
      rec_title: "Engineering Track Record",
      rec_desc:
        "Every item below maps to a public repository, merged upstream pull request, or authoritative standards record.",
      flagship_desc:
        "Single pure-Rust binary uniting 7 crates (atlas, splice, probe, sieve, guard, recall, baton), 6 compiled Tree-sitter grammars (Py/TS/JS/Go/Rust/C), embedded SQLite FTS5, 37 MCP tools, and 5-platform prebuilt binaries + SHA256SUMS.",
      chip_audit: "cached ap audit (10.03s -> 416ms)",
      chip_recall: "10k-rule FTS5 ap recall (20.57ms -> 0.33ms)",
      chip_mut: "mutation-kill improvement",
      chip_shield: "content-hashed anchors + TTL file leases",
      sub_prs: "70 Officially Merged Mainline Upstream PRs",
      eco_apache_title: "Apache Software Foundation",
      eco_cncf_title: "CNCF & Cloud-Native",
      eco_ai_title: "AI Runtimes, Agent SDKs & Data",
      eco_core_title: "Core Runtimes, HTTP, Codecs & Specs",
      sub_rfc: "3 Officially Verified IETF RFC Technical Errata (0 Held · 0 Rejected)",
      rfc_1_note: "Verified technical erratum on RFC 9983 Section 4.2.",
      rfc_2_note: "Verified technical erratum on RFC 10041 Section 4.2.5.",
      rfc_3_note: "Verified CDDL syntax erratum on RFC 8995 Section 5.7 (OPS Area).",
      research_note:
        "Additional independent systems manuscripts are currently under peer review — public identity indexed via ORCID 0009-0003-3963-6428.",
      demos_kicker: "YouTube · Isolated 1080p Terminal Captures",
      demos_title: "5 Public Technical Demos",
      demos_desc:
        "Short, narrated terminal walkthroughs recorded strictly on public repositories with reproducible CLI output.",
      ep1_title: "xgbtxy/ap Pure-Rust Agent Primitives Overview",
      ep1_desc: "End-to-end bilingual demo cutting agent context bloat with single-binary AST & FTS5 primitives.",
      ep2_title: "RFC 8995 EID 9352 & Upstream OSS Merges",
      ep2_desc: "Zero-false-positive verification discipline applied to IETF specifications and mainline OSS PRs.",
      ep3_title: "4 Deterministic Rust Harness Primitives",
      ep3_desc: "Why deterministic local tools beat prompt-heavy orchestration wrappers across multi-turn coding loops.",
      ep4_title: "ap v2.93.0 Speedups & File-Lease Shield",
      ep4_desc: "Walkthrough of 24.1x cached audit, 62.3x recall, and cooperative multi-agent file leases.",
      ep5_title: "4 Pure-Rust Multi-Agent Architecture Patterns",
      ep5_desc: "Sanitized live CLI traces of ap baton claim, Hashline anchors, and bounded handoff capsules.",
      ep_all_title: "Full 5-Episode 1080p Demo Playlist",
      ep_all_desc: "Watch all 5 episodes in order or follow the channel for upcoming pure-Rust benchmark runs and harness notes.",
      ep_all_cta: "Open YouTube Playlist ->",
      demo_watch: "Watch on YouTube ->",
      kit_kicker: "Free MIT Companion Bundle",
      kit_title: "Deterministic Multi-Agent Harness Lite Kit",
      kit_desc:
        "Open-source recipes and validation schemas designed to save the first two days of wiring reliable coding-agent workflows around ap.",
      kit_1_title: "FTS5 Sieve Recipes",
      kit_1_desc: "Digest patterns for noisy CI logs, JSONL streams, and CSV tables with verifiable before/after token counts.",
      kit_2_title: "Task-DAG JSON Schema + Validator",
      kit_2_desc: "Disjoint-scope task dependency schema plus example refactor, test-fix, and doc-sync DAG definitions.",
      kit_3_title: "Hashline & File-Lease Templates",
      kit_3_desc: "Drop-in patterns for content-hashed line anchors (L:HH|...) and cooperative TTL leases across parallel agents.",
      kit_4_title: "Reproducible ap bench Guide",
      kit_4_desc: "Self-contained instructions to measure speedup and token delta locally, including negative controls.",
      kit_cta: "Download Lite Kit v1.0.0 (MIT) ->",
      footer_support_title: "Support Open-Source Tooling",
      footer_support_desc:
        "xgbtxy/ap is MIT-licensed and free forever. If it saved your team time or tokens, optional support & consulting details live here—starring the repo helps just as much.",
      footer_support_cta: "Open Support & Consulting ->",
      footer_consult_title: "Small Contract Work & Tooling Reviews",
      footer_consult_desc:
        "Open to small contract work on deterministic agent tooling & Rust CLI harnesses — open a GitHub Issue or DM on X.",
      footer_meta: "MIT Licensed · Zero trackers · Zero external CDNs · Pure static HTML/CSS/JS",
      tip_kicker: "Optional Open-Source Support",
      tip_title: "Support xgbtxy/ap (USDC Tips)",
      tip_voice:
        "Everything I build here is open source and stays free. If ap saved you some time or tokens and you feel like buying me a coffee, verified USDC addresses are being added below. Zero pressure—starring the repo or saying hi in a GitHub Issue makes my day just as much, hhh.",
      tip_warn_title: "Send USDC ONLY on the exact listed network; wrong-network transfers cannot be recovered.",
      tip_warn_desc:
        "Confirm both asset (USDC) and network in your wallet before sending. Solana uses a non-EVM address format—never reuse an EVM address on Solana or vice versa.",
      tip_net_base_note: "Send USDC on Base network only.",
      tip_net_arb_note: "Send USDC on Arbitrum One network only.",
      tip_net_sol_note: "Send USDC on Solana network only (SPL USDC).",
      tip_addr_pending: "Verified deposit address publishing shortly — live test in progress.",
      tip_alt_title: "No-Cost Ways to Help & Consulting",
      tip_alt_desc:
        "Star github.com/xgbtxy/ap, share a real ap bench result from your codebase, or open an issue with an edge case. Open to small contract work on deterministic agent tooling & Rust CLI harnesses — open a GitHub Issue or DM on X.",
      tip_back: "<- Back to Yan's Overview & Estimator",
      toast_copied: "Copied to clipboard"
    },
    zh: {
      nav_estimator: "Token 估算器",
      nav_record: "公开履历",
      nav_demos: "视频演示",
      nav_kit: "开源套件",
      nav_tip: "请喝咖啡 / 打赏",
      nav_home: "主页",
      hero_status: "MIT · 纯 Rust · ap v2.93.0 · 零外部依赖",
      hero_title: "阿言 / Yan Chen (xgbtxy)",
      hero_sub:
        "独立 Rust 与 AI 编程工具开发者，专注于确定性代理底层原语（xgbtxy/ap）、主流开源社区上游修复与 IETF 互联网标准勘误。",
      hero_quote:
        "“我觉得技术没有壁垒，如今我们在最好的时代，可以轻而易举地获取很多有价值的信息，让我们在合适的时间做到合适的事情，hhh”",
      proof_1_label: "xgbtxy/ap · 7 个 crate · MIT",
      proof_2_label: "主流开源社区官方主线合并",
      proof_3_label: "IETF 官方 Verified 勘误 · 0 驳回",
      proof_4_label: "1080p 纯净终端实录演示",
      est_kicker: "交互式基准估算器",
      est_title: "ap 上下文浪费与 Token 节省估算器",
      est_desc:
        "按你的日常代理调用频率，估算 AST 符号级读取、SQLite FTS5 日志压缩与 Hashline 锚点编辑每月可省下的输入 Token。",
      est_controls_title: "工作负载参数",
      preset_light_name: "轻度重构",
      preset_balanced_name: "日常混合开发",
      preset_heavy_name: "重度 CI 日志",
      lbl_turns: "每日 Agent 轮次",
      lbl_context: "单轮平均读取上下文 / 日志",
      lbl_price: "模型输入单价（每百万 Token）",
      est_output_title: "月度预估收益（按 30 天计）",
      kpi_tokens_lbl: "预估每月节省 Token",
      kpi_cost_lbl: "预估每月节省费用",
      kpi_speed_lbl: "预估端到端提速区间",
      kpi_speed_sub: "v2.93.0 实测范围",
      bar_baseline_lbl: "月度原始输入量",
      bar_saved_lbl: "预估压缩比例",
      est_disclaimer:
        "实测声明：以上估算基于 xgbtxy/ap v2.93.0 在 101,108 条工具调用轨迹上的实测区间（Token 浪费降低 36.7%–83.3%，端到端提速 1.52x–2.36x）。真实收益取决于仓库体量与任务结构，建议本地运行 ap bench（含负对照样本）验证你自己的代码库。",
      code_qs_title: "ap v2.93.0 快速上手（直连 CLI · 零 MCP Schema 开销）",
      btn_copy: "复制",
      btn_copied: "已复制",
      btn_copy_addr: "复制地址",
      rec_kicker: "可核验公开记录",
      rec_title: "公开工程履历",
      rec_desc:
        "以下每项记录均对应公开代码仓库、主线合并 PR 或权威标准组织官方条目。",
      flagship_desc:
        "纯 Rust 单二进制工具箱，集成 7 个 crate（atlas、splice、probe、sieve、guard、recall、baton）、6 套内置 Tree-sitter 语法解析器（Py/TS/JS/Go/Rust/C）、嵌入式 SQLite FTS5、37 个 MCP 工具及 5 平台预编译二进制与 SHA256SUMS。",
      chip_audit: "热缓存 ap audit（10.03s -> 416ms）",
      chip_recall: "万条规则 FTS5 召回（20.57ms -> 0.33ms）",
      chip_mut: "变异测试击杀率提升",
      chip_shield: "内容哈希锚点 + TTL 文件租约",
      sub_prs: "70 个主流开源社区官方主线合并 PR",
      eco_apache_title: "Apache 基金会生态",
      eco_cncf_title: "CNCF 与云原生生态",
      eco_ai_title: "AI 运行时、Agent SDK 与数据引擎",
      eco_core_title: "基础运行时、HTTP、编解码与规范",
      sub_rfc: "3 条 IETF 官方 Verified 技术勘误（0 Held · 0 Rejected）",
      rfc_1_note: "RFC 9983 §4.2 官方确认技术勘误。",
      rfc_2_note: "RFC 10041 §4.2.5 官方确认技术勘误。",
      rfc_3_note: "RFC 8995 §5.7 CDDL 规范勘误（OPS 领域主席 Verified）。",
      research_note:
        "另有多篇独立系统研究手稿处于同行评审在审阶段，公开学术身份索引见 ORCID 0009-0003-3963-6428。",
      demos_kicker: "YouTube · 1080p 纯净终端演示",
      demos_title: "5 期公开技术演示",
      demos_desc:
        "基于公开代码库录制的短时长终端实操视频，命令与输出均可本地复现。",
      ep1_title: "xgbtxy/ap 纯 Rust 代理原语总览",
      ep1_desc: "双语演示单二进制 AST 切片与 FTS5 日志压薄如何削减上下文浪费。",
      ep2_title: "RFC 8995 EID 9352 与主流开源主线合并实战",
      ep2_desc: "把零误报自动化校验习惯用在标准规范校对与主流开源 PR 提交流程。",
      ep3_title: "4 个确定性 Rust Harness 底层原语",
      ep3_desc: "为什么稳定的本地确定性原语比堆提示词的编排框架更耐跑。",
      ep4_title: "ap v2.93.0 提速与多代理文件租约盾",
      ep4_desc: "实测 24.1x 缓存 audit、62.3x recall 与并发代理防覆盖文件租约。",
      ep5_title: "4 种纯 Rust 多代理协作工程模式",
      ep5_desc: "ap baton claim、Hashline 行锚点与精简交接胶囊的真实终端轨迹。",
      ep_all_title: "全部 5 期 1080p 演示合集播放列表",
      ep_all_desc: "按顺序观看全部 5 期实操演示，或关注频道获取后续纯 Rust 基准复测与 Harness 笔记。",
      ep_all_cta: "打开 YouTube 合集列表 ->",
      demo_watch: "前往 YouTube 观看 ->",
      kit_kicker: "免费 MIT 配套模板",
      kit_title: "确定性多代理 Harness 轻量套件（Lite Kit）",
      kit_desc:
        "面向个人与小团队的开源配置模板与校验脚本，帮你省掉前两天搭代理工程底座的踩坑时间。",
      kit_1_title: "FTS5 日志压薄配方",
      kit_1_desc: "针对冗长 CI 测试日志、JSONL 流和 CSV 表格的摘要方案与前后 Token 对比。",
      kit_2_title: "Task-DAG JSON Schema 与校验器",
      kit_2_desc: "互不重叠文件域的任务依赖图 Schema，附重构、修测试与文档同步示例。",
      kit_3_title: "Hashline 与文件租约模板",
      kit_3_desc: "开箱即用的内容哈希行锚点（L:HH|...）与并行代理 TTL 租约配置。",
      kit_4_title: "可复现 ap bench 指南",
      kit_4_desc: "在公开仓库本地复现提速与 Token 节省数据，包含负对照测试说明。",
      kit_cta: "下载 Lite Kit v1.0.0（MIT）->",
      footer_support_title: "支持开源工具维护",
      footer_support_desc:
        "xgbtxy/ap 采用 MIT 协议且一直免费。如果它刚好帮你省了时间或 Token，这里有自愿支持与小型合作入口；点个 Star 同样很开心。",
      footer_support_cta: "查看支持与合作方式 ->",
      footer_consult_title: "小型工程外包与工具定制",
      footer_consult_desc:
        "承接确定性 Agent 工具链与 Rust CLI Harness 相关小型合作——欢迎在 GitHub 提 Issue 或在 X 私信联系。",
      footer_meta: "MIT 开源 · 零追踪脚本 · 零外部 CDN · 纯静态 HTML/CSS/JS",
      tip_kicker: "自愿开源支持",
      tip_title: "支持 xgbtxy/ap（USDC 打赏）",
      tip_voice:
        "这些是我自己折腾的开源工具，一直免费。如果它刚好帮你省了点时间或 token，想请我喝杯咖啡，核验后的 USDC 收款地址即将上线；不打赏完全没关系，给仓库点个 star 或来 issue 里聊两句同样很开心，hhh",
      tip_warn_title: "请仅通过下方明确列出的对应网络转入 USDC；选错网络将导致资产永久丢失且无法找回。",
      tip_warn_desc:
        "转账前请再次核对币种（USDC）与链网络。Solana 地址格式与 EVM 网络（Base / Arbitrum One）不同，切勿混用。",
      tip_net_base_note: "仅限 Base 网络转入 USDC。",
      tip_net_arb_note: "仅限 Arbitrum One 网络转入 USDC。",
      tip_net_sol_note: "仅限 Solana 网络转入 USDC（SPL 格式）。",
      tip_addr_pending: "已核验的收款地址即将上线（小额实测中）。",
      tip_alt_title: "零成本支持方式与技术合作",
      tip_alt_desc:
        "给 github.com/xgbtxy/ap 点个 Star、分享你的本地 ap bench 实测结果或提一个边界 Case Issue 都是莫大鼓励。同时开放确定性 Agent 工具与 Rust CLI Harness 小型合作——欢迎提 GitHub Issue 或 X 私信。",
      tip_back: "<- 返回阿言主页与 Token 估算器",
      toast_copied: "已复制到剪贴板"
    }
  };

  var state = {
    lang: "en",
    preset: "balanced",
    turns: 120,
    contextK: 18,
    price: 3.0
  };

  var toastTimer = null;

  function loadSavedLang() {
    try {
      var saved = window.localStorage.getItem("yan_site_lang");
      if (saved === "en" || saved === "zh") {
        return saved;
      }
    } catch (_) {
      /* ignore storage restrictions */
    }
    return "en";
  }

  function saveLang(lang) {
    try {
      window.localStorage.setItem("yan_site_lang", lang);
    } catch (_) {
      /* ignore storage restrictions */
    }
  }

  function formatTokens(n) {
    if (n >= 1e9) {
      return (n / 1e9).toFixed(2) + "B";
    }
    if (n >= 1e6) {
      return (n / 1e6).toFixed(1) + "M";
    }
    return Math.round(n / 1e3) + "K";
  }

  function formatUsd(n) {
    return (
      "$" +
      n.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      })
    );
  }

  function showToast(msg) {
    var toast = document.getElementById("toast");
    if (!toast) {
      return;
    }
    toast.textContent = msg;
    toast.classList.add("visible");
    if (toastTimer) {
      window.clearTimeout(toastTimer);
    }
    toastTimer = window.setTimeout(function () {
      toast.classList.remove("visible");
    }, 2000);
  }

  function copyText(text, btn) {
    function onSuccess() {
      var dict = I18N[state.lang] || I18N.en;
      var origKey = btn.getAttribute("data-orig-i18n") || "btn_copy";
      btn.classList.add("copied");
      btn.textContent = dict.btn_copied;
      showToast(dict.toast_copied);
      window.setTimeout(function () {
        var cur = I18N[state.lang] || I18N.en;
        btn.classList.remove("copied");
        btn.textContent = cur[origKey] || cur.btn_copy;
      }, 1800);
    }

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(onSuccess).catch(function () {
        fallbackCopy(text, onSuccess);
      });
    } else {
      fallbackCopy(text, onSuccess);
    }
  }

  function fallbackCopy(text, onSuccess) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      onSuccess();
    } catch (_) {
      showToast(text);
    }
    document.body.removeChild(ta);
  }

  function updateEstimator() {
    var turnsEl = document.getElementById("turns-slider");
    if (!turnsEl) {
      return;
    }

    var preset = PRESETS[state.preset] || PRESETS.balanced;
    var monthlyBaseline = state.turns * state.contextK * 1000 * 30;
    var monthlySaved = monthlyBaseline * (preset.reduction / 100);
    var monthlyCostSaved = (monthlySaved / 1e6) * state.price;
    var retainedPct = Math.max(0, 100 - preset.reduction);

    var turnsVal = document.getElementById("turns-value");
    var contextVal = document.getElementById("context-value");
    var priceVal = document.getElementById("price-value");
    var outTokens = document.getElementById("out-tokens");
    var outTokensSub = document.getElementById("out-tokens-sub");
    var outCost = document.getElementById("out-cost");
    var outCostSub = document.getElementById("out-cost-sub");
    var outSpeed = document.getElementById("out-speed");
    var barBaseline = document.getElementById("bar-baseline-val");
    var barSaved = document.getElementById("bar-saved-val");
    var barRetainedEl = document.getElementById("bar-retained");
    var barSavedEl = document.getElementById("bar-saved");
    var formulaEl = document.getElementById("formula-readout");

    if (turnsVal) turnsVal.textContent = state.turns + (state.lang === "zh" ? " 轮/天" : " turns/day");
    if (contextVal) contextVal.textContent = state.contextK + "K tokens";
    if (priceVal) priceVal.textContent = "$" + state.price.toFixed(2) + " / 1M";

    if (outTokens) outTokens.textContent = formatTokens(monthlySaved);
    if (outTokensSub) {
      outTokensSub.textContent =
        "-" + preset.reduction.toFixed(1) + "% (" + (state.lang === "zh" ? preset.zh : preset.en) + ")";
    }
    if (outCost) outCost.textContent = formatUsd(monthlyCostSaved);
    if (outCostSub) {
      var annual = monthlyCostSaved * 12;
      outCostSub.textContent =
        (state.lang === "zh" ? "约 " : "~") +
        formatUsd(annual) +
        (state.lang === "zh" ? " / 年" : " / yr");
    }
    if (outSpeed) {
      outSpeed.textContent = "1.52x–2.36x";
    }
    var outSpeedEst = document.getElementById("out-speed-est");
    if (outSpeedEst) {
      outSpeedEst.textContent =
        (state.lang === "zh" ? "当前档位参考 ~" : "Selected profile ~") +
        preset.speedup.toFixed(2) +
        "x";
    }

    if (barBaseline) barBaseline.textContent = formatTokens(monthlyBaseline);
    if (barSaved) barSaved.textContent = preset.reduction.toFixed(1) + "%";
    if (barRetainedEl) barRetainedEl.style.width = retainedPct.toFixed(1) + "%";
    if (barSavedEl) barSavedEl.style.width = preset.reduction.toFixed(1) + "%";

    if (formulaEl) {
      formulaEl.textContent =
        state.turns +
        " x " +
        state.contextK +
        "K x 30d = " +
        formatTokens(monthlyBaseline) +
        " baseline -> " +
        preset.reduction.toFixed(1) +
        "% = " +
        formatTokens(monthlySaved) +
        " saved @ $" +
        state.price.toFixed(2) +
        "/1M";
    }
  }

  function applyLang(lang) {
    state.lang = lang === "zh" ? "zh" : "en";
    saveLang(state.lang);
    document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";

    var dict = I18N[state.lang] || I18N.en;
    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute("data-i18n");
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        nodes[i].textContent = dict[key];
      }
    }

    var langBtns = document.querySelectorAll(".lang-btn");
    for (var j = 0; j < langBtns.length; j++) {
      var bLang = langBtns[j].getAttribute("data-lang");
      langBtns[j].setAttribute("aria-pressed", bLang === state.lang ? "true" : "false");
    }

    updateEstimator();
  }

  function bindControls() {
    var langBtns = document.querySelectorAll(".lang-btn");
    for (var i = 0; i < langBtns.length; i++) {
      langBtns[i].addEventListener("click", function () {
        applyLang(this.getAttribute("data-lang"));
      });
    }

    var presetBtns = document.querySelectorAll(".preset-btn");
    for (var j = 0; j < presetBtns.length; j++) {
      presetBtns[j].addEventListener("click", function () {
        var key = this.getAttribute("data-preset");
        if (!PRESETS[key]) return;
        state.preset = key;
        for (var k = 0; k < presetBtns.length; k++) {
          presetBtns[k].setAttribute("aria-pressed", presetBtns[k] === this ? "true" : "false");
        }
        updateEstimator();
      });
    }

    var turnsEl = document.getElementById("turns-slider");
    var contextEl = document.getElementById("context-slider");
    var priceEl = document.getElementById("price-slider");

    if (turnsEl) {
      turnsEl.addEventListener("input", function () {
        state.turns = Number(this.value);
        updateEstimator();
      });
    }
    if (contextEl) {
      contextEl.addEventListener("input", function () {
        state.contextK = Number(this.value);
        updateEstimator();
      });
    }
    if (priceEl) {
      priceEl.addEventListener("input", function () {
        state.price = Number(this.value);
        updateEstimator();
      });
    }

    var copyBtns = document.querySelectorAll("[data-copy-target], [data-copy-text]");
    for (var c = 0; c < copyBtns.length; c++) {
      copyBtns[c].addEventListener("click", function () {
        var direct = this.getAttribute("data-copy-text");
        if (direct) {
          copyText(direct, this);
          return;
        }
        var targetId = this.getAttribute("data-copy-target");
        var target = targetId ? document.getElementById(targetId) : null;
        if (target) {
          copyText(target.textContent.trim(), this);
        }
      });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    bindControls();
    applyLang(loadSavedLang());
  });
})();
