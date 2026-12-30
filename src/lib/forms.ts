/** Shared validation and submit for the quote and contact forms. */
type Control = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

function problem(c: Control): string {
  const v = c.value.trim();
  if (c.required && !v) return c.dataset.missing || 'Please fill this in.';
  if (v && c.type === 'email' && !/^\S+@\S+\.\S+$/.test(v)) return 'That email does not look complete.';
  if (v && c.type === 'tel' && v.replace(/\D/g, '').length < 10) return 'Please include the area code.';
  return '';
}
function show(c: Control, text: string) {
  const el = document.getElementById(c.id + '-error');
  c.setAttribute('aria-invalid', String(Boolean(text)));
  if (el) { el.textContent = text; el.hidden = !text; }
}

export function wireForm(form: HTMLFormElement, opts: { files?: () => File[]; done: (data: FormData) => void }) {
  form.noValidate = true;
  const controls = () => [...form.querySelectorAll<Control>('input[id], select[id], textarea[id]')].filter((c) => c.type !== 'file' && c.type !== 'radio');
  form.addEventListener('focusout', (e) => {
    const c = e.target as Control;
    if (c.getAttribute('aria-invalid') === 'true' || (c.id && c.value)) if (controls().includes(c)) show(c, problem(c));
  });
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const bad = controls().filter((c) => { const p = problem(c); show(c, p); return p; });
    if (bad[0]) { bad[0].focus(); return; }

    const data = new FormData(form);
    if (data.get('company_site')) return; // honeypot: only bots fill this in
    data.delete('company_site');
    for (const f of opts.files?.() ?? []) data.append('attachments', f);

    const status = form.querySelector<HTMLElement>('[data-status]')!;
    const button = form.querySelector<HTMLButtonElement>('[type=submit]')!;
    status.hidden = true;
    if (form.dataset.demo === 'true') { opts.done(data); return; }
    button.disabled = true;
    try {
      const r = await fetch(form.dataset.endpoint!, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
      if (!r.ok) throw new Error(String(r.status));
      opts.done(data);
    } catch {
      status.textContent = 'That did not go through. Please try again, or call us instead.';
      status.hidden = false;
    } finally { button.disabled = false; }
  });
}

/** Swap a sent form for its thank-you panel and bring the panel into view. */
export function showDone(form: HTMLFormElement, panel: HTMLElement) {
  form.hidden = true;
  panel.hidden = false;
  panel.focus({ preventScroll: true });
  panel.scrollIntoView({ block: 'start', behavior: 'instant' });
}
