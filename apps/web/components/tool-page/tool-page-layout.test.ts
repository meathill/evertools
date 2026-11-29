// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { BookOpenIcon, GlobeIcon, MapPinIcon } from "lucide-react";
import React from "react";
import { afterEach, describe, expect, it } from "vitest";
import { ToolPageLayout } from "@/components/tool-page/tool-page-layout";

afterEach(() => {
  cleanup();
});

const SCENARIOS_TITLE = "适合这些情况";
const SCENARIO_TEXTS = [
  "写好的简体内容需要发布繁体版本，给港澳台读者阅读。",
  "看到一篇繁体资料，想快速转换成简体方便阅读理解。",
  "把文案本地化给台湾或香港用户。",
];

const baseProps = {
  badges: ["文本工具", "浏览器本地处理", "支持台湾/港澳用词"] as const,
  contentSection: {
    faqDescription: "faq",
    faqTitle: "常见问题",
    stepsDescription: "steps",
    stepsTitle: "使用步骤",
    supportDescription: "support",
    supportTitle: "支持能力",
  },
  description: "简体中文与繁体中文互转。",
  faq: [{ answer: "不会。", question: "会上传吗？" }],
  features: ["双向转换"],
  infoCard: { description: "隐私", items: ["本地处理"], title: "数据隐私" },
  scenarios: {
    description: "适合日常文本的简繁互转。",
    rows: [
      { icon: GlobeIcon, text: SCENARIO_TEXTS[0] },
      { icon: BookOpenIcon, text: SCENARIO_TEXTS[1] },
      { icon: MapPinIcon, text: SCENARIO_TEXTS[2] },
    ],
    title: SCENARIOS_TITLE,
  },
  steps: ["粘贴文本", "选择方向"],
  structuredData: [{ "@type": "WebApplication" }],
  title: "在线简繁体转换",
};

function renderLayout() {
  return render(
    React.createElement(ToolPageLayout, {
      ...baseProps,
      // biome-ignore lint/correctness/noChildrenProp: .test.ts 里不能写 JSX，children 放 props 才能过类型检查
      children: React.createElement("textarea", {
        "data-testid": "tool-body",
      }),
    }),
  );
}

function getScenarioCards(): HTMLElement[] {
  return screen.getAllByText(SCENARIOS_TITLE).map((element) => {
    const card = element.closest('[data-slot="card"]');

    if (!(card instanceof HTMLElement)) {
      throw new Error("场景卡没有渲染成 Card");
    }

    return card;
  });
}

function precedes(first: Node, second: Node): boolean {
  return Boolean(
    first.compareDocumentPosition(second) & Node.DOCUMENT_POSITION_FOLLOWING,
  );
}

// issue #9：移动端首屏必须能看到工具主体。
// hero 与工具是两个 section，DOM 顺序没法用 CSS order 跨 section 调整，
// 所以场景卡渲染两份：桌面在 hero 右列，移动端沉到工具之后。
describe("ToolPageLayout 场景卡位置", () => {
  it("为桌面和移动端各渲染一份场景卡，内容一致", () => {
    renderLayout();

    const cards = getScenarioCards();
    expect(cards).toHaveLength(2);

    for (const card of cards) {
      expect(card.textContent).toContain(baseProps.scenarios.description);
      for (const text of SCENARIO_TEXTS) {
        expect(card.textContent).toContain(text);
      }
    }
  });

  it("桌面副本在 hero 内、工具之前，且仅桌面可见", () => {
    renderLayout();

    const [desktopCard] = getScenarioCards();
    const tool = screen.getByTestId("tool-body");

    expect(desktopCard.className).toContain("hidden");
    expect(desktopCard.className).toContain("lg:flex");
    expect(precedes(desktopCard, tool)).toBe(true);
  });

  it("移动副本在工具之后，且仅移动端可见", () => {
    renderLayout();

    const [, mobileCard] = getScenarioCards();
    const tool = screen.getByTestId("tool-body");

    expect(mobileCard.className).toContain("lg:hidden");
    expect(precedes(tool, mobileCard)).toBe(true);
  });
});
