const TOOLS = [
  {
    title: 'Tính thuế thu nhập cá nhân',
    desc: 'Nhập thu nhập, AI tính thuế và gợi ý cách tối ưu hóa hợp pháp theo Luật mới nhất.',
    aiPill: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="2" width="16" height="20" rx="2" />
        <path d="M8 6h8M8 10h8M8 14h4M14 18h2" />
      </svg>
    ),
  },
  {
    title: 'Tính lương – BHXH',
    desc: 'Quy đổi lương gross/net, tính bảo hiểm xã hội, bảo hiểm y tế, bảo hiểm thất nghiệp.',
    aiPill: false,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" /><path d="M12 2 2 7l10 5 10-5z" />
      </svg>
    ),
  },
  {
    title: 'Tra cứu mức phạt giao thông',
    desc: 'Tìm theo lỗi hoặc theo phương tiện — luôn cập nhật theo Nghị định mới nhất.',
    aiPill: false,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" /><path d="M12 8v4l3 3" />
      </svg>
    ),
  },
  {
    title: 'So sánh văn bản pháp luật',
    desc: 'Chọn 2 văn bản, AI tóm tắt khác biệt: thêm – sửa – bãi bỏ điều khoản nào.',
    aiPill: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <path d="M14 2v6h6" /><path d="M9 13h6M9 17h4" />
      </svg>
    ),
  },
];

export default function Tools() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Công cụ</span>
          <h2>Công cụ pháp lý có AI hỗ trợ</h2>
          <p>Tính toán, tra cứu và so sánh — kết quả được AI giải thích kèm dẫn nguồn để bạn yên tâm sử dụng.</p>
        </div>

        <div className="tools-grid">
          {TOOLS.map(({ title, desc, aiPill, icon }) => (
            <article key={title} className="tool">
              <div className="ico" aria-hidden="true">{icon}</div>
              {aiPill && <span className="ai-pill">★ Có AI gợi ý</span>}
              <h4>{title}</h4>
              <p>{desc}</p>
              <a className="btn btn--ghost btn--sm" href="#">Mở công cụ →</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
