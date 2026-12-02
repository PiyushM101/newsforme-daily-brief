import type { StoryMap } from "./story-map";

/** Dev-preview only sample that follows MAP CONTRACT v1. Not real news. */
export const SAMPLE_STORY_MAP: StoryMap = {
  version: 1,
  map_date: "2026-12-02",
  storylines: [
    { id: "sl1", title: "EU AI rules take shape" },
    { id: "sl2", title: "AI agents start paying" },
    { id: "sl3", title: "Work visa changes" },
  ],
  nodes: [
    { id: "n1", kind: "story", storyline_id: "sl1", date: "2026-12-02", column: "today", title: "EU sets disclosure deadline for large AI models", topic: "Enterprise AI ROI", summary: "Lawmakers agreed that big model makers must publish training summaries by June. Smaller firms get a year longer.", why_it_matters: "Compliance work could land on AI vendor roadmaps, which may raise prices for business buyers.", is_highlight: true, sources: [{ name: "Reuters", title: "EU agrees AI disclosure timeline", url: "https://www.reuters.com/" }, { name: "Politico", title: "AI Act deal reached", url: "https://www.politico.eu/" }] },
    { id: "n2", kind: "story", storyline_id: "sl2", date: "2026-12-02", column: "today", title: "Card networks open AI agent payments to all stores", topic: "Agentic Commerce", summary: "Shoppers can let an assistant buy within set limits. Stripe is the first big processor on board.", why_it_matters: "Checkout may move from websites into chat assistants sooner than expected.", is_highlight: true, sources: [{ name: "Bloomberg", title: "Agent payments go wide", url: "https://www.bloomberg.com/" }] },
    { id: "n3", kind: "story", storyline_id: "sl3", date: "2026-12-02", column: "today", title: "Work visa lottery results move to March", topic: "Visa Immigration Updates", summary: "Officials confirmed a new date and an online status page.", why_it_matters: "Applicants and employers should plan start dates around the new release.", is_highlight: true, sources: [{ name: "AP", title: "Visa lottery date set", url: "https://apnews.com/" }] },
    { id: "n4", kind: "story", storyline_id: "sl1", date: "2026-11-28", column: "this_week", title: "Senate hearing questions AI model costs", topic: "Enterprise AI ROI", summary: "Senators asked AI firms how rules would change their prices.", why_it_matters: "US rules may follow the EU line on disclosure.", is_highlight: false, sources: [{ name: "Politico", title: "AI hearing recap", url: "https://www.politico.com/" }] },
    { id: "n5", kind: "story", storyline_id: "sl2", date: "2026-11-26", column: "this_week", title: "Stripe tests spending limits for AI shoppers", topic: "Agentic Commerce", summary: "A pilot lets stores cap what an assistant can spend per order.", why_it_matters: "Limits were the main thing stopping card networks from saying yes.", is_highlight: false, sources: [{ name: "TechCrunch", title: "Stripe agent limits", url: "https://techcrunch.com/" }] },
    { id: "n6", kind: "story", storyline_id: "sl3", date: "2026-10-14", column: "earlier", title: "Visa office announces new online portal", topic: "Visa Immigration Updates", summary: "The portal replaces paper status letters.", why_it_matters: "The new status page in today's story runs on this portal.", is_highlight: false, sources: [{ name: "AP", title: "Visa portal launch", url: "https://apnews.com/" }] },
    { id: "n7", kind: "turning_point", storyline_id: "sl1", date: "2025-03-13", column: "year_plus", title: "EU AI Act passes", topic: null, summary: "The European Parliament approved the AI Act.", why_it_matters: "Today's deadline is the next step of this law.", is_highlight: false, sources: [{ name: "Reuters", title: "EU lawmakers approve AI Act", url: "https://www.reuters.com/" }] },
    { id: "n8", kind: "turning_point", storyline_id: "sl2", date: "2026-03-04", column: "earlier", title: "First AI agent checkout pilot", topic: null, summary: "A card network ran its first live test of assistant payments.", why_it_matters: "Today's wide launch grew out of this pilot.", is_highlight: false, sources: [{ name: "Bloomberg", title: "Agent checkout pilot", url: "https://www.bloomberg.com/" }] },
  ],
  links: [
    { id: "l1", from: "n7", to: "n1", type: "led_to", label: "led to", reason: "The disclosure deadline is how the AI Act gets put into practice.", evidence: [{ name: "Reuters", url: "https://www.reuters.com/" }] },
    { id: "l2", from: "n4", to: "n1", type: "same_theme", label: "AI policy", reason: "Both are about governments asking AI makers to show their work.", evidence: [] },
    { id: "l3", from: "n5", to: "n2", type: "same_entity", label: "Stripe", reason: "Stripe's spending limits made the network launch possible.", evidence: [{ name: "TechCrunch", url: "https://techcrunch.com/" }] },
    { id: "l4", from: "n8", to: "n5", type: "led_to", label: "led to", reason: "The pilot showed shoppers wanted limits.", evidence: [] },
    { id: "l5", from: "n6", to: "n3", type: "led_to", label: "led to", reason: "The status page is part of the new portal.", evidence: [{ name: "AP", url: "https://apnews.com/" }] },
    { id: "l6", from: "n4", to: "n2", type: "same_event", label: "Senate hearing", reason: "Agent payments came up at the same hearing.", evidence: [] },
  ],
};
