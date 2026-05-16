import { useState } from 'react';

const TABS = [
  { label: 'Tất cả', count: 142 },
  { label: 'Văn bản mới', count: 47 },
  { label: 'Sắp có hiệu lực', count: 19 },
  { label: 'Hết hiệu lực', count: 8 },
  { label: 'Sửa đổi, bổ sung', count: 23 },
];

const SIDE_NEWS = [
  { tag: 'Thuế', title: 'Nghị định 18/2026 hướng dẫn Luật Thuế GTGT — áp dụng từ tháng 6', date: '11/05/2026' },
  { tag: 'Giao thông', title: 'Tăng mức phạt 12 lỗi vi phạm giao thông phổ biến từ 15/05', date: '10/05/2026' },
  { tag: 'Đất đai', title: 'Hướng dẫn cấp Giấy chứng nhận quyền sử dụng đất điện tử trên toàn quốc', date: '09/05/2026' },
  { tag: 'Doanh nghiệp', title: 'Thông tư 04/2026 về báo cáo tài chính doanh nghiệp vừa và nhỏ', date: '08/05/2026' },
];

const StarIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2L12 2z" />
  </svg>
);

export default function News() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section className="section">
      <div className="container">
        <div className="row-head">
          <div>
            <span className="eyebrow" style={{ display: 'block', color: 'var(--brand)', fontWeight: 600, fontSize: 13, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>Cập nhật</span>
            <h2>Tin tức pháp luật mới nhất</h2>
          </div>
          <a className="link" href="#">Xem tất cả tin tức →</a>
        </div>

        <div className="tabs" role="tablist">
          {TABS.map((tab, i) => (
            <button
              key={tab.label}
              type="button"
              className={activeTab === i ? 'is-active' : ''}
              onClick={() => setActiveTab(i)}
            >
              {tab.label} <span className="count">{tab.count}</span>
            </button>
          ))}
        </div>

        <div className="news-grid">
          <article className="news-main">
            <div className="thumb">[ ảnh minh họa — phiên họp Quốc hội ]</div>
            <div className="body">
              <span className="tag">Văn bản mới · Lao động</span>
              <h3>
                <a href="#">Quốc hội thông qua Luật Bảo hiểm xã hội (sửa đổi) — 7 điểm thay đổi quan trọng có hiệu lực từ 01/07/2026</a>
              </h3>
              <p className="summary">
                Tuổi nghỉ hưu, mức đóng, đối tượng tham gia bảo hiểm xã hội bắt buộc và quy định về rút BHXH một lần đều được điều chỉnh đáng kể. Người lao động cần lưu ý.
              </p>
              <div className="news-meta">
                <span>12/05/2026 · 8 phút đọc</span>
                <button className="ask-ai" type="button">
                  <StarIcon />
                  Hỏi AI về tin này
                </button>
              </div>
            </div>
          </article>

          <div className="news-side">
            {SIDE_NEWS.map(({ tag, title, date }) => (
              <article key={title}>
                <div className="thumb-sm" />
                <div>
                  <span className="tag">{tag}</span>
                  <h4><a href="#">{title}</a></h4>
                  <div className="meta-row">
                    <span>{date}</span>
                    <button className="ask-ai" type="button">Hỏi AI</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
