const CheckIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const PLANS = [
  {
    name: 'Miễn phí',
    price: '0 đ',
    period: '/ tháng',
    desc: 'Đủ cho người dân tra cứu thông tin pháp luật hằng ngày.',
    features: [
      '10 câu hỏi AI mỗi ngày',
      'Tra cứu toàn bộ kho văn bản',
      'Tin tức & cảnh báo văn bản mới',
      '4 công cụ tính toán cơ bản',
    ],
    cta: 'Bắt đầu miễn phí',
    ctaClass: 'btn--ghost',
    featured: false,
  },
  {
    name: 'Pro',
    price: '99.000 đ',
    period: '/ tháng',
    desc: 'Cho người dùng thường xuyên — luật sư, kế toán, sinh viên luật, chủ doanh nghiệp nhỏ.',
    features: [
      'Không giới hạn câu hỏi AI',
      'Phân tích hợp đồng PDF / Word',
      'Soạn thảo 80+ mẫu đơn từ',
      'Câu trả lời từ luật sư (5 câu/tháng)',
      'Lưu lịch sử & trích dẫn không giới hạn',
    ],
    cta: 'Dùng thử 7 ngày miễn phí',
    ctaClass: 'btn--primary',
    featured: true,
    ribbon: 'Phổ biến nhất',
  },
  {
    name: 'Doanh nghiệp',
    price: 'Liên hệ',
    period: '',
    desc: 'Cho công ty luật, phòng pháp chế, cơ quan – cần tích hợp và bảo mật riêng.',
    features: [
      'API tích hợp vào hệ thống nội bộ',
      'Triển khai trên máy chủ riêng (on-prem)',
      'Đào tạo AI trên kho văn bản nội bộ',
      'Quản lý tài khoản tập trung',
      'Hỗ trợ kỹ thuật riêng 24/7',
    ],
    cta: 'Liên hệ tư vấn',
    ctaClass: 'btn--ghost',
    featured: false,
  },
];

export default function Pricing() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head" style={{ textAlign: 'center', marginLeft: 'auto', marginRight: 'auto' }}>
          <span className="eyebrow">Gói dịch vụ</span>
          <h2>Chọn gói phù hợp với nhu cầu của bạn</h2>
          <p>Người dùng cá nhân tra cứu cơ bản — miễn phí mãi mãi. Pro cho người dùng thường xuyên. Doanh nghiệp cho tổ chức cần API tích hợp.</p>
        </div>

        <div className="pricing-grid">
          {PLANS.map(({ name, price, period, desc, features, cta, ctaClass, featured, ribbon }) => (
            <article key={name} className={`price-card${featured ? ' featured' : ''}`}>
              {ribbon && <span className="ribbon">{ribbon}</span>}
              <span className="tier">{name}</span>
              <div>
                <div className="price">{price}{period && <small>{period}</small>}</div>
                <p className="desc">{desc}</p>
              </div>
              <ul>
                {features.map((f) => (
                  <li key={f}><CheckIcon />{f}</li>
                ))}
              </ul>
              <a className={`btn ${ctaClass} btn--block`} href="#">{cta}</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
