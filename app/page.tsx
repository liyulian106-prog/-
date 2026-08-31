import Image from "next/image";
import { Header } from "@/components/Header";
import { PromptLab } from "@/components/PromptLab";
import { RevealEffects } from "@/components/RevealEffects";

const capabilities = [
  { number: "01", icon: "⌕", title: "探索与理解", text: "追踪代码调用链、解释模块关系、寻找关键文件，让你更快进入一个陌生代码库。" },
  { number: "02", icon: "＋", title: "构建与修改", text: "创建网页、补充功能、重构旧代码。它不只给片段，还能把改动落实到项目文件。" },
  { number: "03", icon: "↻", title: "调试与验证", text: "复现错误、分析日志、运行测试与构建，把“应该可以”变成有证据的“确实可用”。" },
  { number: "04", icon: "✓", title: "审查与改进", text: "检查潜在缺陷、可维护性和风险，说明问题所在，并提出清晰、可执行的改进建议。" },
] as const;

const steps = [
  { number: "1", title: "目标", text: "最终想得到什么？先讲结果，不必先规定每一步。" },
  { number: "2", title: "背景", text: "相关文件、技术栈、现象、用户是谁，以及已知信息。" },
  { number: "3", title: "约束", text: "哪些不能改、风格要求、兼容范围与允许的副作用。" },
  { number: "4", title: "验收", text: "要求测试、截图、构建结果，或具体可检查的成功标准。" },
] as const;

const tickerItems = ["理解代码库", "构建新功能", "定位并修复问题", "审查代码", "运行测试", "整理数据与文档"] as const;

export default function Home() {
  return (
    <>
      <div className="noise" />
      <Header />
      <main id="top">
        <section className="hero">
          <div className="container hero-grid">
            <div>
              <p className="eyebrow">A field guide to Codex · 2026</p>
              <h1>不止写代码，<span>而是完成任务。</span></h1>
              <p className="hero-copy">Codex 是你的智能编程协作者：它能读懂项目、修改文件、运行命令、检查结果，并和你一起把一个模糊想法变成可验证的成果。</p>
              <div className="hero-actions">
                <a className="btn btn-primary" href="#what">用 5 分钟认识 Codex <span>↓</span></a>
                <a className="btn btn-secondary" href="#prompt">直接看提问模板</a>
              </div>
            </div>
            <div className="hero-art-wrap" aria-label="AI 生成的 Codex 工作流程插画">
              <span className="floating-tag">AI GENERATED</span>
              <Image className="hero-art" src="/assets/codex-hero-light.png" alt="浅色三维 Codex 工作流程插画，绿色面板上使用英文白色字体" width={1448} height={1086} priority />
            </div>
          </div>
        </section>

        <div className="ticker" aria-hidden="true">
          <div className="ticker-track">
            {[...tickerItems, ...tickerItems].map((item, index) => <span key={`${item}-${index}`}>{item}</span>)}
          </div>
        </div>

        <section id="what">
          <div className="container intro-grid reveal">
            <div><p className="eyebrow">01 / 先弄清概念</p><h2 className="section-title">Codex 到底是什么？</h2></div>
            <div>
              <p className="definition">把它理解成一位能进入你的工作环境、<em>动手执行</em>并汇报结果的 AI 协作者。</p>
              <div className="plain-note">普通聊天助手往往告诉你“怎么做”；Codex 的核心价值是，在获得授权后读取上下文、修改内容、调用工具并验证成果。你始终负责给目标、定边界和做最终判断。</div>
            </div>
          </div>
        </section>

        <section className="dark-section" id="can">
          <div className="container">
            <div className="reveal"><p className="eyebrow">02 / 能力地图</p><h2 className="section-title">从看懂，到做完。</h2><p className="section-lead">无论是接手陌生项目，还是把一个新点子快速做成原型，都可以从自然语言描述开始。</p></div>
            <div className="cap-grid">
              {capabilities.map((item) => (
                <article className="cap-card reveal" key={item.number}>
                  <div className="cap-top"><span className="cap-num">{item.number}</span><span className="cap-icon">{item.icon}</span></div>
                  <h3>{item.title}</h3><p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="prompt">
          <div className="container">
            <div className="reveal"><p className="eyebrow">03 / 高质量协作</p><h2 className="section-title">好的任务，不必写得像咒语。</h2><p className="section-lead">交代清楚你要的结果、已有背景、不能碰的边界，以及怎样算完成。Codex 会自己选择合适的执行路径。</p></div>
            <div className="steps reveal">
              {steps.map((step) => <div className="step" key={step.number}><b>{step.number}</b><h3>{step.title}</h3><p>{step.text}</p></div>)}
            </div>
            <PromptLab />
          </div>
        </section>

        <section id="boundary" style={{ background: "var(--paper-2)" }}>
          <div className="container">
            <div className="reveal"><p className="eyebrow">04 / 边界与责任</p><h2 className="section-title">会做事，不等于不会犯错。</h2><p className="section-lead">把 Codex 当作能力很强、但仍需监督的协作者。风险越高，越需要明确授权与人工复核。</p></div>
            <div className="boundary-grid">
              <article className="boundary-card reveal"><h3>适合放心交给它</h3><ul><li>在版本控制下做可回退的代码修改</li><li>运行测试、构建与静态检查</li><li>整理资料、生成草稿、解释复杂逻辑</li><li>提出方案并列出取舍与证据</li></ul></article>
              <article className="boundary-card caution reveal"><h3>需要你确认把关</h3><ul><li>删除数据、覆盖文件等不可逆操作</li><li>部署生产环境或对外发送信息</li><li>涉及账号、密钥与敏感隐私的数据</li><li>医疗、法律、财务等高风险判断</li></ul></article>
            </div>
          </div>
        </section>

        <section id="faq">
          <div className="container">
            <div className="reveal center-heading"><p className="eyebrow">05 / 新手问答</p><h2 className="section-title">开始前，常见的几个问题。</h2></div>
            <div className="faq reveal">
              <details><summary>不会编程，也能使用 Codex 吗？</summary><p>可以。你可以用日常语言描述目标，尤其适合做原型、改网页和理解代码。但涉及上线、安全或长期维护时，仍建议让有经验的人复核。</p></details>
              <details><summary>任务描述是不是越长越好？</summary><p>不是。信息要“足够且相关”。重复规则和无关背景会增加噪音；更有效的是讲清结果、关键上下文、真正的限制和验收方式。</p></details>
              <details><summary>一次完成，还是分步骤更好？</summary><p>小任务可以一次交付。复杂或高风险任务可以先让 Codex 分析与制定方案，确认方向后再实施；也可以要求它在每个关键节点提供证据。</p></details>
              <details><summary>怎样判断结果是否可靠？</summary><p>要求它运行测试、构建、类型检查或展示可复现步骤。阅读变更摘要和关键差异；重要任务不要只看“已完成”这句话。</p></details>
            </div>
          </div>
        </section>

        <section className="final-cta" id="start">
          <div className="container"><div className="cta-panel reveal"><h2>从一句清楚的目标开始。</h2><a className="btn" href="#prompt">套用任务模板 <span>↗</span></a></div></div>
        </section>
      </main>

      <footer>
        <div className="container footer-inner"><span>CODEX 101 · 一份面向初学者的独立科普页面</span><span>内容参考 <a href="https://learn.chatgpt.com/docs" target="_blank" rel="noreferrer">OpenAI 官方文档 ↗</a></span></div>
      </footer>
      <RevealEffects />
    </>
  );
}
