import {
  Activity,
  AlertTriangle,
  ArrowUpRight,
  Bell,
  BookOpen,
  ChevronDown,
  CircleHelp,
  Code2,
  CreditCard,
  FileSearch,
  Fingerprint,
  Gauge,
  LayoutDashboard,
  LockKeyhole,
  Menu,
  ScanLine,
  Settings,
  ShieldCheck,
  ShieldEllipsis,
  TerminalSquare,
  X,
} from "lucide-react";
import { useState } from "react";

type NavItem = {
  label: string;
  icon: typeof LayoutDashboard;
  section: string;
};

const navItems: NavItem[] = [
  { label: "Visão geral", icon: LayoutDashboard, section: "PLATAFORMA" },
  { label: "Analisador PIX", icon: ScanLine, section: "PLATAFORMA" },
  { label: "Validação BR Code", icon: FileSearch, section: "PLATAFORMA" },
  { label: "Integridade CRC16", icon: Fingerprint, section: "PLATAFORMA" },
  { label: "Laboratório", icon: TerminalSquare, section: "FERRAMENTAS" },
  { label: "Relatórios", icon: Activity, section: "FERRAMENTAS" },
  { label: "Documentação", icon: BookOpen, section: "RECURSOS" },
  { label: "Configurações", icon: Settings, section: "RECURSOS" },
];

const metrics = [
  {
    label: "Análises realizadas",
    value: "—",
    detail: "Aguardando primeiras análises",
    icon: FileSearch,
    tone: "blue",
  },
  {
    label: "Payloads válidos",
    value: "—",
    detail: "Dados serão exibidos aqui",
    icon: ShieldCheck,
    tone: "green",
  },
  {
    label: "Inconsistências",
    value: "—",
    detail: "Monitoramento de integridade",
    icon: AlertTriangle,
    tone: "amber",
  },
  {
    label: "Integridade CRC16",
    value: "—",
    detail: "Validação ainda não iniciada",
    icon: Fingerprint,
    tone: "violet",
  },
];

function App() {
  const [activeItem, setActiveItem] = useState("Visão geral");
  const [menuOpen, setMenuOpen] = useState(false);

  const pageTitle =
    activeItem === "Visão geral" ? "Visão geral" : activeItem;

  return (
    <div className="app-shell">
      {menuOpen && (
        <button
          className="mobile-backdrop"
          aria-label="Fechar menu"
          onClick={() => setMenuOpen(false)}
        />
      )}

      <aside className={`sidebar ${menuOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark">
            <ShieldEllipsis size={23} strokeWidth={1.8} />
          </div>
          <div className="brand-copy">
            <strong>PIX<span>SECURITY</span></strong>
            <small>LABORATÓRIO DE SEGURANÇA</small>
          </div>
          <button
            className="icon-button sidebar-close"
            aria-label="Fechar menu"
            onClick={() => setMenuOpen(false)}
          >
            <X size={18} />
          </button>
        </div>

        <div className="workspace">
          <div className="workspace-icon"><LockKeyhole size={16} /></div>
          <div>
            <strong>Ambiente local</strong>
            <small>Laboratório educacional</small>
          </div>
          <span className="status-dot" />
        </div>

        <nav className="navigation" aria-label="Menu principal">
          {["PLATAFORMA", "FERRAMENTAS", "RECURSOS"].map((section) => (
            <div className="nav-section" key={section}>
              <span className="nav-heading">{section}</span>
              {navItems
                .filter((item) => item.section === section)
                .map(({ label, icon: Icon }) => (
                  <button
                    key={label}
                    className={`nav-item ${activeItem === label ? "active" : ""}`}
                    onClick={() => {
                      setActiveItem(label);
                      setMenuOpen(false);
                    }}
                  >
                    <Icon size={17} strokeWidth={1.8} />
                    <span>{label}</span>
                    {label === "Analisador PIX" && (
                      <span className="nav-tag">CORE</span>
                    )}
                  </button>
                ))}
            </div>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="security-note">
            <div className="security-note-icon"><ShieldCheck size={17} /></div>
            <strong>Ambiente protegido</strong>
            <p>Use somente payloads sintéticos ou dados de sandbox autorizado.</p>
          </div>
          <div className="sidebar-version">
            <span>PIX Security Lab</span>
            <span>v0.1.0</span>
          </div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button
              className="icon-button mobile-menu"
              aria-label="Abrir menu"
              onClick={() => setMenuOpen(true)}
            >
              <Menu size={20} />
            </button>
            <div className="breadcrumb">
              <span>Plataforma</span>
              <span className="breadcrumb-separator">/</span>
              <strong>{pageTitle}</strong>
            </div>
          </div>
          <div className="topbar-actions">
            <div className="environment-pill">
              <span className="status-dot" />
              Ambiente de testes
            </div>
            <button className="icon-button notification-button" aria-label="Notificações">
              <Bell size={18} />
              <i />
            </button>
            <div className="profile">
              <div className="avatar">PS</div>
              <div className="profile-copy">
                <strong>Pesquisador</strong>
                <small>Estudante de segurança</small>
              </div>
              <ChevronDown size={15} className="profile-chevron" />
            </div>
          </div>
        </header>

        <div className="page-content">
          <div className="page-heading">
            <div>
              <div className="eyebrow"><span /> SECURITY OPERATIONS WORKSPACE</div>
              <h1>{pageTitle}</h1>
              <p>
                Central de análise e validação de integridade de pagamentos PIX.
              </p>
            </div>
            <div className="heading-actions">
              <button className="button button-secondary">
                <CircleHelp size={16} />
                <span>Central de ajuda</span>
              </button>
              <button
                className="button button-primary"
                onClick={() => setActiveItem("Analisador PIX")}
              >
                <ScanLine size={16} />
                Nova análise
                <ArrowUpRight size={15} />
              </button>
            </div>
          </div>

          {activeItem === "Visão geral" ? (
            <>
              <section className="welcome-panel">
                <div className="welcome-content">
                  <div className="welcome-label">
                    <span className="welcome-label-icon"><ShieldCheck size={14} /></span>
                    PIX SECURITY LAB <span className="welcome-version">· V0.1</span>
                  </div>
                  <h2>Segurança começa com<br /><span>validação e conhecimento.</span></h2>
                  <p>
                    Analise estruturas BR Code, valide integridade CRC16 e
                    estude possíveis inconsistências em um ambiente controlado.
                  </p>
                  <button
                    className="button button-light"
                    onClick={() => setActiveItem("Analisador PIX")}
                  >
                    <ScanLine size={16} />
                    Acessar analisador PIX
                    <ArrowUpRight size={15} />
                  </button>
                </div>
                <div className="welcome-art" aria-hidden="true">
                  <div className="orbit orbit-one" />
                  <div className="orbit orbit-two" />
                  <div className="orbit orbit-three" />
                  <div className="shield-graphic">
                    <ShieldCheck size={76} strokeWidth={1.15} />
                  </div>
                  <div className="orbit-node node-one"><LockKeyhole size={17} /></div>
                  <div className="orbit-node node-two"><Code2 size={17} /></div>
                  <div className="orbit-node node-three"><Fingerprint size={18} /></div>
                  <div className="orbit-node node-four"><Activity size={17} /></div>
                </div>
                <div className="welcome-decoration">SECURE BY DESIGN</div>
              </section>

              <section className="section-block">
                <div className="section-heading">
                  <div>
                    <h2>Indicadores do laboratório</h2>
                    <p>Resumo das atividades de análise nesta instalação.</p>
                  </div>
                  <span className="period-label"><Activity size={14} /> Dados locais</span>
                </div>
                <div className="metrics-grid">
                  {metrics.map(({ label, value, detail, icon: Icon, tone }) => (
                    <article className="metric-card" key={label}>
                      <div className={`metric-icon tone-${tone}`}>
                        <Icon size={19} strokeWidth={1.8} />
                      </div>
                      <span className="metric-label">{label}</span>
                      <strong className="metric-value">{value}</strong>
                      <span className="metric-detail">{detail}</span>
                    </article>
                  ))}
                </div>
              </section>

              <section className="section-block tools-section">
                <div className="section-heading">
                  <div>
                    <h2>Ferramentas de análise</h2>
                    <p>Módulos disponíveis no laboratório.</p>
                  </div>
                  <span className="module-count">04 MÓDULOS</span>
                </div>
                <div className="tools-grid">
                  <button className="tool-card" onClick={() => setActiveItem("Analisador PIX")}>
                    <div className="tool-icon tool-blue"><ScanLine size={20} /></div>
                    <div className="tool-copy">
                      <strong>Analisador PIX</strong>
                      <span>Interprete payloads PIX Copia e Cola e visualize seus campos.</span>
                    </div>
                    <ArrowUpRight size={17} className="tool-arrow" />
                  </button>
                  <button className="tool-card" onClick={() => setActiveItem("Validação BR Code")}>
                    <div className="tool-icon tool-violet"><FileSearch size={20} /></div>
                    <div className="tool-copy">
                      <strong>Validação BR Code</strong>
                      <span>Inspecione a estrutura TLV e os dados do padrão EMV.</span>
                    </div>
                    <ArrowUpRight size={17} className="tool-arrow" />
                  </button>
                  <button className="tool-card" onClick={() => setActiveItem("Integridade CRC16")}>
                    <div className="tool-icon tool-green"><Fingerprint size={20} /></div>
                    <div className="tool-copy">
                      <strong>Integridade CRC16</strong>
                      <span>Verifique o checksum e a integridade estrutural do código.</span>
                    </div>
                    <ArrowUpRight size={17} className="tool-arrow" />
                  </button>
                  <button className="tool-card" onClick={() => setActiveItem("Laboratório")}>
                    <div className="tool-icon tool-amber"><TerminalSquare size={20} /></div>
                    <div className="tool-copy">
                      <strong>Laboratório</strong>
                      <span>Estude cenários sintéticos em ambiente controlado.</span>
                    </div>
                    <ArrowUpRight size={17} className="tool-arrow" />
                  </button>
                </div>
              </section>

              <section className="bottom-grid">
                <div className="info-panel">
                  <div className="panel-title">
                    <div className="panel-title-icon"><Gauge size={17} /></div>
                    <div><h3>Escopo do laboratório</h3><span>PRINCÍPIOS DE OPERAÇÃO</span></div>
                  </div>
                  <div className="scope-list">
                    <div><ShieldCheck size={16} /><span>Análise local de payloads sintéticos</span><span className="scope-status">ATIVO</span></div>
                    <div><LockKeyhole size={16} /><span>Sem execução de pagamentos reais</span><span className="scope-status">ATIVO</span></div>
                    <div><CreditCard size={16} /><span>Sem alteração de cobranças de terceiros</span><span className="scope-status">ATIVO</span></div>
                  </div>
                </div>
                <div className="info-panel next-panel">
                  <div className="panel-title">
                    <div className="panel-title-icon panel-purple"><BookOpen size={17} /></div>
                    <div><h3>Próxima etapa</h3><span>DESENVOLVIMENTO</span></div>
                  </div>
                  <p>Implementar o interpretador BR Code com leitura TLV e validação CRC16.</p>
                  <button onClick={() => setActiveItem("Documentação")}>
                    Ver documentação <ArrowUpRight size={14} />
                  </button>
                </div>
              </section>
            </>
          ) : (
            <section className="placeholder-panel">
              <div className="placeholder-icon"><Code2 size={27} /></div>
              <span className="eyebrow">MÓDULO EM PREPARAÇÃO</span>
              <h2>{activeItem}</h2>
              <p>
                Esta área faz parte da estrutura inicial do PIX Security Lab.
                A funcionalidade será implementada em uma próxima etapa.
              </p>
              <button className="button button-secondary" onClick={() => setActiveItem("Visão geral")}>
                Voltar à visão geral
              </button>
            </section>
          )}

          <footer className="page-footer">
            <span>PIX Security Lab <b>·</b> Laboratório educacional</span>
            <span><span className="footer-dot" /> Ambiente local e controlado</span>
            <span>Desenvolvido para estudo de segurança</span>
          </footer>
        </div>
      </main>
    </div>
  );
}

export default App;
