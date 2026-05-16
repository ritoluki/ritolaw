import { useState } from 'react';

const FAQS = [
  {
    q: 'Vợ chồng ly hôn thuận tình, con dưới 36 tháng tuổi thì ai được quyền nuôi?',
    a: (
      <>
        <p>Theo nguyên tắc, con dưới 36 tháng tuổi được giao cho mẹ trực tiếp nuôi — trừ trường hợp người mẹ không đủ điều kiện trực tiếp trông nom, chăm sóc, nuôi dưỡng, giáo dục con; hoặc cha mẹ có thỏa thuận khác phù hợp với lợi ích của con.</p>
        <p>Nếu cả hai cùng muốn nuôi, Tòa án sẽ xem xét điều kiện thực tế — thời gian chăm sóc, môi trường sống, thu nhập — và quyết định vì lợi ích tốt nhất của con.</p>
        <div className="cite"><b>Căn cứ:</b> Điều 81 khoản 3 Luật Hôn nhân và Gia đình 2014; Án lệ 54/2022/AL.</div>
        <div className="actions">
          <a className="btn btn--ghost btn--sm" href="#">Mở văn bản gốc</a>
          <a className="btn btn--accent btn--sm" href="#">Xem câu trả lời từ luật sư (Pro)</a>
        </div>
      </>
    ),
  },
  {
    q: 'Mức phạt vượt đèn đỏ ô tô năm 2026 là bao nhiêu? Có bị giữ bằng không?',
    a: (
      <>
        <p>Người điều khiển ô tô vượt đèn đỏ bị phạt tiền từ 18 đến 20 triệu đồng (theo Nghị định mới năm 2025). Ngoài ra bị tước quyền sử dụng Giấy phép lái xe từ 1 đến 3 tháng, bị trừ 4 điểm GPLX.</p>
        <div className="cite"><b>Căn cứ:</b> Điều 6 khoản 9 điểm a, b Nghị định 168/2024/NĐ-CP.</div>
      </>
    ),
  },
  {
    q: 'Người lao động nghỉ việc đúng luật được hưởng những quyền lợi gì?',
    a: (
      <p>Bao gồm: (1) lương đến ngày làm việc cuối; (2) trợ cấp thôi việc nếu đã làm thường xuyên đủ 12 tháng (½ tháng lương cho mỗi năm làm việc, trừ thời gian đã đóng BHTN); (3) ngày phép năm chưa nghỉ được thanh toán; (4) sổ BHXH và các giấy tờ liên quan.</p>
    ),
    cite: 'Điều 46, 48 Bộ luật Lao động 2019.',
  },
  {
    q: 'Thủ tục thành lập công ty TNHH một thành viên mới nhất gồm những bước nào?',
    a: (
      <p>Năm bước chính: (1) chuẩn bị hồ sơ và đặt tên công ty; (2) nộp hồ sơ qua Cổng thông tin quốc gia về đăng ký doanh nghiệp; (3) nhận Giấy chứng nhận đăng ký doanh nghiệp (3 ngày làm việc); (4) khắc dấu và đăng ký mẫu dấu; (5) mở tài khoản ngân hàng và đăng ký thuế.</p>
    ),
  },
  {
    q: 'Đất chưa có sổ đỏ có chuyển nhượng được không? Cần điều kiện gì?',
    a: (
      <p>Về nguyên tắc, đất phải có Giấy chứng nhận quyền sử dụng đất mới được chuyển nhượng hợp pháp. Có ngoại lệ cho trường hợp thừa kế hoặc đất đủ điều kiện cấp giấy nhưng chưa làm thủ tục.</p>
    ),
  },
  {
    q: 'Hợp đồng vay tiền giữa cá nhân với cá nhân có cần công chứng không? Lãi suất tối đa là bao nhiêu?',
    a: (
      <>
        <p>Hợp đồng vay tiền giữa cá nhân không bắt buộc công chứng nhưng nên lập thành văn bản. Lãi suất theo thỏa thuận nhưng không vượt quá 20%/năm của khoản tiền vay.</p>
        <div className="cite"><b>Căn cứ:</b> Điều 463, 468 Bộ luật Dân sự 2015.</div>
      </>
    ),
  },
];

const StarIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: 11, height: 11 }}>
    <path d="M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2L12 2z" />
  </svg>
);

const ChevronIcon = () => (
  <svg className="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

interface FAQItemProps {
  q: string;
  a: React.ReactNode;
  defaultOpen?: boolean;
}

function FAQItem({ q, a, defaultOpen = false }: FAQItemProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className={`faq-item${open ? ' is-open' : ''}`}>
      <button className="faq-q" type="button" onClick={() => setOpen(o => !o)} aria-expanded={open}>
        {q}
        <ChevronIcon />
      </button>
      {open && (
        <div className="faq-a">
          <span className="ai-badge"><StarIcon /> Trả lời bởi AI</span>
          {a}
        </div>
      )}
    </div>
  );
}

export default function FAQ() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head" style={{ textAlign: 'center', marginLeft: 'auto', marginRight: 'auto' }}>
          <span className="eyebrow">Hỏi – đáp</span>
          <h2>Câu hỏi pháp lý được quan tâm</h2>
          <p>Sáu câu hỏi nhiều người tìm trong tuần qua. AI đã chuẩn bị câu trả lời kèm dẫn nguồn — bạn có thể đặt thêm câu hỏi tiếp theo.</p>
        </div>

        <div className="faq">
          {FAQS.map((item, i) => (
            <FAQItem key={item.q} {...item} defaultOpen={i === 0} />
          ))}
        </div>

        <div className="faq-cta">
          <a className="btn btn--primary btn--lg" href="#">
            <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: 18, height: 18 }}>
              <path d="M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2L12 2z" />
            </svg>
            Đặt câu hỏi cho AI
          </a>
        </div>
      </div>
    </section>
  );
}
