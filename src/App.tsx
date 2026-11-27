import { useState, useEffect, useCallback } from "react";
import "./App.css";

const SLIDES = [
  { id: "profile", label: "01. Profile" },
  { id: "services", label: "02. Services" },
  { id: "projects", label: "03. Projects" },
  { id: "contact", label: "04. Flow & Contact" },
] as const;

// スマホ・タブレット縦向き判定用フック
function useIsVerticalScrollMode() {
  const checkMode = () => {
    if (typeof window === "undefined") return false;
    const isPortraitTablet =
      window.innerWidth <= 899 && window.innerHeight > window.innerWidth;
    const isMobile = window.innerWidth <= 767;
    return isPortraitTablet || isMobile;
  };

  const [isVertical, setIsVertical] = useState(checkMode);

  useEffect(() => {
    const handleResize = () => setIsVertical(checkMode());
    window.addEventListener("resize", handleResize);
    window.addEventListener("orientationchange", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("orientationchange", handleResize);
    };
  }, []);

  return isVertical;
}

export function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState<"right" | "left">("right");
  const isVerticalMode = useIsVerticalScrollMode();

  // ナビゲーション操作
  const handleNavigate = useCallback(
    (index: number) => {
      if (isVerticalMode) {
        setCurrentSlide(index);
        const targetId = SLIDES[index].id;
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
        return;
      }

      setCurrentSlide((prev) => {
        if (index === prev) return prev;
        setDirection(index > prev ? "right" : "left");
        return index;
      });
    },
    [isVerticalMode],
  );

  // PC・タブレット横向き時のキーボード左右矢印キー操作
  useEffect(() => {
    if (isVerticalMode) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        setCurrentSlide((prev) => {
          if (prev >= SLIDES.length - 1) return prev;
          setDirection("right");
          return prev + 1;
        });
      } else if (e.key === "ArrowLeft") {
        setCurrentSlide((prev) => {
          if (prev <= 0) return prev;
          setDirection("left");
          return prev - 1;
        });
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isVerticalMode]);

  // 縦スクロールモード時：スクロール位置に合わせてヘッダーのアクティブ表示を更新
  useEffect(() => {
    if (!isVerticalMode) return;

    const handleScroll = () => {
      const scrollPos = window.scrollY + 130;
      for (let i = SLIDES.length - 1; i >= 0; i--) {
        const el = document.getElementById(SLIDES[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setCurrentSlide(i);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isVerticalMode]);

  const animClass = isVerticalMode
    ? ""
    : direction === "right"
      ? "slide-anim-right"
      : "slide-anim-left";

  const shouldRender = (index: number) =>
    isVerticalMode || currentSlide === index;

  return (
    <div className="deck-wrapper">
      {/* ヘッダー（縦向き時は画面上部に常時固定） */}
      <header className="header">
        <div className="header-inner">
          <div className="logo">
            <span className="logo-accent">●</span> Dev Portfolio
          </div>
          <nav className="nav">
            {SLIDES.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                className={`nav-btn ${currentSlide === index ? "active" : ""}`}
                onClick={() => handleNavigate(index)}
              >
                {slide.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* メインステージ */}
      <main className="slide-stage">
        {/* =========================================
            SLIDE 1: 01. Profile
           ========================================= */}
        {shouldRender(0) && (
          <section
            id="profile"
            key={isVerticalMode ? "profile" : `slide-0-${direction}`}
            className={`slide-card ${animClass}`}
          >
            <div className="hero-grid">
              <div>
                <div className="badge">
                  <span className="status-dot"></span>
                  新規案件・業務委託のご相談受付中
                </div>
                <h1 className="hero-title">
                  開発からテスト設計・進行管理まで。
                  <br />
                  「確実に動く」仕組みを一貫構築します。
                </h1>
                <p className="hero-text">
                  Webシステムや業務自動化ツール・Discord
                  Botの開発に加え、品質を担保するテスト設計や進捗管理まで一貫対応します。TypeScript・Pythonによるサーバー運用・業務改善を軸に、Rustや小規模マイコンを用いたハードウェア連携領域へも技術を展開中です。
                </p>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => handleNavigate(1)}
                >
                  対応可能な業務を見る →
                </button>
              </div>

              {/* 右側：ミニマル・プロフィールカード */}
              <div className="profile-card">
                <div className="profile-card-header">
                  <div className="avatar-circle">DEV</div>
                  <div>
                    <div className="profile-role">
                      Web / Automation &amp; QA Engineer
                    </div>
                    <div className="profile-sub">
                      開発実装・品質検証・業務改善・デバイス連携
                    </div>
                  </div>
                </div>

                <div className="highlight-list">
                  <div className="highlight-item">
                    <span className="highlight-num">01</span>
                    <div className="highlight-content">
                      <strong>開発 ＋ 品質担保・進行管理</strong>
                      <span>
                        実装に加え、Webシステムのテスト設計・検証計画や進捗管理まで対応
                      </span>
                    </div>
                  </div>
                  <div className="highlight-item">
                    <span className="highlight-num">02</span>
                    <div className="highlight-content">
                      <strong>業務効率化 ＆ 24時間サーバー運用</strong>
                      <span>
                        社内ツール自動化からVPS上でのBot・DB安定稼働まで幅広くカバー
                      </span>
                    </div>
                  </div>
                  <div className="highlight-item">
                    <span className="highlight-num">03</span>
                    <div className="highlight-content">
                      <strong>Rust 領域への技術拡張</strong>
                      <span>
                        高い安全性と処理速度が求められるシステム開発を見据えて強化中
                      </span>
                    </div>
                  </div>
                  <div className="highlight-item">
                    <span className="highlight-num">04</span>
                    <div className="highlight-content">
                      <strong>小規模マイコン・デバイス制御</strong>
                      <span>
                        センサー連携や省電力制御など、ハードとソフトを繋ぐ小規模開発も視野
                      </span>
                    </div>
                  </div>
                </div>

                <div className="tags">
                  <span className="tag">TypeScript</span>
                  <span className="tag">Python</span>
                  <span className="tag">SQL</span>
                  <span className="tag">C#</span>
                  <span className="tag">VBA</span>
                  <span className="tag">React</span>
                  <span className="tag">Linux VPS</span>
                  <span className="tag highlight-tag">Rust</span>
                  <span className="tag highlight-tag">小規模マイコン</span>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* =========================================
            SLIDE 2: 02. Services
           ========================================= */}
        {shouldRender(1) && (
          <section
            id="services"
            key={isVerticalMode ? "services" : `slide-1-${direction}`}
            className={`slide-card ${animClass}`}
          >
            <div className="slide-label">Services</div>
            <h2 className="slide-title">対応可能な業務・サービス</h2>
            <p className="slide-desc">
              小規模な自動化スクリプトからWeb開発、品質検証・進行管理、マイコン制御まで柔軟に対応します。
            </p>

            <div className="grid-2x2">
              <div className="service-card">
                <div>
                  <h3>① Web開発 ＆ Discord Bot・サーバー運用</h3>
                  <p>
                    業務Webツール構築や、スプレッドシート連携・DB永続化・セキュリティ監視を備えた24時間稼働Botの開発、Linux
                    VPSでの本番運用・保守まで一貫対応します。
                  </p>
                </div>
                <div className="tags">
                  <span className="tag">TypeScript</span>
                  <span className="tag">React</span>
                  <span className="tag">Node.js</span>
                  <span className="tag">SQLite</span>
                  <span className="tag">Linux VPS</span>
                  <span className="tag">Cloudflare</span>
                </div>
              </div>

              <div className="service-card">
                <div>
                  <h3>② Webシステム検証・テスト設計・進捗管理</h3>
                  <p>
                    仕様書や画面設計からのテスト観点洗い出し、テストケース作成、自動テスト実装に加え、開発チームのタスク・スケジュール進行管理まで支援します。
                  </p>
                </div>
                <div className="tags">
                  <span className="tag">テスト設計 / QA</span>
                  <span className="tag">結合・システム検証</span>
                  <span className="tag">自動テスト</span>
                  <span className="tag">進捗管理</span>
                </div>
              </div>

              <div className="service-card">
                <div>
                  <h3>③ 社内業務効率化・データ連携ツール開発</h3>
                  <p>
                    集計作業やデータ転記、定型レポート作成などの手作業を自動化。現場ヒアリングから課題整理・要件定義を行い、無理なく定着するツールを構築します。
                  </p>
                </div>
                <div className="tags">
                  <span className="tag">Python</span>
                  <span className="tag">VBA / Excel</span>
                  <span className="tag">GAS</span>
                  <span className="tag">C#</span>
                  <span className="tag">SQL</span>
                  <span className="tag">SharePoint</span>
                </div>
              </div>

              <div className="service-card">
                <div>
                  <h3>④ Rust開発 ＆ 小規模マイコン制御（ご相談受付）</h3>
                  <p>
                    安全性・高速性が求められるRustツール開発や、センサー連携・省電力制御などの小規模マイコンを用いたプロトタイピング・業務省力化デバイスに対応します。
                  </p>
                </div>
                <div className="tags">
                  <span className="tag highlight-tag">Rust</span>
                  <span className="tag highlight-tag">Embedded / マイコン</span>
                  <span className="tag highlight-tag">センサー連携</span>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* =========================================
            SLIDE 3: 03. Projects
           ========================================= */}
        {shouldRender(2) && (
          <section
            id="projects"
            key={isVerticalMode ? "projects" : `slide-2-${direction}`}
            className={`slide-card ${animClass}`}
          >
            <div className="slide-label">Projects</div>
            <h2 className="slide-title">制作実績・システム構成例</h2>
            <p className="slide-desc">
              24時間本番稼働中の自作システムから、実務での業務改善・品質検証プロジェクトまで幅広く手掛けています。
            </p>

            <div className="grid-2">
              <div className="project-box">
                <div>
                  <div className="project-top">
                    <h3>コミュニティ運営自動化 ＆ セキュリティ監視Bot</h3>
                    <span className="project-badge">24時間本番稼働中</span>
                  </div>
                  <div className="tags">
                    <span className="tag">TypeScript</span>
                    <span className="tag">discord.js</span>
                    <span className="tag">better-sqlite3</span>
                    <span className="tag">node-cron</span>
                    <span className="tag">Ubuntu VPS</span>
                    <span className="tag">GAS連携</span>
                  </div>
                  <p className="project-summary">
                    申請管理の手間とスパム対応の属人化を解消するため、設計からVPS上での24時間連続稼働まで一貫構築した実務レベルの管理Botです。
                  </p>
                </div>
                <ul className="project-list">
                  <li>
                    <strong>申請フォーム＆スプレッドシート連携：</strong>
                    モーダル入力を管理者へ即時通知しつつGoogleスプレッドシートへ自動記帳。
                  </li>
                  <li>
                    <strong>セキュリティ監視＆証拠保全ログ：</strong>
                    外部招待リンクの即時削除・削除前メッセージ保全、新規アカウント参加アラート。
                  </li>
                  <li>
                    <strong>SQLite永続化＆定時レポート：</strong>
                    DBによる戦績・ポイント管理と、Cronによる毎日の統計レポート自動配信。
                  </li>
                </ul>
              </div>

              <div className="project-box">
                <div>
                  <div className="project-top">
                    <h3>社内業務効率化ツール開発 ＆ 品質検証・進行管理</h3>
                    <span className="project-badge">実務経験</span>
                  </div>
                  <div className="tags">
                    <span className="tag">Python</span>
                    <span className="tag">JavaScript</span>
                    <span className="tag">C#</span>
                    <span className="tag">VBA</span>
                    <span className="tag">SQL</span>
                    <span className="tag">SharePoint</span>
                    <span className="tag">テスト設計 / QA</span>
                  </div>
                  <p className="project-summary">
                    社内システム開発・運用現場において、現場ヒアリングから要件定義・ツール開発・自動テスト構築、品質検証と進行管理までを担当しました。
                  </p>
                </div>
                <ul className="project-list">
                  <li>
                    <strong>業務改善ツールの企画〜実装：</strong>
                    現場ヒアリングで課題を特定し、Python・VBA・C#・SQLを用いたデータ処理ツールを開発。
                  </li>
                  <li>
                    <strong>自動テスト基盤による工数削減：</strong>
                    定型的な動作確認・回帰テストを自動化するプログラムを構築し、検証速度と精度を向上。
                  </li>
                  <li>
                    <strong>Webシステムのテスト設計＆進捗管理：</strong>
                    仕様に基づくテスト観点の洗い出し・ケース設計からチームのスケジュール管理までリード。
                  </li>
                </ul>
              </div>
            </div>
          </section>
        )}

        {/* =========================================
            SLIDE 4: 04. Flow & Contact
           ========================================= */}
        {shouldRender(3) && (
          <section
            id="contact"
            key={isVerticalMode ? "contact" : `slide-3-${direction}`}
            className={`slide-card ${animClass}`}
          >
            <div className="slide-label">Flow &amp; Contact</div>
            <h2 className="slide-title">ご依頼・ご相談の流れ</h2>
            <p className="slide-desc">
              「こんな作業を自動化したい」「検証だけ手伝ってほしい」といったご相談段階からでもお気軽にご連絡ください。
            </p>

            <div className="grid-3">
              <div className="flow-card">
                <h3>01. ヒアリング・要件整理・お見積り</h3>
                <p>
                  現在の業務フローや課題をお伺いし、実装方針・サーバー構成・テスト範囲を整理した上で、明確なお見積りとスケジュールをご提案します。
                </p>
              </div>
              <div className="flow-card">
                <h3>02. 開発・テスト設計と品質検証</h3>
                <p>
                  進捗を随時共有しながら開発を進めます。テスト環境での動作確認はもちろん、仕様漏れを防ぐ検証設計を行った上で納品いたします。
                </p>
              </div>
              <div className="flow-card">
                <h3>03. 本番環境への導入・運用保守</h3>
                <p>
                  VPSやクラウド環境への初期セットアップ代行から、リリース後の機能追加・運用サポートまで継続的に対応可能です。
                </p>
              </div>
            </div>

            {/* 安心ポイント */}
            <div className="assurance-bar">
              <span className="assurance-chip">
                ✓ 仕様書がなくても相談OK（ヒアリングから言語化）
              </span>
              <span className="assurance-chip">
                ✓ テスト検証・進行管理のみのスポット依頼も対応
              </span>
              <span className="assurance-chip">
                ✓ サーバー契約・初期構築の代行もサポート
              </span>
            </div>

            {/* お問い合わせバナー（差し替え用の非活性ボタン配置） */}
            <div className="contact-banner">
              <div>
                <strong>お仕事のご相談・お見積りはこちら</strong>
                <p>
                  クラウドソーシングのメッセージ、または各種SNSよりお気軽にお問い合わせください。
                </p>
              </div>
              <div className="contact-actions">
                <button type="button" className="btn-placeholder" disabled>
                  クラウドソーシング（準備中）
                </button>
                <button type="button" className="btn-placeholder" disabled>
                  SNS / GitHub（準備中）
                </button>
              </div>
            </div>
          </section>
        )}
      </main>

      {/* フッター（PC & タブレット横向き時のスライドコントローラー） */}
      <footer className="deck-footer">
        <button
          type="button"
          className="ctrl-btn"
          disabled={currentSlide === 0}
          onClick={() => handleNavigate(currentSlide - 1)}
        >
          ← Prev
        </button>

        <div className="dots">
          {SLIDES.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              aria-label={slide.label}
              className={`page-dot ${currentSlide === index ? "active" : ""}`}
              onClick={() => handleNavigate(index)}
            />
          ))}
        </div>

        <button
          type="button"
          className="ctrl-btn"
          disabled={currentSlide === SLIDES.length - 1}
          onClick={() => handleNavigate(currentSlide + 1)}
        >
          Next →
        </button>
      </footer>
    </div>
  );
}

export default App;
