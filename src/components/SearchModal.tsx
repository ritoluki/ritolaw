import { useEffect, useRef } from 'react';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [isOpen]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      }
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="search-modal" role="dialog" aria-modal="true" aria-label="Tìm kiếm văn bản">
      <div className="search-modal__backdrop" onClick={onClose} />
      <div className="search-modal__panel">
        <div className="search-modal__input-row">
          <svg className="search-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" />
          </svg>
          <input ref={inputRef} type="search" placeholder="Tìm văn bản, điều luật, số hiệu, mẫu đơn…" />
          <button className="search-modal__close" type="button" onClick={onClose}>ESC</button>
        </div>

        <div className="search-modal__body">
          <div className="search-group">
            <h6>Tìm kiếm phổ biến</h6>
            <ul>
              {[
                { label: 'Luật Bảo hiểm xã hội sửa đổi', ref: '20/2025/QH15' },
                { label: 'Nghị định xử phạt giao thông đường bộ', ref: '168/2024/NĐ-CP' },
                { label: 'Bộ luật Lao động', ref: '45/2019/QH14' },
              ].map(({ label, ref }) => (
                <li key={ref}>
                  <button type="button">
                    <svg className="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" />
                    </svg>
                    {label}
                    <span className="ref">{ref}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="search-group">
            <h6>Lịch sử tìm kiếm</h6>
            <ul>
              {['Thủ tục đăng ký kết hôn', 'Tính thuế TNCN 2026'].map((label) => (
                <li key={label}>
                  <button type="button">
                    <svg className="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                      <path d="M3 3v5h5" />
                    </svg>
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="search-group">
            <h6>Lĩnh vực</h6>
            <ul>
              {[
                { label: 'Đất đai – Nhà ở', ref: '19.840 văn bản', icon: <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /> },
                { label: 'Lao động', ref: '14.205 văn bản', icon: <><rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></> },
              ].map(({ label, ref, icon }) => (
                <li key={label}>
                  <button type="button">
                    <svg className="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      {icon}
                    </svg>
                    {label}
                    <span className="ref">{ref}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="search-modal__footer">
          <span>
            <kbd>↑</kbd><kbd>↓</kbd> di chuyển · <kbd>↵</kbd> chọn · <kbd>esc</kbd> đóng
          </span>
          <span>Hoặc <a href="#" style={{ color: 'var(--accent)' }}>hỏi trực tiếp trợ lý AI</a></span>
        </div>
      </div>
    </div>
  );
}
