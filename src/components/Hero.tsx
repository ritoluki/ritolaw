import { useState, useRef, useEffect } from 'react';

const PLACEHOLDERS = [
  'Tôi muốn ly hôn cần chuẩn bị giấy tờ gì?',
  'Mức phạt vượt đèn đỏ ô tô năm 2026?',
  'Cách thành lập công ty TNHH 1 thành viên?',
  'Đất chưa có sổ đỏ có chuyển nhượng được không?',
  'Người lao động nghỉ việc được hưởng quyền lợi gì?',
];

const CHIPS = [
  'Luật Đất đai mới có gì thay đổi?',
  'Tính thuế TNCN 2026',
  'Quyền lợi khi nghỉ việc',
  'Thủ tục đăng ký kết hôn',
];

export default function Hero() {
  const [value, setValue] = useState('');
  const [placeholderIdx, setPlaceholderIdx] = useState(0);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const id = setInterval(() => {
      if (document.activeElement !== textareaRef.current && !value) {
        setPlaceholderIdx(i => (i + 1) % PLACEHOLDERS.length);
      }
    }, 3500);
    return () => clearInterval(id);
  }, [value]);

  const autosize = () => {
    const ta = textareaRef.current;
    if (!ta) return;
    ta.style.height = 'auto';
    ta.style.height = Math.min(ta.scrollHeight, 220) + 'px';
  };

  const handleChip = (text: string) => {
    setValue(text);
    requestAnimationFrame(autosize);
    textareaRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
    }
  };

  return (
    <section className="hero">
      <div className="container">
        <div className="hero-inner">
          <span className="hero-trust">
            <span className="pulse" aria-hidden="true" />
            Dữ liệu cập nhật lúc 06:42 hôm nay · 213.847 văn bản đang theo dõi
          </span>

          <h1>
            Hỏi bất cứ điều gì về pháp luật.<br />
            <span className="accent">Trợ lý AI trả lời trong vài giây.</span>
          </h1>

          <p className="lede">
            Được huấn luyện trên hơn 200.000 văn bản pháp luật Việt Nam — từ Hiến pháp, Bộ luật,
            Nghị định đến Thông tư — cập nhật hàng ngày từ nguồn chính thống.
          </p>

          <div className="aichat" role="region" aria-label="Trợ lý AI">
            <div className="aichat-head">
              <svg className="star" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2L12 2z" />
              </svg>
              <b style={{ color: 'var(--ink-2)', fontWeight: 600 }}>Trợ lý LuậtViệt</b>
              <span className="sep">·</span>
              <span>Trích nguồn điều/khoản đầy đủ</span>
            </div>

            <div className="aichat-input-wrap">
              <textarea
                ref={textareaRef}
                rows={1}
                value={value}
                onChange={(e) => { setValue(e.target.value); autosize(); }}
                onKeyDown={handleKeyDown}
                placeholder={PLACEHOLDERS[placeholderIdx]}
                autoComplete="off"
              />
              <div className="aichat-tools">
                <div className="left-tools">
                  <button className="icon-btn" type="button" aria-label="Hỏi bằng giọng nói" title="Hỏi bằng giọng nói">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="9" y="3" width="6" height="12" rx="3" />
                      <path d="M5 11a7 7 0 0 0 14 0" />
                      <path d="M12 19v3" />
                    </svg>
                  </button>
                  <button className="icon-btn" type="button" aria-label="Đính kèm hợp đồng" title="Đính kèm hợp đồng (PDF / Word)">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="m21.44 11.05-9.19 9.19a6 6 0 1 1-8.49-8.49l9.19-9.19a4 4 0 1 1 5.66 5.66l-9.2 9.19a2 2 0 1 1-2.83-2.83l8.49-8.48" />
                    </svg>
                  </button>
                  <span style={{ fontSize: 12, color: 'var(--ink-3)', marginLeft: 6 }}>PDF · DOCX · tối đa 20MB</span>
                </div>
                <button className="btn btn--accent ask-btn" type="button">
                  Hỏi AI
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 16, height: 16 }}>
                    <path d="M5 12h14M13 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="aichat-chips" aria-label="Câu hỏi gợi ý">
              {CHIPS.map((text) => (
                <button key={text} className="chip" type="button" onClick={() => handleChip(text)}>
                  <span className="plus">+</span>{text}
                </button>
              ))}
            </div>

            <div className="aichat-note">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="10" /><path d="M12 8v4M12 16h.01" />
              </svg>
              <span>
                Miễn phí 10 câu hỏi/ngày. AI hỗ trợ tra cứu,{' '}
                <a href="#">không thay thế tư vấn luật sư</a> chính thức.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
