// @vitest-environment jsdom
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import React from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ChineseConverterClient } from "@/components/tools/chinese-converter-client";
import { getLocaleContent } from "@/messages";

const preloadMock = vi.hoisted(() => vi.fn());

vi.mock("@/lib/chinese-converter", async (importOriginal) => {
  const actual =
    await importOriginal<typeof import("@/lib/chinese-converter")>();
  return { ...actual, preloadChineseConverter: preloadMock };
});

const content = getLocaleContent("zh").chineseConverter;
const preparingText = content.client.status.preparing;

function renderClient() {
  return render(React.createElement(ChineseConverterClient, { content }));
}

function makePendingPreload() {
  let resolvePreload: () => void = () => {};
  preloadMock.mockReturnValue(
    new Promise<void>((resolve) => {
      resolvePreload = resolve;
    }),
  );
  return () => resolvePreload();
}

describe("ChineseConverterClient 词典加载状态", () => {
  beforeEach(() => {
    preloadMock.mockReset();
  });

  afterEach(() => {
    cleanup();
  });

  it("预取期间显示准备中状态，就绪后消失", async () => {
    const resolvePreload = makePendingPreload();
    renderClient();

    expect(screen.getByText(preparingText)).toBeTruthy();

    await act(async () => {
      resolvePreload();
    });

    await waitFor(() => {
      expect(screen.queryByText(preparingText)).toBeNull();
    });
  });

  it("词典已缓存时不显示准备中状态", async () => {
    preloadMock.mockResolvedValue(undefined);
    renderClient();

    await waitFor(() => {
      expect(screen.queryByText(preparingText)).toBeNull();
    });
  });

  it("预取未完成时输入，转换区显示一次性下载提示", async () => {
    const resolvePreload = makePendingPreload();
    renderClient();

    const textarea = screen.getByPlaceholderText(
      content.client.input.placeholder,
    );
    fireEvent.change(textarea, { target: { value: "汉字" } });

    const hint = await screen.findByText(/正在下载词典（约 0\.5 MB）/);
    expect(hint).toBeTruthy();

    await act(async () => {
      resolvePreload();
    });
  });

  it("切换方向后重新显示准备中状态", async () => {
    preloadMock.mockResolvedValue(undefined);
    renderClient();
    await waitFor(() => {
      expect(screen.queryByText(preparingText)).toBeNull();
    });

    makePendingPreload();
    fireEvent.click(
      screen.getByRole("button", {
        name: content.client.direction.toSimplified,
      }),
    );

    expect(screen.getByText(preparingText)).toBeTruthy();
  });
});
