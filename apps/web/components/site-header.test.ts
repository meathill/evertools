// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import React from "react";
import { afterEach, describe, expect, it } from "vitest";
import { SiteHeader } from "@/components/site-header";
import { getLocaleContent } from "@/messages";

const content = getLocaleContent("zh");

afterEach(() => {
  cleanup();
});

function renderHeader() {
  return render(
    React.createElement(SiteHeader, { content: content.header, locale: "zh" }),
  );
}

describe("SiteHeader", () => {
  it("品牌只占一行，不再堆叠 studio 与产品两行", () => {
    const { container } = renderHeader();

    // 站点切换面板的列表里也有同名条目，所以按首页链接精确定位品牌区
    const brandLink = container.querySelector("header a");

    expect(brandLink).not.toBeNull();
    expect(brandLink?.textContent).toBe("Meathill Studio Tools");
  });

  it("移动端 header 不再渲染本地处理徽标", () => {
    const { container } = renderHeader();

    expect(container.textContent).not.toContain("本地处理");
    expect(container.querySelector("[data-slot='badge']")).toBeNull();
  });

  it("窄屏三个控件收进汉堡菜单入口，宽带平铺", () => {
    const { container } = renderHeader();

    const menuButton = screen.getByRole("button", {
      name: content.header.menuLabel,
    });
    // 汉堡只在 <md 可见
    expect(menuButton.className).toContain("md:hidden");

    const desktopCluster = container.querySelector(
      ".hidden.items-center.gap-3",
    );
    expect(desktopCluster).not.toBeNull();
    expect(desktopCluster?.className).toContain("md:flex");
    expect(
      desktopCluster?.querySelector(".meathill-brand-switcher-trigger"),
    ).not.toBeNull();
  });
});
