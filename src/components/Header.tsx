import { Dispatch, SetStateAction } from 'react';

type Theme = 'light' | 'dark';

interface HeaderProps {
  fsScale: number;
  setFsScale: Dispatch<SetStateAction<number>>;
  theme: Theme;
  setTheme: Dispatch<SetStateAction<Theme>>;
  onSearchOpen: () => void;
}

export default function Header({ fsScale, setFsScale, theme, setTheme, onSearchOpen }: HeaderProps) {
  return (
    <header className="header">
      <div className="header-top">
        <div className="container">
          <div className="left">
            <span className="dot" aria-hidden="true" />
            <span>Cập nhật văn bản mới: <b style={{ color: 'var(--ink-2)' }}>7 văn bản</b> trong 24 giờ qua</span>
          </div>
          <div className="right">
            <a href="#">Trợ giúp</a>
            <a href="#">Liên hệ</a>
            <a href="#">English</a>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="header-main">
          <a className="brand" href="#">
            <span className="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3v18" /><path d="M5 21h14" /><path d="M6 7h12" />
                <path d="M8 7l-3 6a3 3 0 0 0 6 0L8 7z" />
                <path d="M16 7l-3 6a3 3 0 0 0 6 0l-3-6z" />
              </svg>
            </span>
            <span className="brand-name">
              <span>LuậtViệt AI</span>
              <small style={{ padding: '4px 0 0' }}>Tra cứu &amp; tư vấn</small>
            </span>
            <span className="badge-beta">AI Beta</span>
          </a>

          <nav className="nav" aria-label="Điều hướng chính">
            <a href="#" className="is-active">Trang chủ</a>
            <a href="#">Trợ lý AI</a>
            <a href="#">Tra cứu văn bản</a>
            <a href="#">Tin tức</a>
            <a href="#">Án lệ</a>
            <a href="#">Công cụ</a>
            <a href="#">Hỏi đáp</a>
          </nav>

          <div className="header-utils">
            <button
              type="button"
              className="icon-btn"
              onClick={onSearchOpen}
              aria-label="Tìm kiếm văn bản"
              title="Tìm kiếm văn bản (⌘K)"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" />
              </svg>
            </button>

            <div className="fs-toggle" role="group" aria-label="Cỡ chữ">
              {([{ v: 0.9, label: 'A−', cls: 'a-small', ariaLabel: 'Giảm cỡ chữ' },
                { v: 1, label: 'A', cls: '', ariaLabel: 'Cỡ chữ mặc định' },
                { v: 1.15, label: 'A+', cls: 'a-large', ariaLabel: 'Tăng cỡ chữ' }] as const).map(({ v, label, cls, ariaLabel }) => (
                <button
                  key={v}
                  type="button"
                  className={`${cls} ${fsScale === v ? 'is-active' : ''}`}
                  aria-label={ariaLabel}
                  onClick={() => setFsScale(v)}
                >
                  {label}
                </button>
              ))}
            </div>

            <button
              type="button"
              className="icon-btn"
              onClick={() => setTheme(t => t === 'dark' ? 'light' : 'dark')}
              aria-label={theme === 'dark' ? 'Chuyển chế độ sáng' : 'Chuyển chế độ tối'}
            >
              {theme === 'dark' ? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              )}
            </button>

            <div className="auth">
              <a className="btn btn--ghost btn--sm" href="#">Đăng nhập</a>
              <a className="btn btn--primary btn--sm" href="#">Đăng ký</a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
