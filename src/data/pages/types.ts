import type { Locale } from '../../lib/i18n';

export interface ToolPageBullet {
  lead: string;
  text: string;
}

export interface ToolPageSection {
  title: string;
  paragraphs: string[];
  bullets?: ToolPageBullet[];
}

export interface ToolPageLink {
  lead: string;
  label: string;
  href: string;
  lang?: Locale;
}

export interface ToolPageFaqItem {
  question: string;
  answer: string;
}

export interface ToolPageFaq {
  title: string;
  items: ToolPageFaqItem[];
}

export interface ToolPageLinkItem {
  label: string;
  href: string;
  lang?: Locale;
}

export interface ToolPageChips {
  title: string;
  intro?: string;
  items: ToolPageLinkItem[];
}

export interface ToolPageTable {
  title?: string;
  headers: string[];
  rows: string[][];
}

export interface ToolPageCopy {
  metaTitle: string;
  metaDescription: string;
  crumb: string;
  heading: string;
  intro: string;
  notice?: string;
  sections: ToolPageSection[];
  tables?: ToolPageTable[];
  chips?: ToolPageChips;
  moreLinks?: ToolPageLinkItem[];
  link?: ToolPageLink;
  faq?: ToolPageFaq;
}

export type LocalizedToolPageCopy = Record<Locale, ToolPageCopy>;
