type ConverterFunction = (text: string) => string;

export type ConversionDirection = "toTraditional" | "toSimplified";
export type ChineseVariant = "standard" | "taiwan" | "hongkong";

// opencc-js 的地区变体 locale 码；"p" 后缀代表附带词汇层转换（如 软件→軟體），
// 标准繁体（standard）用 "t"（OpenCC 中间形式），不带地区词汇倾向。
const TRADITIONAL_LOCALE: Record<ChineseVariant, string> = {
  hongkong: "hkp",
  standard: "t",
  taiwan: "twp",
};

// 词典分包压缩后的近似体积，仅用于 UI 提示首次加载的代价；opencc-js 升级后如有明显变化再调。
export const DICTIONARY_SIZE_HINT: Record<ConversionDirection, string> = {
  toSimplified: "50 KB",
  toTraditional: "0.5 MB",
};

function resolveLocalePair(
  direction: ConversionDirection,
  variant: ChineseVariant,
): { from: string; to: string } {
  const traditional = TRADITIONAL_LOCALE[variant];
  return direction === "toTraditional"
    ? { from: "cn", to: traditional }
    : { from: traditional, to: "cn" };
}

type OpenccModule = typeof import("opencc-js/cn2t");

// 按方向引用 opencc-js 的子路径包，让 bundler 分成两个独立分包：
// cn→t 以 49K 条词组的 STPhrases 为主体（约 0.45MB gzip），t→cn 只有反向词典（约 50KB gzip）。
// 直接 import("opencc-js") 会把两个方向打进同一分包，繁→简要多下约 9 倍体积。
// 子路径包同样导出顶层 Converter()，地区变体依赖的 configs（分词 + 转换链）都在包内。
function loadOpenccModule(
  direction: ConversionDirection,
): Promise<OpenccModule> {
  return direction === "toTraditional"
    ? import("opencc-js/cn2t")
    : import("opencc-js/t2cn");
}

// 按 from:to 缓存 converter 的构建 Promise，避免重复下载词典/构建 Trie；
// 同时把并发调用合并成一次构建。失败时移除缓存，允许下次重试。
const converterPromiseCache = new Map<string, Promise<ConverterFunction>>();

function getConverter(
  direction: ConversionDirection,
  from: string,
  to: string,
): Promise<ConverterFunction> {
  const cacheKey = `${from}:${to}`;
  const cached = converterPromiseCache.get(cacheKey);
  if (cached) {
    return cached;
  }
  const converterPromise = loadOpenccModule(direction)
    .then(({ Converter }) => Converter({ from, to }))
    .catch((error: unknown) => {
      converterPromiseCache.delete(cacheKey);
      throw error;
    });
  converterPromiseCache.set(cacheKey, converterPromise);
  return converterPromise;
}

// 提前加载词典并构建 converter，把首次转换的网络/构建等待挪到用户输入之前。
export async function preloadChineseConverter(
  direction: ConversionDirection,
  variant: ChineseVariant,
): Promise<void> {
  const { from, to } = resolveLocalePair(direction, variant);
  await getConverter(direction, from, to);
}

export async function convertChineseText(
  text: string,
  direction: ConversionDirection,
  variant: ChineseVariant,
): Promise<string> {
  if (text === "") {
    return "";
  }
  const { from, to } = resolveLocalePair(direction, variant);
  const converter = await getConverter(direction, from, to);
  return converter(text);
}
