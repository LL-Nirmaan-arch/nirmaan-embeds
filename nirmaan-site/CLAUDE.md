# Nirmaan website (Wix Studio) - working notes

- Site: "IT_Work_Ver", site ID d51d3c98-3aef-43d7-9d51-6455a1bb2933. Live: https://5297706.wixstudio.com/itnrm
- Editor: https://5297706-itnrm.editor.wix.com/studio/0e7a5408-cc83-49f6-a41a-c96c095dd58f?metaSiteId=d51d3c98-3aef-43d7-9d51-6455a1bb2933
- RULE: never publish and never change the domain without asking the owner first. Ask again for every publish.
- Do not create a new site. Edit this one.
- Canvas design reference: https://claude.ai/artifact/YavGBqw9iqA8X95gb9qxMY

## Design tokens
navy #123B78, navy-dark #0D2A57, green #4AA54E, green-dark #357A39, green-light #E9F5EA, gold #E0A23D, ink #1E2430, paper #FAFAFB, text-soft #5C5F66, border #E6E6EA. Fonts: Plus Jakarta Sans (headings), Inter (body).

## Architecture
- CMS collection "Communities" (id `Import1`). Fields: communityName, slug, region, state, classification, shortWriteup (rich text/HTML), shortTextmaincommunitiespage, Fullwriteup, pullQuote, heroSectionImage, communitiesImage, map, photoGallery, communityWebsiteLink. Only published items are listed; drafts are not.
- Dynamic list page /communities = one HTML embed (#html18) fed by `/_functions/communities` (velo/backend-http-functions.js; cached 120s, max 100 items). State filter chips are built from the data. New CMS items appear automatically.
- Dynamic item page "Import 1 (Item)" /communities/<slug>: native elements bound to the dataset + velo/item-page.js.
- Main menu "Communities" links to the dynamic list page ("Communities (Dynamic)"); its dropdown is a hand-made list of 7 community items (not dynamic).
- Home page sections are HTML embeds (embeds/home-*.html).

## Hard-won rules
- HTML embeds are sandboxed WITHOUT top-navigation: `<a target=_top>` does nothing. Pattern used instead: embed does `parent.postMessage({...},'*')`; the page's Velo code does `$w('#htmlId').onMessage(...)` and `wixLocationFrontend.to(...)`. See embeds + velo/*.js.
- The HTTP function is live only after publish.
- Wix editor is very laggy: pasting big code by typing can freeze it. Paste embeds by hand (Enter/Edit Code -> Code -> paste -> Apply/Update) and confirm the toolbar says "Edit Code". Editor can show an empty embed if the paste did not save.
- Only one editor tab at a time (two editors overwrite each other).
- After a CMS read, strip HTML from rich-text fields before showing them in embeds.

## Canvas styling of the item page (global CSS + classes)
- Wix rewrites every `#id`, `.class` and `[id=...]` selector in styles/global.css (adds a `wixui-` prefix), so DOM ids like `#comp-xxxx` never match. Only CUSTOM CLASSES work: add them in the editor (Code panel > CSS Classes tab) or in Velo with `$w('#textNN').customClassList.add('nrm-...')` (see velo/item-page.js `CANVAS_CLASSES`).
- The block "NIRMAAN CANVAS" at the end of styles/global.css styles the `nrm-*` classes (fonts, sizes, colours, radii; `!important` needed). `@import` for fonts is stripped: use fonts added in the Wix font picker and reference their Wix family stack (Plus Jakarta Sans = `wfont_53db76_458b1740a97e4bac82925cf48c374467, wf_458b1740a97e4bac82925cf48, orig_plus_jakarta_sans_bold`; Inter = `inter`). Plus Jakarta Sans only exists as Bold in Wix. The font only loads on a page where some element uses it natively (hero title #text45 is set to it).
- Native classes set so far: `nrm-hero-title` (#text45), `nrm-h2` (#text47), `nrm-sub` (#text49), `nrm-value` (#text53). Everything else is tagged by Velo at runtime.
- Item page element ids: text45 hero title, text47 name, text49 region subtitle, text50 pull quote (box58), text46 lead paragraph, text48 long write-up, text57 "At a glance", labels text54/55/56, values text51/52/53, button2 Visit website, button1 Next, button3 Previous, gallery1.
- Hero: section17 height follows its overlay container box54 (set box54 H, then its Y back to 0; the section itself is locked). Hero is 460 tall. text58 is the breadcrumb and text59 the eyebrow (both duplicated from the hero title, set to Paragraph style, filled by Velo in `apply()`; Velo removes the inherited `nrm-hero-title` class from them).
- The donate band on the item page is the Home CTA section copied from Home (ctrl+c on the section, ctrl+v on the item page); it is the same embed as embeds/home-cta.html. Do not rebuild it natively. Its links reach the parent through the `HtmlComponent` onMessage handler in velo/item-page.js (same as Home).
- Copying between pages works for whole sections; deleting an element is safe only after the breadcrumb shows the right id (double-click enters text edit, Escape leaves it).
- Editor automation gotchas: never type a class name unless the breadcrumb shows the right element (a stray `nrm-value` landed on the Page and had to be removed); the first click on a Layers row after opening the panel is ignored; the code-panel expand icon is at the right of the bottom bar (not "Code in Wix IDE", which opens a new tab).

## Status and open items
- Current state and customer change requests: ../../PROJECT_STATUS.md
- Task list: ../../OPEN_ITEMS.md
