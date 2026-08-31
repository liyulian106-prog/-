"use client";

import { useState } from "react";
import { PROMPT_EXAMPLES, type PromptKey } from "@/lib/prompt-examples";

const TABS: ReadonlyArray<{ key: PromptKey; label: string; index: string }> = [
  { key: "build", label: "构建页面", index: "01" },
  { key: "debug", label: "修复问题", index: "02" },
  { key: "learn", label: "理解项目", index: "03" },
  { key: "review", label: "代码审查", index: "04" },
];

type CopyStatus = "复制模板" | "已复制 ✓" | "请手动复制";

export function PromptLab() {
  const [activeKey, setActiveKey] = useState<PromptKey>("build");
  const [copyStatus, setCopyStatus] = useState<CopyStatus>("复制模板");

  function selectPrompt(key: PromptKey) {
    setActiveKey(key);
    setCopyStatus("复制模板");
  }

  async function copyPrompt() {
    try {
      await navigator.clipboard.writeText(PROMPT_EXAMPLES[activeKey]);
      setCopyStatus("已复制 ✓");
    } catch {
      setCopyStatus("请手动复制");
    }
  }

  return (
    <div className="prompt-lab reveal" aria-label="交互式提示词示例">
      <div className="lab-menu">
        <h3>选择一个任务场景</h3>
        {TABS.map((tab) => (
          <button
            className={`tab${activeKey === tab.key ? " active" : ""}`}
            data-key={tab.key}
            key={tab.key}
            type="button"
            onClick={() => selectPrompt(tab.key)}
          >
            {tab.label} <span>{tab.index}</span>
          </button>
        ))}
      </div>
      <div className="lab-content">
        <div className="lab-title">
          <h3>可直接借鉴的任务描述</h3>
          <button className="copy-btn" type="button" onClick={copyPrompt} aria-live="polite">
            {copyStatus}
          </button>
        </div>
        <pre>{PROMPT_EXAMPLES[activeKey]}</pre>
        <div className="formula"><span>目标 Goal</span><span>背景 Context</span><span>约束 Constraints</span><span>验收 Evidence</span></div>
      </div>
    </div>
  );
}
