/*
 * Project data. Each category is an array of project objects.
 * To add a project: append an object to the relevant array below.
 *
 * Shape:
 * {
 *   title: string,
 *   blurb: string,          // optional — 1-2 sentence summary. Omit entirely
 *                           // when the preview (PDF cover) speaks for itself.
 *   tags: string[],         // short labels, shown as a quiet dot-separated kicker
 *                           // line
 *   metric: string,         // optional — headline outcome figure shown in the
 *                           // row's right-hand column, e.g. '€37.5M'. Must
 *                           // already appear in the project's own text.
 *   metricLabel: string,    // optional — caption under the figure, e.g.
 *                           // 'additional revenue by 2030'
 *   detail: {
 *     type: 'text',
 *     content: string       // shown directly on the card
 *   } | {
 *     type: 'pdf',
 *     pdfUrl: string,       // path to a PDF in assets/work/, e.g. 'assets/work/capstone.pdf'
 *     cover: string         // optional — first-page image (JPEG next to the
 *                           // PDF) used as the card thumbnail, so the page
 *                           // never has to load the full PDF just to preview it
 *   } | {
 *     type: 'link',
 *     url: string,          // external destination (e.g. a GitHub repo) —
 *                           // title/tags link here
 *     label: string,        // optional — primary link text. Defaults to
 *                           // 'View on GitHub' for github.com URLs, else
 *                           // 'Open project'
 *     cover: string,        // optional — thumbnail image (e.g. in
 *                           // assets/work/personal/), shown on the same 16:10
 *                           // mat as PDF covers and linking to `url`
 *     links: [              // optional — extra external links, rendered as
 *       { label: string,    // secondary links (new tab, with ↗) after the
 *         url: string }     // primary one, in this order
 *     ],
 *     downloadUrl: string,  // optional — path to a downloadable file (e.g.
 *                           // in assets/work/); renders a separate download
 *                           // button below the card, since a file type like
 *                           // .pbix can't be previewed inline like a PDF
 *     downloadLabel: string // optional — download button text, defaults to
 *                           // 'Download file'
 *   }
 * }
 */
window.PROJECTS = {
  work: [
    {
      title: 'Strategy & Business Potential — Nordics',
      tags: ['Market Strategy'],
      metric: '€37.5M',
      metricLabel: 'additional revenue by 2030',
      detail: {
        type: 'text',
        content: 'I proposed a unified commerce solution for the Nordics, then backed it with market and competitor analysis across 4 countries, alongside market sizing and revenue forecasting to estimate €37.5M in additional revenue by 2030.'
      }
    },
    {
      title: 'AI Tooling for Enterprise GTM',
      tags: ['AI', 'GTM'],
      detail: {
        type: 'text',
        content: 'Led the AI initiative for the GTM team, improving analysis, reporting, and sales enablement by building and deploying a suite of AI agents spanning competitive intelligence, battlecard generation, and internal reporting workflows.'
      }
    },
    {
      title: 'SoftPOS Business Case — France',
      tags: ['Payments Strategy'],
      metric: '€8.37M',
      metricLabel: 'additional potential revenue by 2029',
      detail: {
        type: 'text',
        content: 'I built a business case to decide between launching a full gateway SoftPOS solution or keeping the existing offer, running scenario analysis for the French market to identify €8.37M in additional potential revenue by 2029.'
      }
    }
  ],
  school: [
    {
      title: 'Telmont Marketing Strategy',
      tags: ['ESSEC', 'Marketing Strategy'],
      detail: {
        type: 'pdf',
        pdfUrl: 'assets/work/essec-growthx/telmont-marketing-strategy.pdf',
        cover: 'assets/work/essec-growthx/telmont-marketing-strategy.jpg'
      }
    },
    {
      title: 'UiPath Marketing Strategy',
      tags: ['ESSEC', 'B2B Marketing'],
      detail: {
        type: 'pdf',
        pdfUrl: 'assets/work/essec-growthx/uipath-marketing-strategy.pdf',
        cover: 'assets/work/essec-growthx/uipath-marketing-strategy.jpg'
      }
    }
  ],
  personal: [
    {
      title: 'GTM Revenue Engine — Merchant Activation',
      tags: ['GTM Engineering', 'Payments', 'Automation'],
      blurb: 'I designed a merchant activation engine for a fictional card acquirer. It finds signed merchants stuck before their first transaction, diagnoses why, and routes each to an owner as daily CRM tasks via n8n. On synthetic data it diagnosed 95% of blockers correctly, against 56% from rep notes. Built with Claude Code.',
      metric: '95%',
      metricLabel: 'blockers diagnosed correctly, on synthetic data',
      detail: {
        type: 'link',
        url: 'https://meridune-gtm-revenue-engine.streamlit.app/',
        label: 'Open live dashboard',
        cover: 'assets/work/personal/gtm-revenue-engine.jpg',
        links: [
          { label: 'View on GitHub', url: 'https://github.com/deathkiller99/meridune-gtm-revenue-engine' },
          { label: 'One-page summary', url: 'https://github.com/deathkiller99/meridune-gtm-revenue-engine/blob/main/docs/one-pager.md' }
        ]
      }
    },
    {
      title: 'Groww Onboarding Breakdown',
      tags: ['Product Teardown', 'Onboarding'],
      detail: {
        type: 'pdf',
        pdfUrl: 'assets/work/personal/groww-onboarding-breakdown.pdf',
        cover: 'assets/work/personal/groww-onboarding-breakdown.jpg'
      }
    },
    {
      title: 'Data Jobs Dashboard — PowerBI',
      tags: ['PowerBI', 'Analytics', 'Dashboard'],
      detail: {
        type: 'link',
        url: 'https://github.com/deathkiller99/Data_Jobs_Dashboard',
        downloadUrl: 'assets/work/personal/Data_Jobs_Dashboard.pbix',
        downloadLabel: 'Download .pbix'
      }
    }
  ]
};
