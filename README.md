# Control Centre

The front door for the Van Finance business suite: the Marketing CRM and the main CRM side by side on one screen, plus shortcuts to everything else.

It does not connect to Supabase, OneDrive, stock sync, posting flows or any other app internals. Each CRM runs in its own half exactly as it does in its own tab.

## Split screen

- **Both CRMs** shows the two together, side by side or one above the other. Drag the bar between them to change the size; double-click it for half and half. **Swap over** changes which comes first. The browser remembers the choice.
- **Full size** gives one CRM the whole screen without closing the other. **Own tab** opens it in a normal tab.
- **Shortcuts** lists every page. CRM pages open in their half, everything else opens in a new tab.
- On a phone the two CRMs take turns. Both stay open.
- The CRMs open one after the other, because they share one small database.
- Browsers keep a separate sign-in for a page shown inside another one, so each CRM asks for its sign-in once in here.
- The lender autofill and Facebook helper extensions only run in a normal tab. Use **Own tab** for those jobs.

"Control Centre" pressed inside a CRM sends the message `control-centre:shortcuts`, which shows the shortcuts and leaves both CRMs as they were.

## Local setup

```bash
npm install
npm run dev
```

## Environment variables

```text
VITE_MAIN_CRM_URL=https://crm-roan-rho.vercel.app
VITE_MARKETING_CRM_URL=https://marketing-crm-six.vercel.app
VITE_WORK_DOCUMENTS_HUB_URL=https://work-documents-hub.vercel.app
VITE_IMAGE_SUITE_URL=https://vehicle-image-suite.vercel.app
VITE_CONTROL_CENTRE_URL=https://control-centre-navy.vercel.app
```

If a URL is blank, the matching shortcut card is shown as Coming soon.

## Validation

```bash
npm run lint
npm run build
```
