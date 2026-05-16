const ScalesIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 3v18" /><path d="M5 21h14" /><path d="M6 7h12" />
    <path d="M8 7l-3 6a3 3 0 0 0 6 0L8 7z" />
    <path d="M16 7l-3 6a3 3 0 0 0 6 0l-3-6z" />
  </svg>
);

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a className="brand" href="#">
              <span className="brand-mark" aria-hidden="true"><ScalesIcon /></span>
              <span className="brand-name">
                <span>LuậtViệt AI</span>
                <small style={{ padding: '4px 0 0' }}>Tra cứu &amp; tư vấn</small>
              </span>
            </a>
            <p>Cổng thông tin pháp luật tổng hợp kết hợp trợ lý AI — đồng hành cùng người dân, doanh nghiệp và sinh viên luật Việt Nam.</p>
          </div>

          <div>
            <h5>Về LuậtViệt AI</h5>
            <ul>
              <li><a href="#">Giới thiệu</a></li>
              <li><a href="#">Đội ngũ &amp; cố vấn</a></li>
              <li><a href="#">Phương pháp luận AI</a></li>
              <li><a href="#">Tin tuyển dụng</a></li>
              <li><a href="#">Liên hệ báo chí</a></li>
            </ul>
          </div>

          <div>
            <h5>Dịch vụ</h5>
            <ul>
              <li><a href="#">Trợ lý AI</a></li>
              <li><a href="#">Tra cứu văn bản</a></li>
              <li><a href="#">Phân tích hợp đồng</a></li>
              <li><a href="#">Mẫu đơn từ</a></li>
              <li><a href="#">Công cụ pháp lý</a></li>
              <li><a href="#">API doanh nghiệp</a></li>
            </ul>
          </div>

          <div>
            <h5>Liên kết hữu ích</h5>
            <ul>
              <li><a href="#">Cổng TTĐT Chính phủ</a></li>
              <li><a href="#">Bộ Tư pháp</a></li>
              <li><a href="#">Tòa án Nhân dân Tối cao</a></li>
              <li><a href="#">Cổng Công báo</a></li>
              <li><a href="#">Liên đoàn Luật sư Việt Nam</a></li>
            </ul>
          </div>
        </div>

        <div className="disclaimer">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
            <line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" />
          </svg>
          <span>
            <b style={{ color: 'var(--ink-2)' }}>Miễn trừ trách nhiệm:</b> AI hỗ trợ tra cứu thông tin pháp luật, không thay thế tư vấn luật sư chính thức. Mọi quyết định pháp lý quan trọng — đặc biệt liên quan tài sản, hôn nhân, hình sự — nên tham khảo chuyên gia pháp lý có chứng chỉ hành nghề.
          </span>
        </div>

        <div className="footer-bottom">
          <span>© 2026 LuậtViệt AI. Bảo lưu mọi quyền.</span>
          <div className="legal-links">
            <a href="#">Điều khoản sử dụng</a>
            <a href="#">Chính sách bảo mật</a>
            <a href="#">Cookie</a>
            <a href="#">Khiếu nại</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
