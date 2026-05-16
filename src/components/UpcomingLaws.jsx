const ITEMS = [
  {
    day: '15/05',
    my: '2026 · còn 2 ngày',
    ref: 'Nghị định 24/2026/NĐ-CP',
    title: 'Quy định mới về xử phạt vi phạm hành chính trong lĩnh vực giao thông đường bộ',
    desc: 'Tăng mức phạt 12 lỗi vi phạm phổ biến, bổ sung quy định trừ điểm Giấy phép lái xe.',
    imminent: true,
  },
  {
    day: '01/06',
    my: '2026 · còn 19 ngày',
    ref: 'Thông tư 04/2026/TT-BTC',
    title: 'Hướng dẫn báo cáo tài chính doanh nghiệp vừa và nhỏ',
    desc: 'Đơn giản hóa biểu mẫu, áp dụng nộp điện tử bắt buộc trên Cổng thông tin Tổng cục Thuế.',
    imminent: false,
  },
  {
    day: '10/06',
    my: '2026 · còn 28 ngày',
    ref: 'Luật số 18/2025/QH15',
    title: 'Luật Bảo vệ dữ liệu cá nhân',
    desc: 'Quyền của chủ thể dữ liệu, nghĩa vụ của bên xử lý dữ liệu, chế tài xử phạt vi phạm.',
    imminent: false,
  },
  {
    day: '15/06',
    my: '2026 · còn 33 ngày',
    ref: 'Nghị định 31/2026/NĐ-CP',
    title: 'Quy định chi tiết về cấp Giấy chứng nhận quyền sử dụng đất điện tử',
    desc: 'Triển khai trên toàn quốc, người dân có thể tra cứu và xác thực qua VNeID.',
    imminent: false,
  },
  {
    day: '01/07',
    my: '2026 · còn 49 ngày',
    ref: 'Luật số 20/2025/QH15',
    title: 'Luật Bảo hiểm xã hội (sửa đổi)',
    desc: 'Điều chỉnh tuổi nghỉ hưu, mức đóng, đối tượng tham gia BHXH bắt buộc, quy định rút BHXH một lần.',
    imminent: false,
  },
];

export default function UpcomingLaws() {
  return (
    <section className="section section--muted">
      <div className="container">
        <div className="row-head">
          <div>
            <span className="eyebrow" style={{ display: 'block', color: 'var(--brand)', fontWeight: 600, fontSize: 13, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>Sắp có hiệu lực</span>
            <h2>Văn bản sắp có hiệu lực trong 30 ngày tới</h2>
          </div>
          <a className="link" href="#">Đăng ký nhận thông báo →</a>
        </div>

        <div className="timeline">
          {ITEMS.map(({ day, my, ref, title, desc, imminent }) => (
            <article key={ref} className={`tl-item${imminent ? ' imminent' : ''}`}>
              <div className="tl-date">
                <span className="day">{day}</span>
                <span className="my">{my}</span>
              </div>
              <div className="tl-body">
                <span className="ref">{ref}</span>
                <h4>{title}</h4>
                <p>{desc}</p>
              </div>
              <div className="tl-actions">
                <a className="btn btn--ghost btn--sm" href="#">Xem chi tiết</a>
                <button className="btn btn--ghost btn--sm" type="button">★ AI tóm tắt</button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
