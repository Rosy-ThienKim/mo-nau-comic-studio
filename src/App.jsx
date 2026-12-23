
import React, { useState } from "react";
import {
  BookOpen,
  Brush,
  FolderHeart,
  House,
  Layers,
  Plus,
  Settings,
  Sparkles,
  WandSparkles,
  ChevronRight,
  Palette,
} from "lucide-react";

import DrawingStudio from "./DrawingStudio.jsx";

const menu = [
  { id: "home", label: "Trang chủ", icon: House },
  { id: "draw", label: "Bàn vẽ", icon: Brush },
  { id: "stories", label: "Xưởng truyện", icon: BookOpen },
  { id: "library", label: "Thư viện", icon: FolderHeart },
  { id: "ai", label: "AI Story Lab", icon: Sparkles },
];

export default function App() {
  const [active, setActive] = useState("home");

  if (active === "draw") {
    return <DrawingStudio onBack={() => setActive("home")} />;
  }

  const current = menu.find((item) => item.id === active);

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">M.</div>
          <div>
            <h1>MƠ NÂU</h1>
            <span>COMIC STUDIO</span>
          </div>
        </div>

        <div className="side-label">KHÔNG GIAN SÁNG TẠO</div>

        <nav className="navigation">
          {menu.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                className={`nav-item ${
                  active === item.id ? "active" : ""
                }`}
                onClick={() => setActive(item.id)}
              >
                <Icon size={19} strokeWidth={1.7} />
                <span>{item.label}</span>
                {active === item.id && <span className="nav-dot" />}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="paper-note">
            <span className="note-star">✳</span>
            <p>Mỗi nét vẽ là một câu chuyện.</p>
            <span>— MƠ NÂU —</span>
          </div>

          <button className="settings-button">
            <Settings size={18} />
            Cài đặt
          </button>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="breadcrumb">
            <span>Không gian của bạn</span>
            <ChevronRight size={15} />
            <strong>{current?.label}</strong>
          </div>

          <div className="topbar-right">
            <span className="save-status">
              <span className="status-dot" />
              Không gian sáng tạo
            </span>
            <div className="avatar">M</div>
          </div>
        </header>

        <div className="page-content">
          {active === "home" ? (
            <>
              <section className="welcome-section">
                <div>
                  <div className="eyebrow">
                    <Sparkles size={14} />
                    YOUR LITTLE CREATIVE WORLD
                  </div>
                  <h2>
                    Chào mừng đến
                    <br />
                    với <em>MƠ NÂU.</em>
                  </h2>
                  <p>
                    Một góc nhỏ để vẽ, viết và biến những
                    ý tưởng thành câu chuyện của riêng bạn.
                  </p>
                </div>

                <div className="welcome-decoration">
                  <div className="sun-shape">✳</div>
                  <div className="decor-line" />
                  <span>DRAW YOUR<br />OWN WORLD</span>
                </div>
              </section>

              <section className="quick-actions">
                <button
                  className="primary-action"
                  onClick={() => setActive("draw")}
                >
                  <span className="action-icon">
                    <Plus size={22} />
                  </span>
                  <span>
                    <strong>Bắt đầu bản vẽ mới</strong>
                    <small>Mở một trang giấy trắng</small>
                  </span>
                  <ChevronRight size={19} />
                </button>

                <button
                  className="secondary-action"
                  onClick={() => setActive("stories")}
                >
                  <BookOpen size={22} />
                  <span>
                    <strong>Tạo truyện tranh</strong>
                    <small>Bắt đầu kể câu chuyện</small>
                  </span>
                  <ChevronRight size={19} />
                </button>
              </section>

              <section className="section-block">
                <div className="section-heading">
                  <div>
                    <span className="section-kicker">YOUR WORKSPACE</span>
                    <h3>Góc sáng tạo</h3>
                  </div>
                  <span className="section-caption">
                    Mọi thứ bắt đầu từ một ý tưởng.
                  </span>
                </div>

                <div className="workspace-grid">
                  <button
                    className="workspace-card drawing-card"
                    onClick={() => setActive("draw")}
                  >
                    <div className="card-art art-drawing">
                      <Brush size={39} strokeWidth={1.2} />
                      <span className="art-spark">✳</span>
                    </div>
                    <div className="card-info">
                      <div>
                        <strong>Bàn vẽ</strong>
                        <small>Drawing Studio</small>
                      </div>
                      <ChevronRight size={18} />
                    </div>
                  </button>

                  <button
                    className="workspace-card story-card"
                    onClick={() => setActive("stories")}
                  >
                    <div className="card-art art-story">
                      <BookOpen size={39} strokeWidth={1.2} />
                      <span className="art-star">✧</span>
                    </div>
                    <div className="card-info">
                      <div>
                        <strong>Xưởng truyện</strong>
                        <small>Comic Workshop</small>
                      </div>
                      <ChevronRight size={18} />
                    </div>
                  </button>

                  <button
                    className="workspace-card library-card"
                    onClick={() => setActive("library")}
                  >
                    <div className="card-art art-library">
                      <Layers size={39} strokeWidth={1.2} />
                      <span className="art-flower">✿</span>
                    </div>
                    <div className="card-info">
                      <div>
                        <strong>Thư viện</strong>
                        <small>My Creative Assets</small>
                      </div>
                      <ChevronRight size={18} />
                    </div>
                  </button>
                </div>
              </section>

              <section className="bottom-note">
                <div className="bottom-note-icon">
                  <WandSparkles size={20} />
                </div>
                <div>
                  <strong>Ý tưởng hôm nay của bạn là gì?</strong>
                  <p>
                    Đừng lo nếu chưa biết bắt đầu từ đâu.
                    Cứ để trí tưởng tượng dẫn lối.
                  </p>
                </div>
                <Palette size={26} className="note-palette" />
              </section>
            </>
          ) : (
            <section className="coming-page">
              <div className="coming-icon">
                {React.createElement(current.icon, {
                  size: 35,
                  strokeWidth: 1.4,
                })}
              </div>
              <span className="section-kicker">
                MƠ NÂU CREATIVE SPACE
              </span>
              <h2>{current.label}</h2>
              <p>
                Không gian này đang được xây dựng.
                Những công cụ sáng tạo sẽ sớm xuất hiện tại đây.
              </p>
              <button
                className="back-home"
                onClick={() => setActive("home")}
              >
                <House size={17} />
                Trở về trang chủ
              </button>
            </section>
          )}

          <footer className="footer">
            <span>MƠ NÂU — COMIC STUDIO</span>
            <span>MADE FOR LITTLE BIG IDEAS ✳</span>
          </footer>
        </div>
      </main>
    </div>
  );
}
