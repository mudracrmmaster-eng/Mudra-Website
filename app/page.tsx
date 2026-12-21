"use client";

import { useEffect } from "react";

const markup = `
 STICKY NAVIGATION BAR 
<header class="sticky top-0 z-50 bg-light-surface-container-lowest border-b border-light-outline-variant">
<div class="max-w-[1240px] mx-auto px-5 md:px-8 h-16 flex items-center justify-between gap-6">
<!-- Brand Logo -->
<a class="flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm" href="#hero"><img alt="Mudra — CRM + Analytics + Innovation" class="h-11 w-auto max-w-[220px] object-contain" src="/images/mudra-logo.webp"/></a>
<!-- Desktop Nav Links -->
<nav aria-label="Primary Navigation" class="hidden lg:flex items-center gap-7">
<a class="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change" href="#platform">Platform</a>
<a class="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change" href="#solutions">Solutions</a>
<a class="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change" href="#ai-automation">AI &amp; Automation</a>
<a class="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change" href="#analytics">Analytics</a>
<a class="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change" href="#why-mudra">Resources</a>
<a class="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change" href="#team">About Us</a>
</nav>
<!-- Right Actions -->
<div class="flex items-center gap-3">
<a class="hidden sm:inline-flex items-center px-3 py-2 font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change" href="#demo-form">
          Login
        </a>
<a class="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-DEFAULT bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-colors duration-state-change ease-state-change" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" href="#demo-form">
<span data-design-text-token="label-lg">Book a Demo</span>
</a>
<!-- Mobile Menu Toggle -->
<button aria-expanded="false" aria-label="Toggle navigation menu" class="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-DEFAULT bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low cursor-pointer" data-component-id="button-icon" data-component-type="button" data-component-variant="icon" id="mobile-menu-btn" type="button">
<span class="material-symbols-outlined text-[20px]">menu</span>
</button>
</div>
</div>
<!-- Mobile Navigation Drawer -->
<div class="lg:hidden border-t border-light-outline-variant bg-light-surface-container-lowest px-5 py-4" hidden="" id="mobile-menu">
<nav aria-label="Mobile Navigation" class="flex flex-col gap-3">
<a class="py-1.5 font-label text-label-lg text-light-on-surface" href="#platform">Platform</a>
<a class="py-1.5 font-label text-label-lg text-light-on-surface" href="#solutions">Solutions</a>
<a class="py-1.5 font-label text-label-lg text-light-on-surface" href="#ai-automation">AI &amp; Automation</a>
<a class="py-1.5 font-label text-label-lg text-light-on-surface" href="#analytics">Analytics</a>
<a class="py-1.5 font-label text-label-lg text-light-on-surface" href="#why-mudra">Resources</a>
<a class="py-1.5 font-label text-label-lg text-light-on-surface" href="#team">About Us</a>
<div class="pt-3 border-t border-light-outline-variant flex items-center gap-3">
<a class="font-label text-label-lg text-light-on-surface-variant" href="https://admin.mudracrm.in/">Login</a>
<a class="ml-auto px-4 py-2 rounded-DEFAULT bg-light-primary text-light-on-primary font-label text-label-lg" href="#demo-form">Book a Demo</a>
</div>
</nav>
</div>
</header>
<main>
<!-- SECTION 1 — HERO -->
<section class="bg-light-surface pt-14 pb-16 md:pt-20 md:pb-24 border-b border-light-outline-variant" id="hero">
<div class="max-w-[1240px] mx-auto px-5 md:px-8 flex flex-col gap-12">
<!-- Hero Copy -->
<div class="max-w-3xl mx-auto text-center flex flex-col items-center gap-6">
<div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant">
<span class="inline-block w-2 h-2 rounded-full bg-light-secondary"></span>
<span class="font-label text-label-sm text-light-on-surface-variant tracking-wide uppercase" data-design-text-token="label-sm">CRM + ANALYTICS + INNOVATION</span>
</div>
<h1 class="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance" data-design-text-token="display-lg">
            One Platform. Smarter Business. Better Growth.
          </h1>
<p class="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-2xl" data-design-text-token="body-lg">
            Bring your customer relationships, intelligent automation and business analytics together with Mudra — the unified platform built to move your business forward.
          </p>
<div class="flex flex-wrap items-center justify-center gap-4 pt-2">
<a class="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-DEFAULT bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-colors duration-state-change ease-state-change" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" href="#demo-form">
<span data-design-text-token="label-lg">Book a Free Demo</span>
<span aria-hidden="true" class="material-symbols-outlined text-[18px]">arrow_forward</span>
</a>
<a class="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-DEFAULT bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-label text-label-lg hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-colors duration-state-change ease-state-change" data-component-id="button-secondary" data-component-type="button" data-component-variant="secondary" href="#platform">
<span data-design-text-token="label-lg">Explore Platform</span>
</a>
</div>
</div>
<!-- Hero Visual: Realistic Enterprise MUDRA CRM Dashboard Mockup -->
<div class="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl shadow-lg overflow-hidden">
<!-- Window Top Bar -->
<div class="bg-light-surface-container-low border-b border-light-outline-variant px-4 py-3 flex items-center justify-between gap-4">
<div class="flex items-center gap-3">
<div aria-hidden="true" class="flex items-center gap-1.5">
<span class="w-2.5 h-2.5 rounded-full bg-light-outline-variant"></span>
<span class="w-2.5 h-2.5 rounded-full bg-light-outline-variant"></span>
<span class="w-2.5 h-2.5 rounded-full bg-light-outline-variant"></span>
</div>
<span class="font-mono text-mono-md text-light-on-surface-variant hidden sm:inline">app.mudracrm.in / workspace / revenue-command</span>
</div>
<div class="flex items-center gap-2">
<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">
<span class="w-1.5 h-1.5 rounded-full bg-light-secondary"></span>
                AI Copilot Active
              </span>
<span class="font-label text-label-sm text-light-on-surface-variant hidden md:inline">Q4 FY26</span>
</div>
</div>
<!-- Dashboard Body -->
<div class="grid grid-cols-1 lg:grid-cols-12">
<!-- Compact Product Sidebar -->
<aside class="hidden lg:flex lg:col-span-2 flex-col justify-between bg-light-surface-container-low border-r border-light-outline-variant p-4">
<div class="flex flex-col gap-1">
<div class="px-3 py-2 rounded-DEFAULT bg-light-primary text-light-on-primary flex items-center gap-2.5 font-label text-label-md">
<span aria-hidden="true" class="material-symbols-outlined text-[18px]">dashboard</span>
<span>Command</span>
</div>
<div class="px-3 py-2 rounded-DEFAULT text-light-on-surface-variant flex items-center gap-2.5 font-label text-label-md">
<span aria-hidden="true" class="material-symbols-outlined text-[18px]">group</span>
<span>Leads (418)</span>
</div>
<div class="px-3 py-2 rounded-DEFAULT text-light-on-surface-variant flex items-center gap-2.5 font-label text-label-md">
<span aria-hidden="true" class="material-symbols-outlined text-[18px]">view_kanban</span>
<span>Pipeline</span>
</div>
<div class="px-3 py-2 rounded-DEFAULT text-light-on-surface-variant flex items-center gap-2.5 font-label text-label-md">
<span aria-hidden="true" class="material-symbols-outlined text-[18px]">smart_toy</span>
<span>AI Calling</span>
</div>
<div class="px-3 py-2 rounded-DEFAULT text-light-on-surface-variant flex items-center gap-2.5 font-label text-label-md">
<span aria-hidden="true" class="material-symbols-outlined text-[18px]">analytics</span>
<span>Analytics</span>
</div>
<div class="px-3 py-2 rounded-DEFAULT text-light-on-surface-variant flex items-center gap-2.5 font-label text-label-md">
<span aria-hidden="true" class="material-symbols-outlined text-[18px]">account_tree</span>
<span>Workflows</span>
</div>
</div>
<div class="pt-4 border-t border-light-outline-variant">
<div class="text-label-sm font-label text-light-on-surface-variant">Sync Status</div>
<div class="text-body-sm text-light-secondary font-label mt-0.5">All channels live</div>
</div>
</aside>
<!-- Main Dashboard Workspace -->
<div class="lg:col-span-10 p-5 md:p-6 flex flex-col gap-6 bg-light-surface-container-lowest">
<!-- Top KPI Row -->
<div class="grid grid-cols-2 md:grid-cols-4 gap-4">
<div class="p-4 rounded-md bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-1">
<span class="font-label text-label-sm text-light-on-surface-variant">Revenue Pipeline</span>
<div class="flex items-baseline justify-between gap-2">
<span class="font-headline text-headline-sm text-light-on-surface tabular-nums">₹14.8 Cr</span>
<span class="px-2 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm tabular-nums">+24.6%</span>
</div>
</div>
<div class="p-4 rounded-md bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-1">
<span class="font-label text-label-sm text-light-on-surface-variant">Lead Conversion</span>
<div class="flex items-baseline justify-between gap-2">
<span class="font-headline text-headline-sm text-light-on-surface tabular-nums">38.4%</span>
<span class="px-2 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm tabular-nums">+6.2%</span>
</div>
</div>
<div class="p-4 rounded-md bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-1">
<span class="font-label text-label-sm text-light-on-surface-variant">AI Follow-ups Today</span>
<div class="flex items-baseline justify-between gap-2">
<span class="font-headline text-headline-sm text-light-on-surface tabular-nums">1,284</span>
<span class="font-label text-label-sm text-light-primary tabular-nums">99.2% SLA</span>
</div>
</div>
<div class="p-4 rounded-md bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-1">
<span class="font-label text-label-sm text-light-on-surface-variant">Customer Health</span>
<div class="flex items-baseline justify-between gap-2">
<span class="font-headline text-headline-sm text-light-on-surface tabular-nums">94.1</span>
<span class="font-label text-label-sm text-light-on-surface-variant">NPS Index</span>
</div>
</div>
</div>
<!-- Middle Grid: Revenue Chart + AI Recommendations -->
<div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
<!-- Revenue & Pipeline Chart -->
<div class="lg:col-span-7 p-5 rounded-md border border-light-outline-variant bg-light-surface-container-lowest flex flex-col justify-between gap-4">
<div class="flex items-center justify-between gap-4">
<div>
<h2 class="font-title text-title-md text-light-on-surface">Revenue Analytics &amp; Forecast</h2>
<p class="font-body text-body-sm text-light-on-surface-variant">Closed revenue vs. AI-projected pipeline</p>
</div>
<span class="font-mono text-mono-md text-light-primary tabular-nums">₹4.82 Cr QTD</span>
</div>
<!-- Clean SVG Chart -->
<div class="w-full h-44">
<svg aria-label="Revenue growth bar and trend chart" class="w-full h-full" role="img" viewbox="0 0 560 160">
<line stroke="#C5C5D3" stroke-width="1" x1="0" x2="560" y1="130" y2="130"></line>
<line stroke="#E1E1EF" stroke-dasharray="4 4" stroke-width="1" x1="0" x2="560" y1="90" y2="90"></line>
<line stroke="#E1E1EF" stroke-dasharray="4 4" stroke-width="1" x1="0" x2="560" y1="50" y2="50"></line>
<!-- Bars -->
<rect fill="#DAE2FD" height="42" rx="4" width="44" x="24" y="88"></rect>
<rect fill="#DAE2FD" height="56" rx="4" width="44" x="96" y="74"></rect>
<rect fill="#B6C4FF" height="66" rx="4" width="44" x="168" y="64"></rect>
<rect fill="#B6C4FF" height="78" rx="4" width="44" x="240" y="52"></rect>
<rect fill="#1E3A8A" height="88" rx="4" width="44" x="312" y="42"></rect>
<rect fill="#00236F" height="100" rx="4" width="44" x="384" y="30"></rect>
<rect fill="#006A61" height="112" rx="4" width="44" x="456" y="18"></rect>
<!-- Trend line -->
<path d="M46 82 L118 68 L190 58 L262 46 L334 36 L406 24 L478 14" fill="none" stroke="#006A61" stroke-linecap="round" stroke-width="2.5"></path>
<circle cx="478" cy="14" fill="#006A61" r="4.5"></circle>
<!-- Month Labels -->
<text fill="#444651" font-family="Radio Canada Big" font-size="11" x="36" y="150">Jul</text>
<text fill="#444651" font-family="Radio Canada Big" font-size="11" x="106" y="150">Aug</text>
<text fill="#444651" font-family="Radio Canada Big" font-size="11" x="178" y="150">Sep</text>
<text fill="#444651" font-family="Radio Canada Big" font-size="11" x="250" y="150">Oct</text>
<text fill="#444651" font-family="Radio Canada Big" font-size="11" x="322" y="150">Nov</text>
<text fill="#444651" font-family="Radio Canada Big" font-size="11" x="394" y="150">Dec</text>
<text fill="#006A61" font-family="Radio Canada Big" font-size="11" font-weight="600" x="462" y="150">Proj.</text>
</svg>
</div>
</div>
<!-- AI Recommendations & Automation Activity -->
<div class="lg:col-span-5 p-5 rounded-md border border-light-outline-variant bg-light-surface-container-low flex flex-col gap-4">
<div class="flex items-center justify-between">
<h2 class="font-title text-title-md text-light-on-surface">AI Recommendations &amp; Activity</h2>
<span class="px-2 py-0.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm">Live</span>
</div>
<div class="flex flex-col gap-3">
<div class="p-3.5 rounded-DEFAULT bg-light-surface-container-lowest border border-light-outline-variant flex items-start gap-3">
<span aria-hidden="true" class="material-symbols-outlined text-[20px] text-light-secondary mt-0.5">auto_awesome</span>
<div class="flex flex-col gap-0.5">
<span class="font-label text-label-md text-light-on-surface">Prioritise Apex Realty Group (₹1.4 Cr)</span>
<span class="font-body text-body-sm text-light-on-surface-variant">89% close probability — schedule executive call before 4 PM.</span>
</div>
</div>
<div class="p-3.5 rounded-DEFAULT bg-light-surface-container-lowest border border-light-outline-variant flex items-start gap-3">
<span aria-hidden="true" class="material-symbols-outlined text-[20px] text-light-primary mt-0.5">call</span>
<div class="flex flex-col gap-0.5">
<span class="font-label text-label-md text-light-on-surface">AI Call Summary Synced — Meridian EdTech</span>
<span class="font-body text-body-sm text-light-on-surface-variant">3 action items logged to Customer 360 &amp; owner notified.</span>
</div>
</div>
<div class="p-3.5 rounded-DEFAULT bg-light-surface-container-lowest border border-light-outline-variant flex items-start gap-3">
<span aria-hidden="true" class="material-symbols-outlined text-[20px] text-light-secondary mt-0.5">bolt</span>
<div class="flex flex-col gap-0.5">
<span class="font-label text-label-md text-light-on-surface">Workflow Triggered: Automated Follow-ups</span>
<span class="font-body text-body-sm text-light-on-surface-variant">42 qualified enquiries received tailored WhatsApp &amp; email sequences.</span>
</div>
</div>
</div>
</div>
</div>
<!-- Sales Pipeline Snapshot -->
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2 border-t border-light-outline-variant">
<div class="p-3 rounded-DEFAULT bg-light-surface-container-low flex items-center justify-between">
<div>
<div class="font-label text-label-sm text-light-on-surface-variant">Qualified Leads</div>
<div class="font-title text-title-md text-light-on-surface tabular-nums">148 Deals</div>
</div>
<span class="font-mono text-mono-md text-light-on-surface-variant tabular-nums">₹3.2 Cr</span>
</div>
<div class="p-3 rounded-DEFAULT bg-light-surface-container-low flex items-center justify-between">
<div>
<div class="font-label text-label-sm text-light-on-surface-variant">Proposal Sent</div>
<div class="font-title text-title-md text-light-on-surface tabular-nums">64 Deals</div>
</div>
<span class="font-mono text-mono-md text-light-on-surface-variant tabular-nums">₹4.9 Cr</span>
</div>
<div class="p-3 rounded-DEFAULT bg-light-surface-container-low flex items-center justify-between">
<div>
<div class="font-label text-label-sm text-light-on-surface-variant">Negotiation</div>
<div class="font-title text-title-md text-light-on-surface tabular-nums">29 Deals</div>
</div>
<span class="font-mono text-mono-md text-light-primary tabular-nums">₹3.8 Cr</span>
</div>
<div class="p-3 rounded-DEFAULT bg-light-secondary-container flex items-center justify-between">
<div>
<div class="font-label text-label-sm text-light-on-secondary-container">Closed Won</div>
<div class="font-title text-title-md text-light-on-secondary-container tabular-nums">41 Deals</div>
</div>
<span class="font-mono text-mono-md text-light-on-secondary-container tabular-nums">₹2.9 Cr</span>
</div>
</div>
</div>
</div>
</div>
</div>
</section>
<!-- SECTION 2 — THE MUDRA ADVANTAGE -->
<section class="bg-light-surface-container-low py-16 md:py-24 border-b border-light-outline-variant">
<div class="max-w-[1240px] mx-auto px-5 md:px-8 flex flex-col gap-12">
<div class="max-w-2xl flex flex-col gap-3">
<span class="font-label text-label-md text-light-primary uppercase tracking-wider">The Mudra Advantage</span>
<h2 class="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance" data-design-text-token="headline-lg">
            Everything Your Business Needs. Connected.
          </h2>
<p class="font-body text-body-lg text-light-on-surface-variant text-pretty">
            Eliminate disconnected spreadsheets and siloed tools. Mudra unifies customer operations, intelligent automation, and decision-grade analytics in one architecture.
          </p>
</div>
<div class="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
<!-- Pillar 1: CRM -->
<article class="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-6 shadow-sm flex flex-col justify-between gap-6" data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated">
<div class="flex flex-col gap-4">
<div class="w-11 h-11 rounded-DEFAULT bg-light-surface-container flex items-center justify-center text-light-primary">
<span aria-hidden="true" class="material-symbols-outlined text-[24px]">hub</span>
</div>
<div class="flex flex-col gap-2">
<h3 class="font-headline text-headline-sm text-light-on-surface" data-design-text-token="headline-sm">CRM</h3>
<p class="font-body text-body-md text-light-on-surface-variant" data-design-text-token="body-md">
                  Manage leads, customers, opportunities, sales and business relationships from one platform.
                </p>
</div>
</div>
<div class="p-3.5 rounded-DEFAULT bg-light-surface-container-low border border-light-outline-variant flex items-center justify-between">
<span class="font-label text-label-sm text-light-on-surface">Customer 360 Record</span>
<span class="font-mono text-mono-md text-light-primary tabular-nums">100% Synced</span>
</div>
</article>
<!-- Pillar 2: AI -->
<article class="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-6 shadow-sm flex flex-col justify-between gap-6" data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated">
<div class="flex flex-col gap-4">
<div class="w-11 h-11 rounded-DEFAULT bg-light-secondary-container flex items-center justify-center text-light-on-secondary-container">
<span aria-hidden="true" class="material-symbols-outlined text-[24px]">auto_awesome</span>
</div>
<div class="flex flex-col gap-2">
<h3 class="font-headline text-headline-sm text-light-on-surface" data-design-text-token="headline-sm">AI</h3>
<p class="font-body text-body-md text-light-on-surface-variant" data-design-text-token="body-md">
                  Automate repetitive tasks, generate intelligent recommendations and improve team productivity.
                </p>
</div>
</div>
<div class="p-3.5 rounded-DEFAULT bg-light-surface-container-low border border-light-outline-variant flex items-center justify-between">
<span class="font-label text-label-sm text-light-on-surface">Automated Follow-ups</span>
<span class="font-mono text-mono-md text-light-secondary tabular-nums">3.4x Faster</span>
</div>
</article>
<!-- Pillar 3: Analytics -->
<article class="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-6 shadow-sm flex flex-col justify-between gap-6" data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated">
<div class="flex flex-col gap-4">
<div class="w-11 h-11 rounded-DEFAULT bg-light-surface-container flex items-center justify-center text-light-primary">
<span aria-hidden="true" class="material-symbols-outlined text-[24px]">monitoring</span>
</div>
<div class="flex flex-col gap-2">
<h3 class="font-headline text-headline-sm text-light-on-surface" data-design-text-token="headline-sm">Analytics</h3>
<p class="font-body text-body-md text-light-on-surface-variant" data-design-text-token="body-md">
                  Transform business data into actionable insights and make better business decisions.
                </p>
</div>
</div>
<div class="p-3.5 rounded-DEFAULT bg-light-surface-container-low border border-light-outline-variant flex items-center justify-between">
<span class="font-label text-label-sm text-light-on-surface">Live Executive KPIs</span>
<span class="font-mono text-mono-md text-light-primary tabular-nums">Real-time</span>
</div>
</article>
</div>
</div>
</section>
<!-- SECTION 3 — PRODUCT SHOWCASE -->
<section class="bg-light-surface py-16 md:py-24 border-b border-light-outline-variant" id="platform">
<div class="max-w-[1240px] mx-auto px-5 md:px-8 flex flex-col gap-12">
<div class="flex flex-col md:flex-row md:items-end justify-between gap-6">
<div class="max-w-2xl flex flex-col gap-3">
<span class="font-label text-label-md text-light-primary uppercase tracking-wider">Product Capabilities</span>
<h2 class="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance" data-design-text-token="headline-lg">
              Powerful Capabilities. One Connected Platform.
            </h2>
</div>
<a class="inline-flex items-center gap-1.5 font-label text-label-lg text-light-primary hover:text-light-primary-container" href="#demo-form">
<span>Request a Platform Walkthrough</span>
<span aria-hidden="true" class="material-symbols-outlined text-[18px]">arrow_forward</span>
</a>
</div>
<!-- Interactive Tabs Showcase -->
<div class="flex flex-col gap-6" data-component-id="tabs-with-icon" data-component-type="tabs" data-component-variant="with-icon">
<div aria-label="Mudra platform modules" class="flex flex-wrap items-center gap-2" role="tablist">
<button aria-controls="panel-crm" aria-selected="true" class="capability-tab inline-flex items-center gap-2 px-4 py-2.5 rounded-DEFAULT font-label text-label-lg bg-light-primary text-light-on-primary transition-colors duration-state-change cursor-pointer" id="tab-crm" role="tab" tabindex="0">
<span aria-hidden="true" class="material-symbols-outlined text-[18px]">view_kanban</span>
<span data-design-text-token="label-lg">CRM &amp; Pipeline</span>
</button>
<button aria-controls="panel-c360" aria-selected="false" class="capability-tab inline-flex items-center gap-2 px-4 py-2.5 rounded-DEFAULT font-label text-label-lg bg-light-surface-container-lowest text-light-on-surface-variant border border-light-outline-variant hover:text-light-on-surface transition-colors duration-state-change cursor-pointer" id="tab-c360" role="tab" tabindex="-1">
<span aria-hidden="true" class="material-symbols-outlined text-[18px]">person_search</span>
<span data-design-text-token="label-lg">Customer 360</span>
</button>
<button aria-controls="panel-workflows" aria-selected="false" class="capability-tab inline-flex items-center gap-2 px-4 py-2.5 rounded-DEFAULT font-label text-label-lg bg-light-surface-container-lowest text-light-on-surface-variant border border-light-outline-variant hover:text-light-on-surface transition-colors duration-state-change cursor-pointer" id="tab-workflows" role="tab" tabindex="-1">
<span aria-hidden="true" class="material-symbols-outlined text-[18px]">account_tree</span>
<span data-design-text-token="label-lg">Automation &amp; AI Calling</span>
</button>
<button aria-controls="panel-reports" aria-selected="false" class="capability-tab inline-flex items-center gap-2 px-4 py-2.5 rounded-DEFAULT font-label text-label-lg bg-light-surface-container-lowest text-light-on-surface-variant border border-light-outline-variant hover:text-light-on-surface transition-colors duration-state-change cursor-pointer" id="tab-reports" role="tab" tabindex="-1">
<span aria-hidden="true" class="material-symbols-outlined text-[18px]">bar_chart</span>
<span data-design-text-token="label-lg">Reporting &amp; Custom Flows</span>
</button>
</div>
<!-- Tab Panel 1: CRM & Pipeline -->
<div aria-labelledby="tab-crm" class="capability-panel bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 md:p-8 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center" id="panel-crm" role="tabpanel">
<div class="lg:col-span-5 flex flex-col gap-5">
<h3 class="font-headline text-headline-md text-light-on-surface">Lead, Opportunity &amp; Sales Management</h3>
<p class="font-body text-body-md text-light-on-surface-variant">
                Capture enquiries from web, WhatsApp, and partner portals automatically. Score, assign, and move opportunities through customisable sales stages with full visibility.
              </p>
<ul class="flex flex-col gap-2.5 font-body text-body-md text-light-on-surface">
<li class="flex items-center gap-2.5">
<span aria-hidden="true" class="material-symbols-outlined text-[18px] text-light-secondary">check_circle</span>
<span>Lead Management with instant source attribution</span>
</li>
<li class="flex items-center gap-2.5">
<span aria-hidden="true" class="material-symbols-outlined text-[18px] text-light-secondary">check_circle</span>
<span>Opportunity Management with weighted forecasting</span>
</li>
<li class="flex items-center gap-2.5">
<span aria-hidden="true" class="material-symbols-outlined text-[18px] text-light-secondary">check_circle</span>
<span>Sales Management with quota &amp; SLA tracking</span>
</li>
</ul>
</div>
<div class="lg:col-span-7 bg-light-surface-container-low border border-light-outline-variant rounded-lg p-5 flex flex-col gap-4">
<div class="flex items-center justify-between border-b border-light-outline-variant pb-3">
<span class="font-title text-title-md text-light-on-surface">Active Opportunity Pipeline</span>
<span class="font-mono text-mono-md text-light-primary tabular-nums">12 Deals in Focus</span>
</div>
<div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
<div class="p-3.5 rounded-DEFAULT bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-2">
<span class="font-label text-label-sm text-light-primary">Discovery</span>
<span class="font-title text-title-md text-light-on-surface">Vanguard Infra</span>
<span class="font-mono text-mono-md text-light-on-surface-variant tabular-nums">₹68.5L</span>
</div>
<div class="p-3.5 rounded-DEFAULT bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-2">
<span class="font-label text-label-sm text-light-secondary">Proposal</span>
<span class="font-title text-title-md text-light-on-surface">Nalanda University</span>
<span class="font-mono text-mono-md text-light-on-surface-variant tabular-nums">₹42.0L</span>
</div>
<div class="p-3.5 rounded-DEFAULT bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-2">
<span class="font-label text-label-sm text-light-secondary">Negotiation</span>
<span class="font-title text-title-md text-light-on-surface">Crestline Logistics</span>
<span class="font-mono text-mono-md text-light-on-surface-variant tabular-nums">₹1.15 Cr</span>
</div>
</div>
</div>
</div>
<!-- Tab Panel 2: Customer 360 -->
<div aria-labelledby="tab-c360" class="capability-panel bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 md:p-8 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center" hidden="" id="panel-c360" role="tabpanel">
<div class="lg:col-span-5 flex flex-col gap-5">
<h3 class="font-headline text-headline-md text-light-on-surface">Complete Customer 360 Context</h3>
<p class="font-body text-body-md text-light-on-surface-variant">
                Every call recording, WhatsApp thread, email, invoice, and support ticket lives in one chronological account timeline.
              </p>
</div>
<div class="lg:col-span-7 bg-light-surface-container-low border border-light-outline-variant rounded-lg p-5 flex flex-col gap-3">
<div class="flex items-center justify-between">
<div>
<div class="font-title text-title-lg text-light-on-surface">Apex Realty Group</div>
<div class="font-body text-body-sm text-light-on-surface-variant">Enterprise Account • Mumbai</div>
</div>
<span class="px-2.5 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">Health: 96/100</span>
</div>
<div class="p-3 rounded-DEFAULT bg-light-surface-container-lowest border border-light-outline-variant flex items-center justify-between">
<span class="font-body text-body-sm text-light-on-surface">Call transcript summarised by Mudra AI</span>
<span class="font-label text-label-sm text-light-on-surface-variant">14 mins ago</span>
</div>
<div class="p-3 rounded-DEFAULT bg-light-surface-container-lowest border border-light-outline-variant flex items-center justify-between">
<span class="font-body text-body-sm text-light-on-surface">Proposal v2 opened by VP Operations</span>
<span class="font-label text-label-sm text-light-on-surface-variant">2 hrs ago</span>
</div>
</div>
</div>
<!-- Tab Panel 3: Automation & AI Calling -->
<div aria-labelledby="tab-workflows" class="capability-panel bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 md:p-8 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center" hidden="" id="panel-workflows" role="tabpanel">
<div class="lg:col-span-5 flex flex-col gap-5">
<h3 class="font-headline text-headline-md text-light-on-surface">Workflow Automation &amp; AI Calling</h3>
<p class="font-body text-body-md text-light-on-surface-variant">
                Automate lead routing, AI call transcription, and intelligent multi-channel follow-ups without manual data entry.
              </p>
</div>
<div class="lg:col-span-7 bg-light-surface-container-low border border-light-outline-variant rounded-lg p-5 flex flex-col gap-3">
<div class="p-3.5 rounded-DEFAULT bg-light-surface-container-lowest border border-light-outline-variant flex items-center justify-between">
<span class="font-label text-label-md text-light-on-surface">1. Trigger: New Enterprise Enquiry</span>
<span class="font-mono text-mono-md text-light-secondary">0.4s</span>
</div>
<div class="p-3.5 rounded-DEFAULT bg-light-surface-container-lowest border border-light-outline-variant flex items-center justify-between">
<span class="font-label text-label-md text-light-on-surface">2. AI Scoring &amp; Territory Routing</span>
<span class="font-mono text-mono-md text-light-primary">Score: 92</span>
</div>
<div class="p-3.5 rounded-DEFAULT bg-light-surface-container-lowest border border-light-outline-variant flex items-center justify-between">
<span class="font-label text-label-md text-light-on-surface">3. Intelligent Follow-up &amp; Call Brief</span>
<span class="font-mono text-mono-md text-light-secondary">Scheduled</span>
</div>
</div>
</div>
<!-- Tab Panel 4: Reporting & Custom Flows -->
<div aria-labelledby="tab-reports" class="capability-panel bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 md:p-8 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center" hidden="" id="panel-reports" role="tabpanel">
<div class="lg:col-span-5 flex flex-col gap-5">
<h3 class="font-headline text-headline-md text-light-on-surface">Reporting, Dashboards &amp; Custom Workflows</h3>
<p class="font-body text-body-md text-light-on-surface-variant">
                Build custom approval chains, role-based executive dashboards, and scheduled board reports tailored to your exact operating model.
              </p>
</div>
<div class="lg:col-span-7 bg-light-surface-container-low border border-light-outline-variant rounded-lg p-5 grid grid-cols-2 gap-4">
<div class="p-4 rounded-DEFAULT bg-light-surface-container-lowest border border-light-outline-variant">
<div class="font-label text-label-sm text-light-on-surface-variant">Win Rate Velocity</div>
<div class="font-headline text-headline-sm text-light-on-surface mt-1 tabular-nums">18 Days</div>
</div>
<div class="p-4 rounded-DEFAULT bg-light-surface-container-lowest border border-light-outline-variant">
<div class="font-label text-label-sm text-light-on-surface-variant">Custom Reports Active</div>
<div class="font-headline text-headline-sm text-light-on-surface mt-1 tabular-nums">34 Views</div>
</div>
</div>
</div>
</div>
<!-- 9 Core Capabilities Grid -->
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
<div class="p-5 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex items-start gap-3.5">
<span aria-hidden="true" class="material-symbols-outlined text-[22px] text-light-primary mt-0.5">person_add</span>
<div>
<h4 class="font-title text-title-md text-light-on-surface">Lead Management</h4>
<p class="font-body text-body-sm text-light-on-surface-variant mt-1">Capture, deduplicate, and route inbound enquiries in seconds.</p>
</div>
</div>
<div class="p-5 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex items-start gap-3.5">
<span aria-hidden="true" class="material-symbols-outlined text-[22px] text-light-primary mt-0.5">trending_up</span>
<div>
<h4 class="font-title text-title-md text-light-on-surface">Opportunity Management</h4>
<p class="font-body text-body-sm text-light-on-surface-variant mt-1">Track deal stages, stakeholders, and weighted revenue forecasts.</p>
</div>
</div>
<div class="p-5 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex items-start gap-3.5">
<span aria-hidden="true" class="material-symbols-outlined text-[22px] text-light-primary mt-0.5">payments</span>
<div>
<h4 class="font-title text-title-md text-light-on-surface">Sales Management</h4>
<p class="font-body text-body-sm text-light-on-surface-variant mt-1">Align quotas, territories, and rep execution from one view.</p>
</div>
</div>
<div class="p-5 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex items-start gap-3.5">
<span aria-hidden="true" class="material-symbols-outlined text-[22px] text-light-primary mt-0.5">account_circle</span>
<div>
<h4 class="font-title text-title-md text-light-on-surface">Customer 360</h4>
<p class="font-body text-body-sm text-light-on-surface-variant mt-1">Unified interaction history, billing status, and renewal health.</p>
</div>
</div>
<div class="p-5 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex items-start gap-3.5">
<span aria-hidden="true" class="material-symbols-outlined text-[22px] text-light-primary mt-0.5">account_tree</span>
<div>
<h4 class="font-title text-title-md text-light-on-surface">Workflow Automation</h4>
<p class="font-body text-body-sm text-light-on-surface-variant mt-1">Eliminate manual handoffs with trigger-based business rules.</p>
</div>
</div>
<div class="p-5 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex items-start gap-3.5">
<span aria-hidden="true" class="material-symbols-outlined text-[22px] text-light-secondary mt-0.5">graphic_eq</span>
<div>
<h4 class="font-title text-title-md text-light-on-surface">AI Calling and Transcription</h4>
<p class="font-body text-body-sm text-light-on-surface-variant mt-1">Automatic call logging, speaker transcripts, and sentiment signals.</p>
</div>
</div>
<div class="p-5 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex items-start gap-3.5">
<span aria-hidden="true" class="material-symbols-outlined text-[22px] text-light-secondary mt-0.5">mark_chat_read</span>
<div>
<h4 class="font-title text-title-md text-light-on-surface">Intelligent Follow-ups</h4>
<p class="font-body text-body-sm text-light-on-surface-variant mt-1">Context-aware reminders and automated WhatsApp/email touchpoints.</p>
</div>
</div>
<div class="p-5 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex items-start gap-3.5">
<span aria-hidden="true" class="material-symbols-outlined text-[22px] text-light-primary mt-0.5">analytics</span>
<div>
<h4 class="font-title text-title-md text-light-on-surface">Reporting and Dashboards</h4>
<p class="font-body text-body-sm text-light-on-surface-variant mt-1">Live executive views across revenue, funnel conversion, and SLAs.</p>
</div>
</div>
<div class="p-5 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex items-start gap-3.5">
<span aria-hidden="true" class="material-symbols-outlined text-[22px] text-light-primary mt-0.5">tune</span>
<div>
<h4 class="font-title text-title-md text-light-on-surface">Custom Business Workflows</h4>
<p class="font-body text-body-sm text-light-on-surface-variant mt-1">Model approvals, custom objects, and multi-team processes cleanly.</p>
</div>
</div>
</div>
</div>
</section>
<!-- SECTION 4 — AI & AUTOMATION -->
<section class="bg-light-surface-container-low py-16 md:py-24 border-b border-light-outline-variant" id="ai-automation">
<div class="max-w-[1240px] mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
<!-- Left Copy -->
<div class="lg:col-span-5 flex flex-col gap-6">
<span class="font-label text-label-md text-light-secondary uppercase tracking-wider">AI &amp; Automation</span>
<h2 class="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance" data-design-text-token="headline-lg">
            Make AI Your Business Advantage.
          </h2>
<p class="font-body text-body-lg text-light-on-surface-variant text-pretty">
            Practical intelligence embedded directly into daily sales and operations workflows — built to save hours, not add complexity.
          </p>
<ul class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3 pt-2">
<li class="flex items-center gap-3 font-body text-body-md text-light-on-surface">
<span aria-hidden="true" class="material-symbols-outlined text-[20px] text-light-secondary">recommend</span>
<span>AI-powered recommendations &amp; next-best actions</span>
</li>
<li class="flex items-center gap-3 font-body text-body-md text-light-on-surface">
<span aria-hidden="true" class="material-symbols-outlined text-[20px] text-light-secondary">low_priority</span>
<span>Intelligent lead prioritisation by conversion intent</span>
</li>
<li class="flex items-center gap-3 font-body text-body-md text-light-on-surface">
<span aria-hidden="true" class="material-symbols-outlined text-[20px] text-light-secondary">call_quality</span>
<span>AI calling, live transcription, and instant call summaries</span>
</li>
<li class="flex items-center gap-3 font-body text-body-md text-light-on-surface">
<span aria-hidden="true" class="material-symbols-outlined text-[20px] text-light-secondary">schedule_send</span>
<span>Automated follow-ups &amp; predictive pipeline insights</span>
</li>
<li class="flex items-center gap-3 font-body text-body-md text-light-on-surface">
<span aria-hidden="true" class="material-symbols-outlined text-[20px] text-light-secondary">support_agent</span>
<span>Workflow automation &amp; intelligent business assistance</span>
</li>
</ul>
</div>
<!-- Right Realistic AI Interaction Interface -->
<div class="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-xl shadow-md overflow-hidden">
<div class="px-5 py-3.5 bg-light-inverse-surface text-light-inverse-on-surface flex items-center justify-between">
<div class="flex items-center gap-2.5">
<span aria-hidden="true" class="material-symbols-outlined text-[18px]">auto_awesome</span>
<span class="font-label text-label-lg">Mudra AI Call Intelligence &amp; Copilot</span>
</div>
<span class="font-mono text-mono-md">Call ID #MDR-8842</span>
</div>
<div class="p-5 md:p-6 flex flex-col gap-5">
<!-- Call Summary Card -->
<div class="p-4 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-3">
<div class="flex items-center justify-between">
<span class="font-title text-title-md text-light-on-surface">Call Summary — Horizon Developers</span>
<span class="px-2.5 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">High Intent • 91%</span>
</div>
<p class="font-body text-body-sm text-light-on-surface-variant">
                Client confirmed 120-seat rollout across 4 sales offices in Pune and Bengaluru. Requested custom inventory API sync and automated WhatsApp follow-up cadence before Friday review.
              </p>
<div class="flex flex-wrap gap-2 pt-1">
<span class="px-2.5 py-1 rounded-sm bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-sm text-light-on-surface">Action: Send Proposal v3</span>
<span class="px-2.5 py-1 rounded-sm bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-sm text-light-on-surface">Follow-up: Thu 11:00 AM</span>
</div>
</div>
<!-- Intelligent Lead Prioritisation Queue -->
<div class="flex flex-col gap-2.5">
<div class="flex items-center justify-between">
<span class="font-label text-label-md text-light-on-surface">Intelligent Lead Prioritisation Queue</span>
<span class="font-label text-label-sm text-light-on-surface-variant">Updated 2m ago</span>
</div>
<div class="divide-y divide-light-outline-variant border border-light-outline-variant rounded-lg overflow-hidden">
<div class="p-3.5 bg-light-surface-container-lowest flex items-center justify-between gap-4">
<div>
<div class="font-title text-title-md text-light-on-surface">Meridian Institute of Management</div>
<div class="font-body text-body-sm text-light-on-surface-variant">Counselling + Admissions • 45 users</div>
</div>
<span class="px-2.5 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-mono text-mono-md tabular-nums">94 Score</span>
</div>
<div class="p-3.5 bg-light-surface-container-lowest flex items-center justify-between gap-4">
<div>
<div class="font-title text-title-md text-light-on-surface">Skyline Estates Pvt. Ltd.</div>
<div class="font-body text-body-sm text-light-on-surface-variant">Real Estate Inventory • 80 users</div>
</div>
<span class="px-2.5 py-1 rounded-full bg-light-surface-container text-light-primary font-mono text-mono-md tabular-nums">88 Score</span>
</div>
<div class="p-3.5 bg-light-surface-container-lowest flex items-center justify-between gap-4">
<div>
<div class="font-title text-title-md text-light-on-surface">Kaveri Industrial Supply</div>
<div class="font-body text-body-sm text-light-on-surface-variant">B2B Sales Ops • 30 users</div>
</div>
<span class="px-2.5 py-1 rounded-full bg-light-surface-container text-light-primary font-mono text-mono-md tabular-nums">81 Score</span>
</div>
</div>
</div>
</div>
</div>
</div>
</section>
<!-- SECTION 5 — BUSINESS ANALYTICS -->
<section class="bg-light-surface py-16 md:py-24 border-b border-light-outline-variant" id="analytics">
<div class="max-w-[1240px] mx-auto px-5 md:px-8 flex flex-col gap-12">
<div class="max-w-2xl mx-auto text-center flex flex-col items-center gap-3">
<span class="font-label text-label-md text-light-primary uppercase tracking-wider">Business Analytics</span>
<h2 class="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance" data-design-text-token="headline-lg">
            See the Bigger Picture. Act with Confidence.
          </h2>
<p class="font-body text-body-lg text-light-on-surface-variant text-pretty">
            Turn every customer interaction into live executive intelligence across revenue performance, lead conversion, pipeline velocity, and team productivity.
          </p>
</div>
<!-- Analytics Dashboard Preview -->
<div class="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl shadow-md p-5 md:p-8 flex flex-col gap-6">
<!-- Top Bar -->
<div class="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-light-outline-variant">
<div class="flex items-center gap-3">
<span aria-hidden="true" class="material-symbols-outlined text-[22px] text-light-primary">analytics</span>
<div>
<h3 class="font-title text-title-lg text-light-on-surface">Executive Revenue &amp; Operations Intelligence</h3>
<p class="font-body text-body-sm text-light-on-surface-variant">Custom Reporting • Multi-Team Attribution</p>
</div>
</div>
<div class="flex flex-wrap items-center gap-2">
<span class="px-3 py-1.5 rounded-DEFAULT bg-light-surface-container-low border border-light-outline-variant font-label text-label-sm text-light-on-surface">Last 6 Months</span>
<span class="px-3 py-1.5 rounded-DEFAULT bg-light-primary text-light-on-primary font-label text-label-sm">All Business Units</span>
</div>
</div>
<!-- 3-Column Analytics Grid -->
<div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
<!-- Revenue Performance & Growth Trends -->
<div class="lg:col-span-6 p-5 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-col justify-between gap-4">
<div class="flex items-center justify-between">
<div>
<span class="font-label text-label-sm text-light-on-surface-variant">Revenue Performance</span>
<div class="font-headline text-headline-md text-light-on-surface tabular-nums">₹18.42 Cr <span class="text-label-lg text-light-secondary font-label">+31.2% YoY</span></div>
</div>
<span aria-hidden="true" class="material-symbols-outlined text-[20px] text-light-primary">show_chart</span>
</div>
<svg aria-label="Revenue performance area chart" class="w-full h-36" role="img" viewbox="0 0 460 140">
<defs>
<lineargradient id="revGrad" x1="0" x2="0" y1="0" y2="1">
<stop offset="0%" stop-color="#00236F" stop-opacity="0.18"></stop>
<stop offset="100%" stop-color="#00236F" stop-opacity="0.0"></stop>
</lineargradient>
</defs>
<line stroke="#C5C5D3" stroke-width="1" x1="0" x2="460" y1="120" y2="120"></line>
<path d="M10 105 C70 95, 110 88, 160 72 C210 58, 260 64, 310 40 C360 22, 410 18, 450 12 L450 120 L10 120 Z" fill="url(#revGrad)"></path>
<path d="M10 105 C70 95, 110 88, 160 72 C210 58, 260 64, 310 40 C360 22, 410 18, 450 12" fill="none" stroke="#00236F" stroke-width="2.5"></path>
<circle cx="310" cy="40" fill="#00236F" r="4"></circle>
<circle cx="450" cy="12" fill="#006A61" r="4.5"></circle>
</svg>
</div>
<!-- Lead Conversion Funnel -->
<div class="lg:col-span-3 p-5 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-col justify-between gap-4">
<div>
<span class="font-label text-label-sm text-light-on-surface-variant">Lead Conversion Funnel</span>
<div class="font-headline text-headline-md text-light-on-surface tabular-nums">38.4%</div>
</div>
<div class="flex flex-col gap-3">
<div>
<div class="flex justify-between font-label text-label-sm mb-1">
<span>Captured</span>
<span class="tabular-nums">4,820</span>
</div>
<div class="w-full h-2 rounded-full bg-light-surface-container-highest overflow-hidden">
<div class="h-full bg-light-primary w-full"></div>
</div>
</div>
<div>
<div class="flex justify-between font-label text-label-sm mb-1">
<span>Qualified</span>
<span class="tabular-nums">2,640</span>
</div>
<div class="w-full h-2 rounded-full bg-light-surface-container-highest overflow-hidden">
<div class="h-full bg-light-primary-container w-3/5"></div>
</div>
</div>
<div>
<div class="flex justify-between font-label text-label-sm mb-1">
<span>Converted</span>
<span class="tabular-nums">1,014</span>
</div>
<div class="w-full h-2 rounded-full bg-light-surface-container-highest overflow-hidden">
<div class="h-full bg-light-secondary w-2/5"></div>
</div>
</div>
</div>
</div>
<!-- Team Productivity -->
<div class="lg:col-span-3 p-5 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-col justify-between gap-4">
<div>
<span class="font-label text-label-sm text-light-on-surface-variant">Team Productivity</span>
<div class="font-headline text-headline-md text-light-on-surface tabular-nums">94.8% SLA</div>
</div>
<div class="flex flex-col gap-2.5">
<div class="p-2.5 rounded-DEFAULT bg-light-surface-container-lowest border border-light-outline-variant flex items-center justify-between">
<span class="font-label text-label-sm text-light-on-surface">Enterprise West</span>
<span class="font-mono text-mono-md text-light-secondary tabular-nums">118% Quota</span>
</div>
<div class="p-2.5 rounded-DEFAULT bg-light-surface-container-lowest border border-light-outline-variant flex items-center justify-between">
<span class="font-label text-label-sm text-light-on-surface">Inside Sales South</span>
<span class="font-mono text-mono-md text-light-primary tabular-nums">104% Quota</span>
</div>
<div class="p-2.5 rounded-DEFAULT bg-light-surface-container-lowest border border-light-outline-variant flex items-center justify-between">
<span class="font-label text-label-sm text-light-on-surface">Channel Partners</span>
<span class="font-mono text-mono-md text-light-primary tabular-nums">97% Quota</span>
</div>
</div>
</div>
</div>
</div>
</div>
</section>
<!-- SECTION 6 — INDUSTRY SOLUTIONS -->
<section class="bg-light-surface-container-low py-16 md:py-24 border-b border-light-outline-variant" id="solutions">
<div class="max-w-[1240px] mx-auto px-5 md:px-8 flex flex-col gap-12">
<div class="max-w-2xl flex flex-col gap-3">
<span class="font-label text-label-md text-light-primary uppercase tracking-wider">Industry Solutions</span>
<h2 class="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance" data-design-text-token="headline-lg">
            Built Around the Way Your Industry Works.
          </h2>
<p class="font-body text-body-lg text-light-on-surface-variant text-pretty">
            Pre-configured data models, domain workflows, and sector-specific analytics ready from day one.
          </p>
</div>
<div class="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
<!-- Real Estate -->
<article class="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-6 flex flex-col justify-between gap-6" data-component-id="card-action" data-component-type="card" data-component-variant="action">
<div class="flex flex-col gap-5">
<div class="p-4 rounded-md bg-light-surface-container-low border border-light-outline-variant flex items-center justify-between">
<div class="flex items-center gap-2.5">
<span aria-hidden="true" class="material-symbols-outlined text-[22px] text-light-primary">apartment</span>
<span class="font-label text-label-md text-light-on-surface">Unit Inventory Live</span>
</div>
<span class="font-mono text-mono-md text-light-secondary tabular-nums">42 Available</span>
</div>
<div class="flex flex-col gap-2">
<h3 class="font-headline text-headline-sm text-light-on-surface" data-design-text-token="headline-sm">Real Estate</h3>
<p class="font-body text-body-sm text-light-on-surface-variant">
                  Built for developers, brokerages, and commercial leasing teams managing high-velocity property demand.
                </p>
</div>
<ul class="flex flex-col gap-2 font-body text-body-sm text-light-on-surface">
<li class="flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-light-primary"></span>Property enquiries</li>
<li class="flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-light-primary"></span>Inventory management</li>
<li class="flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-light-primary"></span>Sales pipeline</li>
<li class="flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-light-primary"></span>Customer relationship management</li>
<li class="flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-light-primary"></span>AI-assisted follow-ups</li>
</ul>
</div>
<footer class="pt-4 border-t border-light-outline-variant">
<a class="inline-flex items-center gap-1.5 font-label text-label-lg text-light-primary hover:text-light-primary-container transition-colors duration-state-change" href="#demo-form">
<span data-design-text-token="label-lg">Explore Solution</span>
<span aria-hidden="true" class="material-symbols-outlined text-[18px]">arrow_forward</span>
</a>
</footer>
</article>
<!-- Education -->
<article class="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-6 flex flex-col justify-between gap-6" data-component-id="card-action" data-component-type="card" data-component-variant="action">
<div class="flex flex-col gap-5">
<div class="p-4 rounded-md bg-light-surface-container-low border border-light-outline-variant flex items-center justify-between">
<div class="flex items-center gap-2.5">
<span aria-hidden="true" class="material-symbols-outlined text-[22px] text-light-primary">school</span>
<span class="font-label text-label-md text-light-on-surface">Admissions Cycle</span>
</div>
<span class="font-mono text-mono-md text-light-primary tabular-nums">1,840 Enrolled</span>
</div>
<div class="flex flex-col gap-2">
<h3 class="font-headline text-headline-sm text-light-on-surface" data-design-text-token="headline-sm">Education</h3>
<p class="font-body text-body-sm text-light-on-surface-variant">
                  Designed for universities, K-12 groups, and EdTech institutions streamlining admissions and student success.
                </p>
</div>
<ul class="flex flex-col gap-2 font-body text-body-sm text-light-on-surface">
<li class="flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-light-primary"></span>Student enquiries</li>
<li class="flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-light-primary"></span>Counselling management</li>
<li class="flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-light-primary"></span>Admissions</li>
<li class="flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-light-primary"></span>Fee management</li>
<li class="flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-light-primary"></span>Student engagement</li>
</ul>
</div>
<footer class="pt-4 border-t border-light-outline-variant">
<a class="inline-flex items-center gap-1.5 font-label text-label-lg text-light-primary hover:text-light-primary-container transition-colors duration-state-change" href="#demo-form">
<span data-design-text-token="label-lg">Explore Solution</span>
<span aria-hidden="true" class="material-symbols-outlined text-[18px]">arrow_forward</span>
</a>
</footer>
</article>
<!-- General Business -->
<article class="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-6 flex flex-col justify-between gap-6" data-component-id="card-action" data-component-type="card" data-component-variant="action">
<div class="flex flex-col gap-5">
<div class="p-4 rounded-md bg-light-surface-container-low border border-light-outline-variant flex items-center justify-between">
<div class="flex items-center gap-2.5">
<span aria-hidden="true" class="material-symbols-outlined text-[22px] text-light-secondary">business_center</span>
<span class="font-label text-label-md text-light-on-surface">B2B Operations</span>
</div>
<span class="font-mono text-mono-md text-light-secondary tabular-nums">99.4% Uptime</span>
</div>
<div class="flex flex-col gap-2">
<h3 class="font-headline text-headline-sm text-light-on-surface" data-design-text-token="headline-sm">General Business</h3>
<p class="font-body text-body-sm text-light-on-surface-variant">
                  Adaptable enterprise CRM and automation for B2B services, manufacturing, healthcare, and distribution.
                </p>
</div>
<ul class="flex flex-col gap-2 font-body text-body-sm text-light-on-surface">
<li class="flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-light-secondary"></span>Lead management</li>
<li class="flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-light-secondary"></span>Sales operations</li>
<li class="flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-light-secondary"></span>Customer relationships</li>
<li class="flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-light-secondary"></span>Business automation</li>
<li class="flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-light-secondary"></span>Analytics and reporting</li>
</ul>
</div>
<footer class="pt-4 border-t border-light-outline-variant">
<a class="inline-flex items-center gap-1.5 font-label text-label-lg text-light-primary hover:text-light-primary-container transition-colors duration-state-change" href="#demo-form">
<span data-design-text-token="label-lg">Explore Solution</span>
<span aria-hidden="true" class="material-symbols-outlined text-[18px]">arrow_forward</span>
</a>
</footer>
</article>
</div>
</div>
</section>
<!-- SECTION 7 — WHY MUDRA? -->
<section class="bg-light-surface py-16 md:py-24 border-b border-light-outline-variant" id="why-mudra">
<div class="max-w-[1240px] mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
<div class="lg:col-span-6 flex flex-col gap-6">
<span class="font-label text-label-md text-light-primary uppercase tracking-wider">Why Mudra?</span>
<h2 class="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance" data-design-text-token="headline-lg">
            Technology That Works Around Your Business.
          </h2>
<p class="font-body text-body-lg text-light-on-surface-variant text-pretty">
            Most enterprises are forced to bend their operations around rigid software. Mudra adapts to your workflows, scales with your teams, and keeps every decision grounded in unified data.
          </p>
<div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
<div class="p-4 rounded-DEFAULT bg-light-surface-container-low border border-light-outline-variant">
<h3 class="font-title text-title-md text-light-on-surface">Unified CRM and Analytics</h3>
<p class="font-body text-body-sm text-light-on-surface-variant mt-1">Single data layer powering customer records and executive BI.</p>
</div>
<div class="p-4 rounded-DEFAULT bg-light-surface-container-low border border-light-outline-variant">
<h3 class="font-title text-title-md text-light-on-surface">AI-driven Productivity</h3>
<p class="font-body text-body-sm text-light-on-surface-variant mt-1">Practical automation that removes manual follow-up friction.</p>
</div>
<div class="p-4 rounded-DEFAULT bg-light-surface-container-low border border-light-outline-variant">
<h3 class="font-title text-title-md text-light-on-surface">Flexible Business Workflows</h3>
<p class="font-body text-body-sm text-light-on-surface-variant mt-1">Configure stages, approvals, and SLAs without code.</p>
</div>
<div class="p-4 rounded-DEFAULT bg-light-surface-container-low border border-light-outline-variant">
<h3 class="font-title text-title-md text-light-on-surface">Customisable Platform</h3>
<p class="font-body text-body-sm text-light-on-surface-variant mt-1">Tailor fields, modules, and permissions to each department.</p>
</div>
<div class="p-4 rounded-DEFAULT bg-light-surface-container-low border border-light-outline-variant">
<h3 class="font-title text-title-md text-light-on-surface">Scalable Architecture</h3>
<p class="font-body text-body-sm text-light-on-surface-variant mt-1">Built for multi-branch enterprises and high-volume teams.</p>
</div>
<div class="p-4 rounded-DEFAULT bg-light-surface-container-low border border-light-outline-variant">
<h3 class="font-title text-title-md text-light-on-surface">Centralised Business Visibility</h3>
<p class="font-body text-body-sm text-light-on-surface-variant mt-1">One source of truth from frontline reps to leadership.</p>
</div>
</div>
</div>
<!-- Editorial Architecture Visual -->
<div class="lg:col-span-6 bg-light-surface-container-low border border-light-outline-variant rounded-xl p-6 md:p-8 flex flex-col gap-5">
<div class="font-label text-label-md text-light-on-surface-variant uppercase tracking-wider">Unified Platform Architecture</div>
<div class="p-5 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant flex items-center justify-between">
<div class="flex items-center gap-3">
<span aria-hidden="true" class="material-symbols-outlined text-[24px] text-light-primary">input</span>
<div>
<div class="font-title text-title-md text-light-on-surface">Omnichannel Ingestion</div>
<div class="font-body text-body-sm text-light-on-surface-variant">Web, WhatsApp, Telephony, Portals</div>
</div>
</div>
<span class="font-mono text-mono-md text-light-primary">Layer 01</span>
</div>
<div class="p-5 rounded-lg bg-light-primary text-light-on-primary flex items-center justify-between">
<div class="flex items-center gap-3">
<span aria-hidden="true" class="material-symbols-outlined text-[24px]">memory</span>
<div>
<div class="font-title text-title-md">Mudra Core + AI Engine</div>
<div class="font-body text-body-sm opacity-90">Customer 360, Workflows, AI Calling</div>
</div>
</div>
<span class="font-mono text-mono-md">Layer 02</span>
</div>
<div class="p-5 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant flex items-center justify-between">
<div class="flex items-center gap-3">
<span aria-hidden="true" class="material-symbols-outlined text-[24px] text-light-secondary">insights</span>
<div>
<div class="font-title text-title-md text-light-on-surface">Decision Intelligence</div>
<div class="font-body text-body-sm text-light-on-surface-variant">Live Dashboards, Forecasting, Board Reports</div>
</div>
</div>
<span class="font-mono text-mono-md text-light-secondary">Layer 03</span>
</div>
</div>
</div>
</section>
<!-- SECTION 8 — MEET TEAM MUDRA -->
<section class="bg-light-surface-container-low py-16 md:py-24 border-b border-light-outline-variant" id="team">
<div class="max-w-[1240px] mx-auto px-5 md:px-8 flex flex-col gap-12">
<div class="max-w-2xl mx-auto text-center flex flex-col items-center gap-3">
<span class="font-label text-label-md text-light-primary uppercase tracking-wider">Meet Team Mudra</span>
<h2 class="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance" data-design-text-token="headline-lg">
            The People Behind the Innovation.
          </h2>
<p class="font-body text-body-lg text-light-on-surface-variant text-pretty">
            Building smarter business experiences through technology, innovation and a shared vision for the future.
          </p>
</div>
<div class="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
<!-- 1. Sanskar Awasthi -->
<article class="group bg-light-surface-container-lowest border border-light-outline-variant rounded-xl overflow-hidden shadow-sm hover:border-light-primary transition-colors duration-surface-enter flex flex-col">
<div class="aspect-square w-full overflow-hidden bg-light-surface-container">
<img alt="Sanskar Awasthi, Founder of Mudra" class="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-surface-enter" src="/images/sanskar-awasthi.webp"/>
</div>
<div class="p-6 flex items-center justify-between gap-4">
<div>
<h3 class="font-headline text-headline-sm text-light-on-surface">Sanskar Awasthi</h3>
<p class="font-label text-label-lg text-light-primary mt-0.5">Founder</p>
</div>
<a aria-label="Sanskar Awasthi, Founder of Mudra" class="w-9 h-9 rounded-DEFAULT border border-light-outline-variant flex items-center justify-center text-light-on-surface-variant hover:text-light-primary hover:border-light-primary transition-colors duration-state-change" href="#team" title="Team Mudra">
<span aria-hidden="true" class="material-symbols-outlined text-[18px]">open_in_new</span>
</a>
</div>
</article>
<!-- 2. Shambhavi Srivastava -->
<article class="group bg-light-surface-container-lowest border border-light-outline-variant rounded-xl overflow-hidden shadow-sm hover:border-light-primary transition-colors duration-surface-enter flex flex-col">
<div class="aspect-square w-full overflow-hidden bg-light-surface-container">
<img alt="Shambhavi Srivastava, CEO of Mudra" class="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-surface-enter" src="/images/shambhavi-srivastava.webp"/>
</div>
<div class="p-6 flex items-center justify-between gap-4">
<div>
<h3 class="font-headline text-headline-sm text-light-on-surface">Shambhavi Srivastava</h3>
<p class="font-label text-label-lg text-light-primary mt-0.5">CEO</p>
</div>
<a aria-label="Shambhavi Srivastava, CEO of Mudra" class="w-9 h-9 rounded-DEFAULT border border-light-outline-variant flex items-center justify-center text-light-on-surface-variant hover:text-light-primary hover:border-light-primary transition-colors duration-state-change" href="#team" title="Team Mudra">
<span aria-hidden="true" class="material-symbols-outlined text-[18px]">open_in_new</span>
</a>
</div>
</article>
<!-- 3. Arya Agarwal -->
<article class="group bg-light-surface-container-lowest border border-light-outline-variant rounded-xl overflow-hidden shadow-sm hover:border-light-primary transition-colors duration-surface-enter flex flex-col">
<div class="aspect-square w-full overflow-hidden bg-light-surface-container">
<img alt="Arya Agarwal, CTO of Mudra" class="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-surface-enter" src="/images/arya-agarwal.webp"/>
</div>
<div class="p-6 flex items-center justify-between gap-4">
<div>
<h3 class="font-headline text-headline-sm text-light-on-surface">Arya Agarwal</h3>
<p class="font-label text-label-lg text-light-primary mt-0.5">CTO</p>
</div>
<a aria-label="Arya Agarwal, CTO of Mudra" class="w-9 h-9 rounded-DEFAULT border border-light-outline-variant flex items-center justify-center text-light-on-surface-variant hover:text-light-primary hover:border-light-primary transition-colors duration-state-change" href="#team" title="Team Mudra">
<span aria-hidden="true" class="material-symbols-outlined text-[18px]">open_in_new</span>
</a>
</div>`;

export default function HomePage() {
  useEffect(() => {
    const menuBtn = document.getElementById("mobile-menu-btn");
    const mobileMenu = document.getElementById("mobile-menu");
    const toggleMenu = () => {
      if (!menuBtn || !mobileMenu) return;
      const willOpen = mobileMenu.hasAttribute("hidden");
      mobileMenu.toggleAttribute("hidden", !willOpen);
      menuBtn.setAttribute("aria-expanded", String(willOpen));
    };
    menuBtn?.addEventListener("click", toggleMenu);

    const tabs = Array.from(document.querySelectorAll<HTMLButtonElement>(".capability-tab"));
    const panels = Array.from(document.querySelectorAll<HTMLElement>(".capability-panel"));
    const cleanupTabs = tabs.map((tab) => {
      const handler = () => {
        tabs.forEach((item) => {
          const active = item === tab;
          item.setAttribute("aria-selected", String(active));
          item.setAttribute("tabindex", active ? "0" : "-1");
          item.classList.toggle("bg-light-primary", active);
          item.classList.toggle("text-light-on-primary", active);
          item.classList.toggle("bg-light-surface-container-lowest", !active);
          item.classList.toggle("text-light-on-surface-variant", !active);
          item.classList.toggle("border", !active);
          item.classList.toggle("border-light-outline-variant", !active);
        });
        panels.forEach((panel) =>
          panel.toggleAttribute("hidden", panel.id !== tab.getAttribute("aria-controls"))
        );
      };
      tab.addEventListener("click", handler);
      return () => tab.removeEventListener("click", handler);
    });

    const form = document.getElementById("mudra-demo-form") as HTMLFormElement | null;
    const formStatus = document.getElementById("form-status");
    const handleSubmit = (event: Event) => {
      event.preventDefault();
      formStatus?.removeAttribute("hidden");
    };
    form?.addEventListener("submit", handleSubmit);

    return () => {
      menuBtn?.removeEventListener("click", toggleMenu);
      cleanupTabs.forEach((cleanup) => cleanup());
      form?.removeEventListener("submit", handleSubmit);
    };
  }, []);

  return <div dangerouslySetInnerHTML={{ __html: markup }} />;
}
