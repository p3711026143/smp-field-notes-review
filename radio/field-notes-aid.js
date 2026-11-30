/* Field notes and resources (review link): the hand signals job aid (user, 30 Nov 2026: 'add the job aid also to the
   field notes and resources lesson'). A button under 'How to report' and first in 'All job aids' opens the animated
   job aid (radio/hand-signals-job-aid.html) in a pop-up; every Download in it gives the PDF. */
(() => {
  const lang = () => (document.documentElement.lang || 'en').startsWith('ar') ? 'ar' : 'en';
  /* wording already in the lessons: the job aid's title in the Job aids panel, and Close */
  const T = { open: { en: 'Hand signals job aid', ar: 'إشارات اليد' }, close: { en: 'Close', ar: 'إغلاق' } };
  const t = k => T[k][lang()] || T[k].en;
  const mk = (tag, cls) => { const e = document.createElement(tag); if (cls) e.className = cls; return e; };

  const css = mk('style');
  css.textContent = `
  .hsa{display:flex;align-items:center;gap:12px;width:100%;box-sizing:border-box;margin:10px 0 8px;padding:8px 12px;min-height:52px;text-align:start;font:inherit;font-weight:700;font-size:15px;color:inherit;background:var(--surface,#fff);border:2px solid var(--orange,#b45309);border-radius:4px;cursor:pointer}
  .hsa img{width:104px;height:auto;border-radius:10px;flex:none}
  .hsa:focus-visible{outline:3px solid #b45309;outline-offset:2px}
  dialog.hsa-dlg{width:min(900px,96vw);height:min(92vh,1100px);max-width:none;max-height:none;padding:0;border:0;border-radius:14px;overflow:hidden;background:#fff}
  dialog.hsa-dlg[open]{display:flex;flex-direction:column}
  dialog.hsa-dlg::backdrop{background:rgba(0,0,0,.6)}
  .hsa-head{display:flex;align-items:center;justify-content:space-between;gap:1rem;padding:.55rem .9rem;background:#0C272D;color:#fff;font:600 1rem system-ui,sans-serif}
  .hsa-head button{font:inherit;padding:.35rem 1rem;border:1px solid #fff;border-radius:8px;background:transparent;color:#fff;cursor:pointer}
  dialog.hsa-dlg iframe{flex:1;width:100%;border:0;background:#fff}
  @media print{.hsa{display:none!important}}`;
  document.head.appendChild(css);

  const open = () => {
    const dlg = mk('dialog', 'hsa-dlg'); dlg.setAttribute('aria-label', t('open')); dlg.dir = lang() === 'ar' ? 'rtl' : 'ltr';
    const head = mk('div', 'hsa-head'); const h = mk('span'); h.textContent = t('open');
    const x = mk('button'); x.type = 'button'; x.textContent = t('close'); x.onclick = () => dlg.close();
    head.append(h, x);
    const f = mk('iframe'); f.src = 'radio/hand-signals-job-aid.html'; f.title = t('open');
    f.addEventListener('load', () => { try { f.contentDocument.addEventListener('click', e => {
      const l = e.target.closest && e.target.closest('a[download]'); const pdf = f.contentDocument.querySelector('a[download$=".pdf"]');
      if (l && pdf && l !== pdf) { l.href = pdf.href; l.download = pdf.download; }
    }, true); } catch (err) {} });
    dlg.append(head, f);
    dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener('close', () => dlg.remove());
    document.body.appendChild(dlg); dlg.showModal(); x.focus();
  };

  const button = () => {
    const b = mk('button', 'hsa'); b.type = 'button'; b.setAttribute('aria-haspopup', 'dialog');
    const i = mk('img'); i.src = 'radio/hand-signals-icon.png'; i.alt = '';
    const s = mk('span'); s.textContent = t('open');
    b.append(i, s); b.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); open(); });
    return b;
  };
  const put = () => {
    const rep = document.getElementById('sec-report');
    if (rep && !rep.querySelector('.hsa')) rep.appendChild(button());
    const all = document.getElementById('allbody');
    if (all && !all.querySelector('.hsa')) all.insertAdjacentElement('afterbegin', button());
  };
  let due = 0;
  const later = () => { if (!due) due = setTimeout(() => { due = 0; put(); }, 120); };
  const start = () => { put(); new MutationObserver(later).observe(document.body, { childList: true, subtree: true }); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
