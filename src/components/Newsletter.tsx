import { useState } from 'react';

const TOPICS = ['Lao động', 'Thuế', 'Đất đai', 'Doanh nghiệp', 'Hôn nhân – Gia đình', 'Giao thông', 'Bảo hiểm', 'Hành chính'];

export default function Newsletter() {
  const [selected, setSelected] = useState(new Set(['Lao động', 'Thuế']));
  const [email, setEmail] = useState('');

  const toggle = (topic: string) => {
    setSelected(prev => {
      const next = new Set(prev);
      next.has(topic) ? next.delete(topic) : next.add(topic);
      return next;
    });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert('Đã đăng ký (demo).');
  };

  return (
    <section className="section newsletter">
      <div className="container">
        <div className="newsletter-inner">
          <span className="eyebrow" style={{ display: 'inline-block', color: 'var(--brand)', fontWeight: 600, fontSize: 13, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 12 }}>Bản tin tuần</span>
          <h2>Cập nhật pháp luật mỗi tuần, do AI tổng hợp</h2>
          <p className="lede">Tóm tắt văn bản mới, án lệ nổi bật và phân tích thay đổi quan trọng — gói gọn trong 5 phút đọc, gửi đến hộp thư của bạn mỗi sáng thứ Hai.</p>

          <form className="newsletter-form" onSubmit={handleSubmit}>
            <span className="label">
              Bạn quan tâm lĩnh vực nào?{' '}
              <span style={{ fontWeight: 400, color: 'var(--ink-3)' }}>(chọn nhiều)</span>
            </span>
            <div className="topic-list">
              {TOPICS.map((topic) => (
                <label key={topic}>
                  <input
                    type="checkbox"
                    checked={selected.has(topic)}
                    onChange={() => toggle(topic)}
                  />
                  {topic}
                </label>
              ))}
            </div>

            <label className="label" htmlFor="nl-email">Địa chỉ email</label>
            <div className="email-row">
              <input
                id="nl-email"
                type="email"
                placeholder="ban@email.vn"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button className="btn btn--primary btn--lg" type="submit">Đăng ký miễn phí</button>
            </div>
            <p style={{ marginTop: 12, fontSize: 13, color: 'var(--ink-3)' }}>
              Chúng tôi tôn trọng quyền riêng tư — không spam, có thể hủy bất cứ lúc nào.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
