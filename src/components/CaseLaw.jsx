const CASES = [
  {
    id: 'Án lệ 67/2026',
    field: 'Hôn nhân – Gia đình',
    title: 'Quyền nuôi con khi cha mẹ có thu nhập chênh lệch lớn nhưng người có thu nhập thấp hơn trực tiếp chăm sóc',
    desc: 'Tòa án xác định thu nhập không phải tiêu chí duy nhất để quyết định quyền nuôi con — yếu tố thời gian thực tế chăm sóc và môi trường ổn định được ưu tiên.',
    date: 'Ban hành: 03/04/2026 · Áp dụng từ: 01/05/2026',
  },
  {
    id: 'Án lệ 66/2026',
    field: 'Đất đai',
    title: 'Hiệu lực của hợp đồng chuyển nhượng quyền sử dụng đất không có công chứng trước thời điểm Luật Đất đai 2024 có hiệu lực',
    desc: 'Hợp đồng vẫn có hiệu lực nếu các bên đã thực hiện ít nhất 2/3 nghĩa vụ và có chứng cứ về thỏa thuận, không vi phạm điều cấm.',
    date: 'Ban hành: 18/03/2026 · Áp dụng từ: 15/04/2026',
  },
  {
    id: 'Án lệ 65/2026',
    field: 'Lao động',
    title: 'Đơn phương chấm dứt hợp đồng lao động do tái cơ cấu — nghĩa vụ chứng minh thuộc về người sử dụng lao động',
    desc: 'Doanh nghiệp phải chứng minh được phương án tái cơ cấu cụ thể, đã trao đổi với tổ chức đại diện người lao động, và đã tìm cơ hội việc làm khác cho người lao động.',
    date: 'Ban hành: 22/02/2026 · Áp dụng từ: 01/04/2026',
  },
  {
    id: 'Án lệ 64/2026',
    field: 'Dân sự',
    title: 'Bồi thường thiệt hại do tài khoản mạng xã hội bị xâm phạm — xác định thiệt hại tinh thần',
    desc: 'Mức bồi thường thiệt hại tinh thần được căn cứ vào mức độ lan truyền, hậu quả thực tế và thái độ của người vi phạm khi được yêu cầu khắc phục.',
    date: 'Ban hành: 12/01/2026 · Áp dụng từ: 01/03/2026',
  },
  {
    id: 'Án lệ 63/2025',
    field: 'Doanh nghiệp',
    title: 'Trách nhiệm liên đới của thành viên góp vốn trong công ty TNHH khi công ty mất khả năng thanh toán',
    desc: 'Thành viên chưa góp đủ vốn cam kết phải chịu trách nhiệm bằng tài sản riêng tương ứng với phần vốn chưa góp.',
    date: 'Ban hành: 28/11/2025 · Áp dụng từ: 01/01/2026',
  },
];

export default function CaseLaw() {
  return (
    <section className="section section--muted">
      <div className="container">
        <div className="row-head">
          <div>
            <span className="eyebrow" style={{ display: 'block', color: 'var(--brand)', fontWeight: 600, fontSize: 13, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>Án lệ</span>
            <h2>Án lệ và bản án nổi bật</h2>
          </div>
          <a className="link" href="#">Xem toàn bộ 76 án lệ →</a>
        </div>

        <div className="cases">
          {CASES.map(({ id, field, title, desc, date }) => (
            <article key={id} className="case-row">
              <div className="num">
                {id}
                <small>{field}</small>
              </div>
              <div>
                <h4>{title}</h4>
                <p>{desc}</p>
                <div className="date">{date}</div>
              </div>
              <div className="actions">
                <button className="btn btn--ghost btn--sm" type="button">★ AI tóm tắt</button>
                <a className="btn btn--ghost btn--sm" href="#">Xem chi tiết</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
