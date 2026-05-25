import type { IconName, Locale } from "./types";

export type StatItem = { value: string; label: Record<Locale, string> };
export type ValueItem = { id: string; icon: IconName; label: Record<Locale, string> };
export type WhyItem = {
  id: string;
  title: Record<Locale, string>;
  description: Record<Locale, string>;
};
export type AmenityItem = { id: string; icon: IconName; label: Record<Locale, string> };
export type CommuteItem = {
  id: string;
  destination: Record<Locale, string>;
  duration: Record<Locale, string>;
};

export const siteCopy = {
  meta: {
    title: {
      en: "R&F Princess Cove | Johor Bahru Waterfront Residences",
      zh: "R&F Princess Cove | 新山滨海住宅",
    },
    description: {
      en: "Waterfront living 1,056m from Singapore. Enquire on available units via WhatsApp.",
      zh: "距新加坡 1,056 米滨海生活。WhatsApp 查询可售单位。",
    },
  },
  nav: {
    units: { en: "Layouts", zh: "户型" },
    location: { en: "Location", zh: "位置" },
    contact: { en: "Contact", zh: "联系" },
  },
  hero: {
    eyebrow: { en: "Johor Bahru · Freehold Waterfront", zh: "新山 · 永久产权滨海" },
    title: { en: "R&F Princess Cove", zh: "R&F Princess Cove" },
    subtitle: {
      en: "Live between two cities — waterfront elegance minutes from Singapore.",
      zh: "双城生活 · 滨海品质 · 咫尺新加坡",
    },
    ctaPrimary: { en: "WhatsApp — Check Availability", zh: "WhatsApp 查询可售单位" },
    ctaSecondary: { en: "View Layouts", zh: "查看户型" },
    trust: {
      en: "Developer: R&F Group · Complimentary consultation",
      zh: "开发商：R&F Group · 免费咨询服务",
    },
    phase: { en: "Phase 3 — Now Open", zh: "第三期 · 现正发售" },
  },
  stats: [
    { value: "1,056m", label: { en: "to Singapore", zh: "距新加坡" } },
    { value: "650m", label: { en: "link bridge to CIQ", zh: "步行桥至 CIQ" } },
    { value: "1", label: { en: "RTS to Singapore", zh: "RTS 衔接新加坡" } },
    { value: "Freehold", label: { en: "tenure", zh: "永久产权" } },
  ] satisfies StatItem[],
  values: [
    {
      id: "waterfront",
      icon: "water" as IconName,
      label: { en: "Waterfront residences", zh: "滨海住宅生活" },
    },
    {
      id: "singapore",
      icon: "map" as IconName,
      label: { en: "Minutes to Singapore CIQ", zh: "靠近新加坡关卡" },
    },
    {
      id: "rental",
      icon: "chart" as IconName,
      label: { en: "Strong rental demand", zh: "高租赁需求区域" },
    },
    {
      id: "hopsca",
      icon: "building" as IconName,
      label: { en: "HOPSCA mixed-use township", zh: "综合城镇配套" },
    },
  ] satisfies ValueItem[],
  why: {
    heading: { en: "Why Princess Cove", zh: "为什么选择本项目" },
    items: [
      {
        id: "location",
        title: {
          en: "A mile from Singapore",
          zh: "毗邻新加坡，跨境生活更便捷",
        },
        description: {
          en: "Prime Iskandar waterfront address with a 650m covered link to JB CIQ and future RTS connectivity.",
          zh: "位于依斯干达滨海核心，650 米有盖步行桥连接新山 CIQ，未来 RTS 便捷通关。",
        },
      },
      {
        id: "investment",
        title: {
          en: "Investment with clear demand",
          zh: "强劲租赁需求，投资潜力明确",
        },
        description: {
          en: "Cross-border renters and professionals drive consistent demand near CIQ and the CBD.",
          zh: "靠近关卡与商业中心，跨境租客与专业人士需求稳定，适合长期持有。",
        },
      },
      {
        id: "lifestyle",
        title: {
          en: "Resort-style integrated living",
          zh: "滨海综合城镇，品质生活方式",
        },
        description: {
          en: "Skypark clubhouse, marina district, R&F Mall, and Hyatt hotel — live, work, and unwind in one address.",
          zh: "空中花园会所、滨海商业、R&F 商场与五星级酒店，一站享受宜居生活。",
        },
      },
    ] satisfies WhyItem[],
  },
  gallery: {
    eyebrow: { en: "Gallery", zh: "画廊" },
    heading: { en: "The Development", zh: "项目实景" },
    sub: {
      en: "Waterfront skyline · Completed phases · Sales gallery visuals",
      zh: "滨海天际线 · 实景参考 · 官方销售画廊",
    },
  },
  units: {
    heading: { en: "Choose Your Layout", zh: "选择户型" },
    sub: {
      en: "One layout at a time — tap to explore, then enquire on WhatsApp.",
      zh: "一次只展示一种户型，点击标签查看详情。",
    },
    sqft: { en: "Built-up", zh: "建筑面积" },
    price: { en: "From", zh: "价格起" },
    cta: { en: "WhatsApp — Enquire This Layout", zh: "WhatsApp 查询该户型可售单位" },
  },
  amenities: {
    heading: { en: "Facilities", zh: "配套设施" },
    items: [
      { id: "pool", icon: "pool" as IconName, label: { en: "Swimming pool", zh: "游泳池" } },
      { id: "gym", icon: "gym" as IconName, label: { en: "Gym", zh: "健身房" } },
      { id: "walk", icon: "walk" as IconName, label: { en: "Jogging track", zh: "慢跑径" } },
      { id: "shield", icon: "shield" as IconName, label: { en: "24-hour security", zh: "24 小时安保" } },
      { id: "shop", icon: "shop" as IconName, label: { en: "R&F Mall & retail", zh: "商场与零售" } },
      { id: "parking", icon: "parking" as IconName, label: { en: "Parking", zh: "停车场" } },
      { id: "tennis", icon: "tennis" as IconName, label: { en: "Clubhouse", zh: "会所" } },
      { id: "tree", icon: "tree" as IconName, label: { en: "Landscaped gardens", zh: "园林景观" } },
    ] satisfies AmenityItem[],
  },
  location: {
    heading: { en: "Location", zh: "地理位置" },
    mapCaption: {
      en: "Tanjung Puteri · Opposite Singapore",
      zh: "丹戎布蒂里 · 与新加坡隔海相望",
    },
    commute: [
      {
        id: "ciq",
        destination: { en: "JB CIQ / Singapore", zh: "新山 CIQ / 新加坡" },
        duration: { en: "~5 min drive", zh: "约 5 分钟车程" },
      },
      {
        id: "rts",
        destination: { en: "Bukit Chagar RTS", zh: "Bukit Chagar RTS" },
        duration: { en: "~10 min walk", zh: "约 10 分钟步行" },
      },
      {
        id: "jb",
        destination: { en: "JB city centre", zh: "新山市中心" },
        duration: { en: "~10 min drive", zh: "约 10 分钟车程" },
      },
    ] satisfies CommuteItem[],
  },
  trust: {
    developerLabel: { en: "Developer", zh: "开发商" },
    soldLabel: { en: "Units sold (reference)", zh: "已售单位（参考）" },
    soldValue: "8,000+",
    quote: {
      en: "“Clear enquiry process and fast replies — helped me understand available layouts quickly.” — Prospective buyer (illustrative)",
      zh: "「咨询流程清晰，回复迅速，帮助我快速了解可售户型。」— 准买家反馈（示意）",
    },
  },
  finalCta: {
    heading: { en: "View Available Units Today", zh: "立即查看可售单位" },
    sub: { en: "Reply within 15 minutes during business hours", zh: "工作时间内 15 分钟内回复" },
    primary: { en: "WhatsApp an Agent", zh: "WhatsApp 联系经纪" },
    secondary: { en: "Request Price List", zh: "获取价格表" },
  },
  sticky: { en: "WhatsApp", zh: "WhatsApp" },
};

export function t<T extends Record<Locale, string>>(
  record: T,
  locale: Locale
): string {
  return record[locale];
}
