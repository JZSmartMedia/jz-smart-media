import { readFileSync } from 'node:fs';
import path from 'node:path';
import RevenueOsScript from './RevenueOsScript';

// This page is a self-contained design. Its markup lives in content.html and its
// styles and script in public/revenue-os, all scoped under .jzl, so it does not
// share styling with the rest of the site.
const contentFile = path.join(process.cwd(), 'app/revenue-os/content.html');

const title = 'JZ Leads | AI Lead and Revenue Tracking by JZ Smart Media';
const description =
  'Every call, form and message lands in one app. See what you spent, what came back and which lead source is actually paying off, live on your phone.';
const url = 'https://jzsmartmedia.com/revenue-os';

// Undoes what the root layout and Tailwind's base styles would change in the design.
const pageCss = `
html,body{margin:0;background:#07111F}
html{scroll-behavior:smooth}
#jzl-root{--display:"JZL DM Serif Display",Georgia,serif;--sans:"JZL DM Sans","Helvetica Neue",Arial,system-ui,sans-serif;color-scheme:light}
@layer revenue-os{
.jzl button,.jzl input,.jzl select{font-feature-settings:normal}
.jzl button{padding:1px 6px}
.jzl input{padding:1px 2px}
}`;

export const metadata = {
  title: { absolute: title },
  description,
  keywords: ['lead tracking app', 'revenue tracking', 'JZ Leads', 'JZ Smart Media'],
  alternates: { canonical: url },
  openGraph: { title, description, url, type: 'website', images: ['/og-image.jpg'] },
  twitter: { card: 'summary_large_image', title, description, images: ['/og-image.jpg'] },
};

export default function RevenueOsPage() {
  const html = readFileSync(contentFile, 'utf8');

  return (
    <>
      <link rel="stylesheet" precedence="revenue-os" href="/revenue-os/fonts.css" />
      <link rel="stylesheet" precedence="revenue-os" href="/revenue-os/styles.css" />
      <link rel="stylesheet" precedence="revenue-os" href="/revenue-os/media.css" />
      <style dangerouslySetInnerHTML={{ __html: pageCss }} />
      <div
        className="jzl"
        id="jzl-root"
        data-cursor="on"
        data-cursor-size="22"
        data-magnetic-factor="0.35"
        data-hover-padding="8"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: html }}
      />
      <RevenueOsScript />
    </>
  );
}
