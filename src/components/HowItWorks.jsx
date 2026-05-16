const STEPS = [
  {
    num: 'BƯỚC 01',
    title: 'Bạn đặt câu hỏi',
    desc: 'Dùng ngôn ngữ tự nhiên hằng ngày — không cần biết số điều, số nghị định.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
  },
  {
    num: 'BƯỚC 02',
    title: 'AI tra cứu',
    desc: 'Truy xuất kho 200.000+ văn bản pháp luật chính thống — luật, nghị định, thông tư, án lệ.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" />
      </svg>
    ),
  },
  {
    num: 'BƯỚC 03',
    title: 'AI tổng hợp & trích nguồn',
    desc: 'Trả lời ngắn gọn dễ hiểu, kèm điều/khoản cụ thể và đường dẫn đến văn bản gốc.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <path d="M14 2v6h6" />
      </svg>
    ),
  },
  {
    num: 'BƯỚC 04',
    title: 'Bạn đối chiếu',
    desc: 'Mở văn bản gốc song song để kiểm tra — hoặc đặt câu hỏi tiếp tục để đào sâu.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="m9 12 2 2 4-4" /><circle cx="12" cy="12" r="10" />
      </svg>
    ),
  },
];

export default function HowItWorks() {
  return (
    <section className="section section--muted">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Cách hoạt động</span>
          <h2>Bốn bước từ câu hỏi đến câu trả lời có nguồn</h2>
          <p>Mọi câu trả lời đều có thể đối chiếu trực tiếp với văn bản pháp luật chính thống. Không có "AI nói vậy thì biết vậy".</p>
        </div>

        <ol className="steps">
          {STEPS.map((s) => (
            <li key={s.num} className="step">
              <span className="num">{s.num}</span>
              <span className="ico" aria-hidden="true">{s.icon}</span>
              <h4>{s.title}</h4>
              <p>{s.desc}</p>
            </li>
          ))}
        </ol>

        <div className="trust-banner">
          <span className="label">Nguồn dữ liệu chính thống:</span>
          <div className="agencies">
            {[
              { code: 'CP', name: 'Cổng TTĐT Chính phủ' },
              { code: 'BTP', name: 'Bộ Tư pháp' },
              { code: 'TA', name: 'Tòa án Nhân dân Tối cao' },
              { code: 'QH', name: 'Văn phòng Quốc hội' },
              { code: 'CB', name: 'Công báo' },
            ].map(({ code, name }) => (
              <span key={code}>
                <span className="gov-mark">{code}</span>{name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
