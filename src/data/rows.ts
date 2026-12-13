// The shape of one row in the site's lists (see .rows in global.css and
// components/Rows.astro). Write links inside `text` as [text](url).
import type { ImageMetadata } from 'astro';

export type Pic = {
  src: ImageMetadata;
  dark?: ImageMetadata;      // shown instead of src in the dark theme
  alt: string;
  fit?: 'contain';           // badges and logos sit whole; photos and screenshots fill
};

export type Row = {
  when: string;              // the short line above the title, e.g. "2025" or "January 2026, Accra"
  title: string;
  href?: string;             // where the title links
  text?: string;
  pic?: Pic;
};
