export default function AICapabilities() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Trợ lý AI</span>
          <h2>Trợ lý AI làm được gì cho bạn</h2>
          <p>Sáu năng lực cốt lõi giúp người dân, doanh nghiệp và sinh viên luật tiếp cận pháp luật nhanh hơn — mà vẫn truy ngược được về văn bản gốc.</p>
        </div>

        <div className="grid grid--3">
          <article className="card">
            <div className="ico" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h16v16H4z" /><path d="M8 8h8M8 12h8M8 16h5" />
              </svg>
            </div>
            <h3>Giải thích điều luật bằng ngôn ngữ đời thường</h3>
            <p>Đưa số điều, AI diễn giải lại bằng câu ngắn dễ hiểu — giữ nguyên ý nghĩa pháp lý gốc.</p>
            <div className="example">
              <b>Bạn:</b> Điều 56 Bộ luật Lao động nói gì?<br />
              <b>AI:</b> Quy định về thời giờ làm thêm — tối đa 200 giờ/năm, có ngoại lệ tại Điều 107…
            </div>
          </article>

          <article className="card">
            <div className="ico" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <path d="M14 2v6h6" /><path d="m9 15 2 2 4-4" />
              </svg>
            </div>
            <h3>Phân tích hợp đồng</h3>
            <p>Tải lên PDF hoặc Word, AI rà soát từng điều khoản, đánh dấu rủi ro pháp lý và đề xuất chỉnh sửa.</p>
            <div className="example">
              <b>Đã phát hiện:</b> 3 điều khoản bất lợi · 1 điều khoản trái luật · 2 điều khoản thiếu rõ ràng
            </div>
          </article>

          <article className="card">
            <div className="ico" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
              </svg>
            </div>
            <h3>Tư vấn theo tình huống</h3>
            <p>Mô tả vụ việc cụ thể, AI gợi ý điều luật áp dụng, bước tiếp theo và mẫu đơn cần dùng.</p>
            <div className="example">
              <b>Tình huống:</b> Hàng xóm xây lấn 30cm sang đất nhà tôi…<br />
              <b>AI gợi ý:</b> Điều 175 BLDS 2015 → 4 bước hòa giải → mẫu đơn
            </div>
          </article>
        </div>

        <div className="subgrid">
          <article className="card card--sm">
            <div className="ico" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 3H5a2 2 0 0 0-2 2v4M19 3h-4M19 9V5a2 2 0 0 0-2-2M3 15v4a2 2 0 0 0 2 2h4M21 15v4a2 2 0 1 1-2 2h-4" />
                <path d="M7 12h10" />
              </svg>
            </div>
            <div>
              <h4>So sánh văn bản cũ – mới</h4>
              <p>Tóm tắt điểm khác biệt, đánh dấu nội dung sửa đổi, bổ sung, bãi bỏ.</p>
            </div>
          </article>
          <article className="card card--sm">
            <div className="ico" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 3a2.83 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z" />
              </svg>
            </div>
            <div>
              <h4>Soạn thảo đơn từ, khiếu nại</h4>
              <p>Trên 80 mẫu đơn — AI điền sẵn theo tình huống, bạn chỉ chỉnh sửa và in.</p>
            </div>
          </article>
          <article className="card card--sm">
            <div className="ico" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
              </svg>
            </div>
            <div>
              <h4>Trích dẫn nguồn gốc</h4>
              <p>Mọi câu trả lời đều dẫn về Điều / Khoản / Văn bản cụ thể — bấm vào để mở văn bản gốc.</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
