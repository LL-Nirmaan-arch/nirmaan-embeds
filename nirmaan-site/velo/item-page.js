// Page code: Import 1 (Item) - /communities/<slug>. Dataset id: #dynamicDataset
import wixDataNav from 'wix-data';
import wixLocNav from 'wix-location-frontend';
const show = (sel, on) => { try { on ? $w(sel).expand() : $w(sel).collapse(); } catch (e) {} };
// Hide optional blocks when the CMS field is empty: pull quote, gallery, website button.
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const apply = (item) => {
  if (!item) return;
  // Hero breadcrumb (#text58) and eyebrow (#text59), built from the item's fields.
  try {
    $w('#text58').html = '<p><a href="/communities">Communities</a> &nbsp;/&nbsp; <span class="cur">' + esc(item.communityName) + '</span></p>';
    $w('#text59').text = [item.classification, item.state].filter((x) => x && String(x).trim()).join(' · ');
  } catch (e) {}
  show('#box58', !!(item.pullQuote && String(item.pullQuote).trim()));
  show('#gallery1', Array.isArray(item.photoGallery) && item.photoGallery.length > 0);
  show('#button2', !!(item.communityWebsiteLink && String(item.communityWebsiteLink).trim()));
};
// Previous / Next buttons with community names (newest-first order, same as the dataset sort).
const setNav = async (item) => {
  try {
    if (!item || !item._id) return;
    const r = await wixDataNav.query('Import1').descending('_createdDate').limit(100).find();
    const l = r.items;
    const i = l.findIndex((x) => x._id === item._id);
    if (i < 0) return;
    const p = l[i - 1];
    const n = l[i + 1];
    if (p) { $w('#button3').label = 'Previous: ' + p.communityName; $w('#button3').expand(); } else { $w('#button3').collapse(); }
    if (n) { $w('#button1').label = 'Next: ' + n.communityName; $w('#button1').expand(); } else { $w('#button1').collapse(); }
  } catch (e) { console.log('navErr', String(e)); }
};
// Canvas styling hooks: classes styled in styles/global.css (block "NIRMAAN CANVAS"). Elements the editor could not
// tag natively get their class here (Wix Studio customClassList).
const CANVAS_CLASSES = {
  'nrm-label': ['#text54', '#text55', '#text56'],
  'nrm-value': ['#text51', '#text52', '#text53'],
  'nrm-glance-title': ['#text57'],
  'nrm-quote': ['#text50'],
  'nrm-body': ['#text46', '#text48'],
  'nrm-btn-green': ['#button2'],
  'nrm-nav': ['#button1', '#button3'],
  'nrm-crumb': ['#text58'],
  'nrm-eyebrow': ['#text59'],
};
const tagCanvasClasses = () => {
  // The breadcrumb/eyebrow were duplicated from the hero title, which carries nrm-hero-title natively.
  ['#text58', '#text59'].forEach((sel) => { try { $w(sel).customClassList.remove('nrm-hero-title'); } catch (e) {} });
  Object.keys(CANVAS_CLASSES).forEach((cls) => {
    CANVAS_CLASSES[cls].forEach((sel) => { try { $w(sel).customClassList.add(cls); } catch (e) {} });
  });
};
$w.onReady(() => {
  tagCanvasClasses();
  // The donate/CTA band is an HTML embed (same as Home): it posts {type:'nav',href}; embeds cannot navigate the parent themselves.
  try {
    $w('HtmlComponent').forEach((h) => {
      h.onMessage((e) => {
        const d = e.data;
        if (d && d.type === 'nav' && d.href) { wixLocNav.to(d.href); }
      });
    });
  } catch (err) { console.log('navErr', String(err)); }
  const ds = $w('#dynamicDataset');
  ds.onReady(() => { apply(ds.getCurrentItem()); setNav(ds.getCurrentItem()); });
  ds.onCurrentIndexChanged(() => { apply(ds.getCurrentItem()); setNav(ds.getCurrentItem()); });
});
