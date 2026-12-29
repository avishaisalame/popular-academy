import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { useLang } from '../context/LangContext';

export default function ApplicationForm({ extended = false }) {
  const { t } = useLang();
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    experience: '',
    portfolio: '',
    note: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <section className="apply-editorial-wrapper" id="apply">
      <div className="apply-frame">
        <img
          src="/images/bw-application.jpg"
          alt="Wedding couple dancing in classic black and white"
          className="apply-bg-photo"
        />
        <div className="apply-scrim" />

        <div className="apply-headline-block">
          <h2 className="apply-headline">{t.apply.headline}</h2>
        </div>

        {submitted ? (
          <div
            style={{
              position: 'relative',
              zIndex: 2,
              maxWidth: 520,
              padding: '36px 32px',
              background: 'rgba(12, 12, 12, 0.78)',
              border: '1px solid rgba(216, 197, 163, 0.45)',
              backdropFilter: 'blur(8px)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
              <Check size={22} color="#d8c5a3" />
              <h3 style={{ fontSize: '1.5rem', fontWeight: 500, letterSpacing: '-0.03em' }}>
                {t.apply.submittedTitle}
              </h3>
            </div>
            <p style={{ color: 'rgba(255,255,255,0.82)', lineHeight: 1.65, marginBottom: 24 }}>
              {t.apply.submittedBody}
            </p>
            <button
              type="button"
              className="btn-editorial ghost-light"
              onClick={() => {
                setSubmitted(false);
                setForm({ fullName: '', phone: '', experience: '', portfolio: '', note: '' });
              }}
            >
              {t.apply.reset}
            </button>
          </div>
        ) : (
          <form className="apply-form-grid" onSubmit={handleSubmit}>
            <label className="underline-field">
              <span className="underline-label">{t.apply.fullName}</span>
              <input
                type="text"
                required
                className="underline-input"
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                placeholder="—"
              />
            </label>

            <label className="underline-field">
              <span className="underline-label">{t.apply.phone}</span>
              <input
                type="tel"
                required
                className="underline-input"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="050-000-0000"
              />
            </label>

            <label className="underline-field">
              <span className="underline-label">{t.apply.experience}</span>
              <input
                type="text"
                className="underline-input"
                value={form.experience}
                onChange={(e) => setForm({ ...form, experience: e.target.value })}
                placeholder="e.g. 2 years"
              />
            </label>

            <label className="underline-field">
              <span className="underline-label">{t.apply.portfolio}</span>
              <input
                type="text"
                className="underline-input"
                value={form.portfolio}
                onChange={(e) => setForm({ ...form, portfolio: e.target.value })}
                placeholder="https:// or @handle"
              />
            </label>

            {extended && (
              <label className="underline-field">
                <span className="underline-label">{t.apply.note}</span>
                <input
                  type="text"
                  className="underline-input"
                  value={form.note}
                  onChange={(e) => setForm({ ...form, note: e.target.value })}
                  placeholder="—"
                />
              </label>
            )}

            <div style={{ paddingTop: 14 }}>
              <button type="submit" className="btn-editorial light">
                <span>{t.apply.submit}</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </form>
        )}

        <div className="apply-bottom-meta">
          <div className="apply-contact-col">
            <strong style={{ color: '#fff', marginBottom: 6 }}>{t.apply.brand}</strong>
            <span>EMAIL — academy@popular.co.il</span>
            <span>WHATSAPP — +972 50-000-0000</span>
            <span>INSTAGRAM — @popular.academy</span>
            <span>TEL AVIV, ISRAEL</span>
          </div>
          <div className="brand-swatches" aria-hidden="true">
            <span className="swatch-quarter sand" style={{ width: 32, height: 32 }} />
            <span className="swatch-quarter charcoal" style={{ width: 32, height: 32 }} />
          </div>
        </div>
      </div>

      <div className="apply-footer-date">{t.apply.date}</div>
    </section>
  );
}
