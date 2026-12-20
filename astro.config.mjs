import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';


// Headings may end in an explicit {#anchor}: strip it and use it as the id,
// so the anchors listed in llms*.txt match the rendered page.
function remarkHeadingAnchors() {
  const walk = (node) => {
    if (node.type === 'heading') {
      const last = node.children?.[node.children.length - 1];
      const m = last?.type === 'text' && last.value.match(/\s*\{#([a-z0-9-]+)\}\s*$/i);
      if (m) {
        last.value = last.value.slice(0, m.index);
        node.data = { ...(node.data || {}), hProperties: { ...(node.data?.hProperties || {}), id: m[1].toLowerCase() } };
      }
    }
    node.children?.forEach(walk);
  };
  return walk;
}

export default defineConfig({
  markdown: { remarkPlugins: [remarkHeadingAnchors] },
  site: 'https://ftw.energy',
  base: '/docs',
  // The box's own Wi-Fi setup network is retired (srcfl/ftw#2506): a box
  // joins Wi-Fi over Bluetooth with the FTW app.
  redirects: {
    '/getting-started/wifi': '/docs/getting-started/pairing/#local-box',
    '/sv/getting-started/wifi': '/docs/sv/getting-started/pairing/#lokal-box',
  },
  integrations: [
    starlight({
      title: 'FTW Docs',
      description: 'Documentation for FTW — local-first home energy management. User guides, device setup, and agent-friendly Markdown reference.',
      defaultLocale: 'root',
      locales: {
        root: {
          label: 'English',
          lang: 'en',
        },
        sv: {
          label: 'Svenska',
          lang: 'sv',
        },
      },
      editLink: {
        baseUrl: 'https://github.com/srcfl/ftw-docs/edit/main/',
      },
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/srcfl/ftw-docs' },
        { icon: 'discord', label: 'Discord', href: 'https://ftw.energy/discord' },
      ],
      sidebar: [
        {
          label: 'Getting Started',
          translations: { sv: 'Kom igång' },
          items: [
            { label: 'Overview & Install', translations: { sv: 'Översikt & installation' }, slug: 'getting-started/install' },
            { label: 'Pairing the FTW App', translations: { sv: 'Parkoppla FTW-appen' }, slug: 'getting-started/pairing' },
            { label: 'Updating FTW', translations: { sv: 'Uppdatera FTW' }, slug: 'getting-started/updating' },
            { label: 'Home Assistant', translations: { sv: 'Home Assistant' }, slug: 'getting-started/home-assistant' },
          ],
        },
        {
          label: 'Devices & Setup Guides',
          translations: { sv: 'Enheter & konfigurationsguider' },
          items: [
            { label: 'Supported Devices Catalog', translations: { sv: 'Stödda enheter (katalog)' }, slug: 'devices/catalog' },
            { label: 'Modbus TCP General Guide', translations: { sv: 'Modbus TCP — allmän guide' }, slug: 'devices/modbus-tcp' },
            { label: 'Pixii', translations: { sv: 'Pixii' }, slug: 'devices/pixii' },
            { label: 'Growatt', translations: { sv: 'Growatt' }, slug: 'devices/growatt' },
            { label: 'NIBE (Local & myUplink)', translations: { sv: 'NIBE (lokal & myUplink)' }, slug: 'devices/nibe' },
            { label: 'SolarEdge', translations: { sv: 'SolarEdge' }, slug: 'devices/solaredge' },
            { label: 'Sungrow', translations: { sv: 'Sungrow' }, slug: 'devices/sungrow' },
            { label: 'Ferroamp', translations: { sv: 'Ferroamp' }, slug: 'devices/ferroamp' },
            { label: 'Fronius', translations: { sv: 'Fronius' }, slug: 'devices/fronius' },
            { label: 'Huawei', translations: { sv: 'Huawei' }, slug: 'devices/huawei' },
            { label: 'SMA', translations: { sv: 'SMA' }, slug: 'devices/sma' },
            { label: 'Solis', translations: { sv: 'Solis' }, slug: 'devices/solis' },
            { label: 'Deye', translations: { sv: 'Deye' }, slug: 'devices/deye' },
            { label: 'Victron Energy', translations: { sv: 'Victron Energy' }, slug: 'devices/victron' },
            { label: 'Zaptec', translations: { sv: 'Zaptec' }, slug: 'devices/zaptec' },
            { label: 'Easee', translations: { sv: 'Easee' }, slug: 'devices/easee' },
            { label: 'Sourceful Zap', translations: { sv: 'Sourceful Zap' }, slug: 'devices/sourceful-zap' },
          ],
        },
        {
          label: 'Troubleshooting & FAQ',
          translations: { sv: 'Felsökning & FAQ' },
          items: [
            { label: 'Troubleshooting & FAQ', translations: { sv: 'Felsökning & FAQ' }, slug: 'troubleshooting' },
          ],
        },
        {
          label: 'Contributing & AI Agents',
          translations: { sv: 'Bidra & AI-agenter' },
          items: [
            { label: 'For AI Agents & LLMs', translations: { sv: 'För AI-agenter & LLM:er' }, slug: 'contributing/agents' },
            { label: 'Contributing to FTW Docs', translations: { sv: 'Bidra till dokumentationen' }, slug: 'contributing/guide' },
          ],
        },
      ],
    }),
  ],
});
