"use client";

import {
  GlobeIcon,
  MenuIcon,
  MonitorIcon,
  MoonIcon,
  SunIcon,
} from "lucide-react";
import { BrandSiteSwitcher } from "meathill-brand-react";
import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverPopup, PopoverTrigger } from "@/components/ui/popover";
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { AppLocale } from "@/i18n/routing";
import { getLocalizedPathname, localeMetadata } from "@/lib/site";
import { cn } from "@/lib/utils";
import type { LocaleContent } from "@/messages/types";

type ThemeMode = "light" | "dark" | "system";

type SiteHeaderProps = {
  content: LocaleContent["header"];
  locale: AppLocale;
};

type ThemeLabels = LocaleContent["header"]["theme"];

export function SiteHeader({ content, locale }: SiteHeaderProps) {
  const [theme, setTheme] = useState<ThemeMode>("system");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  // base-ui 受控模式下要把 trigger 和 root 显式绑在一起，否则点击打不开
  const menuTriggerId = useId();

  // 只在挂载后读取 localStorage：SSR 与首次客户端渲染都用稳定的 "system"，
  // 避免主题值在服务端/客户端不一致导致的水合文本不匹配。
  useEffect(() => {
    const stored = localStorage.getItem("theme");
    setTheme(stored === "dark" || stored === "light" ? stored : "system");
  }, []);

  function handleLocaleChange(value: string | null) {
    if (!value) return;
    setIsMenuOpen(false);
    window.location.href = getLocalizedPathname(value as AppLocale, "/");
  }

  function handleThemeChange(value: string | null) {
    if (!value) return;
    const mode = value as ThemeMode;
    const root = document.documentElement;

    setIsMenuOpen(false);
    setTheme(mode);

    if (mode === "system") {
      localStorage.removeItem("theme");
      root.classList.toggle(
        "dark",
        window.matchMedia("(prefers-color-scheme: dark)").matches,
      );
    } else if (mode === "dark") {
      localStorage.setItem("theme", "dark");
      root.classList.add("dark");
    } else {
      localStorage.setItem("theme", "light");
      root.classList.remove("dark");
    }
  }

  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-cream/88 backdrop-blur">
      <div className="mx-auto flex min-h-14 max-w-6xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6 sm:py-3">
        <Link
          className="flex min-w-0 items-center gap-2.5"
          href={getLocalizedPathname(locale, "/")}
          prefetch={false}
        >
          <img
            alt="Meathill Studio Tools"
            className="size-9 shrink-0 rounded-lg object-contain sm:size-10"
            height={36}
            src="/mui-mark.png"
            width={36}
          />
          <span className="truncate font-display font-bold text-base text-ink">
            Meathill Studio Tools
          </span>
        </Link>

        {/* md 以上三个控件平铺；更窄收进汉堡菜单。
          移动端 header 一旦换行就是 125px，直接吃掉工具的首屏位置（issue #9）。 */}
        <div className="hidden items-center gap-3 md:flex">
          <BrandSiteSwitcher currentSiteId="evertools" locale={locale} />
          <div className="flex items-center gap-2">
            <LocaleSelect
              label={content.languageSwitcherLabel}
              locale={locale}
              onChange={handleLocaleChange}
            />
            <ThemeSelect
              labels={content.theme}
              onChange={handleThemeChange}
              theme={theme}
            />
          </div>
        </div>

        <Popover
          onOpenChange={setIsMenuOpen}
          open={isMenuOpen}
          triggerId={menuTriggerId}
        >
          <PopoverTrigger
            id={menuTriggerId}
            render={
              <Button
                aria-label={content.menuLabel}
                className="md:hidden"
                size="icon"
                variant="outline"
              />
            }
          >
            <MenuIcon />
          </PopoverTrigger>
          <PopoverPopup
            align="end"
            className="w-64 border-2 border-ink bg-paper shadow-press-ink"
            sideOffset={12}
          >
            <div className="flex flex-col gap-3">
              {/* 品牌切换器自带样式且不接受 className；它的 justify-center 在 unlayered CSS 里，
                普通 utility 压不住，必须加 ! 才能和两个 select 一样左文右箭头 */}
              <div className="[&_.meathill-brand-switcher]:w-full [&_.meathill-brand-switcher-trigger]:w-full [&_.meathill-brand-switcher-trigger]:justify-between!">
                <BrandSiteSwitcher currentSiteId="evertools" locale={locale} />
              </div>
              <LocaleSelect
                className="w-full"
                label={content.languageSwitcherLabel}
                locale={locale}
                onChange={handleLocaleChange}
              />
              <ThemeSelect
                className="w-full"
                labels={content.theme}
                onChange={handleThemeChange}
                theme={theme}
              />
            </div>
          </PopoverPopup>
        </Popover>
      </div>
    </header>
  );
}

type LocaleSelectProps = {
  className?: string;
  label: string;
  locale: AppLocale;
  onChange: (value: string | null) => void;
};

function LocaleSelect({
  className,
  label,
  locale,
  onChange,
}: LocaleSelectProps) {
  return (
    <Select onValueChange={onChange} value={locale}>
      <SelectTrigger
        aria-label={label}
        className={cn(
          "h-8 min-w-[120px] gap-1.5 border-rule-strong bg-paper font-mono text-xs text-mute",
          className,
        )}
        size="sm"
      >
        <GlobeIcon className="size-3.5" />
        <SelectValue>
          {(value) =>
            value ? localeMetadata[value as AppLocale].nativeLabel : ""
          }
        </SelectValue>
      </SelectTrigger>
      <SelectPopup>
        {Object.entries(localeMetadata).map(([value, info]) => (
          <SelectItem key={value} value={value}>
            {info.nativeLabel}
          </SelectItem>
        ))}
      </SelectPopup>
    </Select>
  );
}

type ThemeSelectProps = {
  className?: string;
  labels: ThemeLabels;
  onChange: (value: string | null) => void;
  theme: ThemeMode;
};

function ThemeSelect({ className, labels, onChange, theme }: ThemeSelectProps) {
  return (
    <Select onValueChange={onChange} value={theme}>
      <SelectTrigger
        className={cn(
          "h-8 min-w-[100px] gap-1.5 border-rule-strong bg-paper font-mono text-xs text-mute",
          className,
        )}
        size="sm"
      >
        <SunIcon className="size-3.5 dark:hidden" />
        <MoonIcon className="hidden size-3.5 dark:block" />
        <SelectValue>
          {(value) => (value ? labels[value as ThemeMode] : "")}
        </SelectValue>
      </SelectTrigger>
      <SelectPopup>
        <SelectItem value="light">
          <div className="flex items-center gap-2">
            <SunIcon className="size-3.5" />
            <span>{labels.light}</span>
          </div>
        </SelectItem>
        <SelectItem value="dark">
          <div className="flex items-center gap-2">
            <MoonIcon className="size-3.5" />
            <span>{labels.dark}</span>
          </div>
        </SelectItem>
        <SelectItem value="system">
          <div className="flex items-center gap-2">
            <MonitorIcon className="size-3.5" />
            <span>{labels.system}</span>
          </div>
        </SelectItem>
      </SelectPopup>
    </Select>
  );
}
