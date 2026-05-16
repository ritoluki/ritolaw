const DOMAINS = [
  {
    name: 'Dân sự', count: '18.420 văn bản',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
  },
  {
    name: 'Hình sự', count: '9.812 văn bản',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3 7h18l-2 13H5z"/><path d="M8 7V4a4 4 0 0 1 8 0v3"/></svg>,
  },
  {
    name: 'Lao động', count: '14.205 văn bản',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>,
  },
  {
    name: 'Doanh nghiệp', count: '22.108 văn bản',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21h18M5 21V9l7-5 7 5v12"/><path d="M9 21v-6h6v6"/></svg>,
  },
  {
    name: 'Đất đai – Nhà ở', count: '19.840 văn bản',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/></svg>,
  },
  {
    name: 'Thuế – Phí', count: '16.530 văn bản',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>,
  },
  {
    name: 'Hôn nhân – Gia đình', count: '6.214 văn bản',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>,
  },
  {
    name: 'Hành chính', count: '25.401 văn bản',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 9h6v6H9z"/></svg>,
  },
  {
    name: 'Giao thông', count: '11.620 văn bản',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="6.5" cy="17.5" r="3.5"/><circle cx="17.5" cy="17.5" r="3.5"/><path d="M15 17.5h-5l-1.5-7h-3L4 5h4l1 2h9l-2 6"/></svg>,
  },
  {
    name: 'Sở hữu trí tuệ', count: '4.018 văn bản',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>,
  },
  {
    name: 'Bảo hiểm', count: '7.945 văn bản',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-12V5l-8-3-8 3v5c0 8 8 12 8 12z"/></svg>,
  },
  {
    name: 'Đầu tư', count: '8.327 văn bản',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M23 6l-9.5 9.5-5-5L1 18"/><polyline points="17 6 23 6 23 12"/></svg>,
  },
];

export default function LegalDomains() {
  return (
    <section className="section section--muted">
      <div className="container">
        <div className="row-head">
          <div>
            <span className="eyebrow" style={{ display: 'block', color: 'var(--brand)', fontWeight: 600, fontSize: 13, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>Tra cứu</span>
            <h2>Lĩnh vực pháp luật</h2>
            <p style={{ margin: '8px 0 0', color: 'var(--ink-2)' }}>Chọn một lĩnh vực để tra cứu văn bản, hoặc hỏi AI trực tiếp về lĩnh vực đó.</p>
          </div>
          <a className="link" href="#">Xem toàn bộ 28 lĩnh vực →</a>
        </div>

        <div className="domain-grid">
          {DOMAINS.map(({ name, count, icon }) => (
            <a key={name} className="domain" href="#">
              <span className="ico">{icon}</span>
              <span className="name">{name}</span>
              <span className="count">{count}</span>
              <span className="hover-cta">Hỏi AI →</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
