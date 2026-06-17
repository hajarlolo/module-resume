import React, { useState, useEffect, useRef } from 'react';

// ─── Styles ────────────────────────────────────────────────────────────────────
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;700&family=Inter:wght@400;500;600;700&display=swap');

  :root {
    --bg: #0a0e1a;
    --surface: #111827;
    --code-bg: #0d1117;
    --accent: #00d4ff;
    --accent2: #7c3aed;
    --accent3: #10b981;
    --accent4: #f59e0b;
    --accent5: #ef4444;
    --text: #e2e8f0;
    --text-dim: #94a3b8;
    --border: rgba(255,255,255,0.08);
  }

  * { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    background: var(--bg);
    color: var(--text);
    font-family: 'Inter', sans-serif;
    font-size: 14px;
    line-height: 1.6;
  }

  .app { min-height: 100vh; }

  /* ── Hero ── */
  .hero {
    background: linear-gradient(135deg, #0a0e1a 0%, #111827 50%, #0a0e1a 100%);
    border-bottom: 1px solid var(--border);
    padding: 48px 24px 40px;
    text-align: center;
  }
  .hero h1 {
    font-size: clamp(24px, 5vw, 40px);
    font-weight: 700;
    background: linear-gradient(90deg, var(--accent), #a855f7);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    letter-spacing: -0.5px;
  }

  /* ── Nav ── */
  nav {
    background: rgba(17,24,39,0.95);
    backdrop-filter: blur(12px);
    border-bottom: 1px solid var(--border);
    position: sticky;
    top: 0;
    z-index: 100;
    padding: 0 16px;
    overflow-x: auto;
  }
  nav ul {
    display: flex;
    list-style: none;
    gap: 2px;
    white-space: nowrap;
  }
  nav a {
    display: block;
    padding: 14px 12px;
    color: var(--text-dim);
    text-decoration: none;
    font-size: 12.5px;
    font-weight: 500;
    border-bottom: 2px solid transparent;
    transition: color 0.2s, border-color 0.2s;
  }
  nav a:hover, nav a.active {
    color: var(--accent);
    border-bottom-color: var(--accent);
  }

  /* ── Container ── */
  .container {
    max-width: 1000px;
    margin: 0 auto;
    padding: 32px 20px 80px;
  }

  /* ── Part header ── */
  .part-header {
    border-left: 4px solid var(--accent);
    padding: 20px 0 20px 20px;
    margin: 40px 0 20px;
  }
  .part-number {
    display: inline-block;
    font-family: 'JetBrains Mono', monospace;
    font-size: 11px;
    font-weight: 700;
    color: var(--accent);
    background: rgba(0,212,255,0.08);
    border: 1px solid rgba(0,212,255,0.25);
    padding: 3px 10px;
    border-radius: 4px;
    letter-spacing: 0.05em;
    margin-bottom: 10px;
  }
  .part-header h2 {
    font-size: 22px;
    font-weight: 700;
    color: #fff;
  }

  /* ── Section ── */
  .section {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 12px;
    margin-bottom: 16px;
    overflow: hidden;
    transition: border-color 0.2s;
  }
  .section:hover { border-color: rgba(255,255,255,0.14); }

  .section-header {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 16px 20px;
    cursor: pointer;
    user-select: none;
    transition: background 0.15s;
  }
  .section-header:hover { background: rgba(255,255,255,0.03); }

  .section-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--accent);
    flex-shrink: 0;
  }
  .section-header h3 {
    flex: 1;
    font-size: 15px;
    font-weight: 600;
    color: #fff;
  }
  .toggle-icon {
    color: var(--text-dim);
    font-size: 12px;
    transition: transform 0.2s;
  }
  .section.collapsed .toggle-icon { transform: rotate(-90deg); }
  .section.collapsed .section-body { display: none; }

  .section-body { padding: 0 20px 20px; }

  /* ── Def grid ── */
  .def-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
    gap: 12px;
    margin-bottom: 12px;
  }
  .def-card {
    background: var(--code-bg);
    border: 1px solid var(--border);
    border-radius: 8px;
    padding: 14px;
  }
  .def-term {
    font-family: 'JetBrains Mono', monospace;
    font-size: 12px;
    font-weight: 700;
    color: var(--accent);
    margin-bottom: 6px;
  }
  .def-desc { font-size: 13px; color: var(--text-dim); line-height: 1.5; }
  .def-desc strong { color: var(--text); }

  /* ── Tips ── */
  .tip {
    display: flex;
    gap: 10px;
    padding: 12px 14px;
    border-radius: 8px;
    font-size: 13px;
    margin-top: 14px;
    line-height: 1.5;
  }
  .tip-icon { font-size: 16px; flex-shrink: 0; margin-top: 1px; }
  .tip.important { background: rgba(245,158,11,0.08); border: 1px solid rgba(245,158,11,0.25); color: #fcd34d; }
  .tip.success   { background: rgba(16,185,129,0.08); border: 1px solid rgba(16,185,129,0.25); color: #6ee7b7; }
  .tip.info      { background: rgba(0,212,255,0.08);  border: 1px solid rgba(0,212,255,0.25);  color: #67e8f9; }
  .tip.danger    { background: rgba(239,68,68,0.08);  border: 1px solid rgba(239,68,68,0.25);  color: #fca5a5; }

  /* ── Tables ── */
  .compare-table, .cmd-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 13px;
    margin-top: 10px;
  }
  .compare-table th, .cmd-table th {
    background: rgba(0,212,255,0.06);
    color: var(--accent);
    font-family: 'JetBrains Mono', monospace;
    font-size: 11px;
    font-weight: 700;
    padding: 9px 12px;
    text-align: left;
    border-bottom: 1px solid var(--border);
  }
  .compare-table td, .cmd-table td {
    padding: 9px 12px;
    border-bottom: 1px solid var(--border);
    color: var(--text-dim);
    vertical-align: top;
  }
  .compare-table tr:last-child td, .cmd-table tr:last-child td { border-bottom: none; }
  .compare-table tr:hover td, .cmd-table tr:hover td { background: rgba(255,255,255,0.02); }
  td code, .tip code { font-family: 'JetBrains Mono', monospace; font-size: 11.5px; color: var(--accent); }

  /* ── Badges ── */
  .badge {
    display: inline-block;
    font-family: 'JetBrains Mono', monospace;
    font-size: 10.5px;
    padding: 2px 9px;
    border-radius: 20px;
    font-weight: 700;
  }
  .badge-blue   { background: rgba(59,130,246,0.15); color: #93c5fd; border: 1px solid rgba(59,130,246,0.3); }
  .badge-purple { background: rgba(139,92,246,0.15); color: #c4b5fd; border: 1px solid rgba(139,92,246,0.3); }
  .badge-green  { background: rgba(16,185,129,0.15); color: #6ee7b7; border: 1px solid rgba(16,185,129,0.3); }
  .badge-yellow { background: rgba(245,158,11,0.15); color: #fcd34d; border: 1px solid rgba(245,158,11,0.3); }
  .badge-red    { background: rgba(239,68,68,0.15);  color: #fca5a5; border: 1px solid rgba(239,68,68,0.3); }

  /* ── Methods ── */
  .methods-row { display: flex; flex-direction: column; gap: 6px; margin-top: 10px; }
  .method-chip { display: flex; align-items: center; gap: 10px; font-size: 13px; color: var(--text-dim); }
  .method-verb {
    font-family: 'JetBrains Mono', monospace;
    font-size: 10.5px;
    font-weight: 700;
    padding: 2px 10px;
    border-radius: 4px;
    min-width: 64px;
    text-align: center;
  }
  .method-verb.get    { background: rgba(16,185,129,0.15); color: #6ee7b7; }
  .method-verb.post   { background: rgba(245,158,11,0.15); color: #fcd34d; }
  .method-verb.put    { background: rgba(59,130,246,0.15);  color: #93c5fd; }
  .method-verb.delete { background: rgba(239,68,68,0.15);   color: #fca5a5; }

  /* ── Flow ── */
  .flow {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    margin: 12px 0;
  }
  .flow-step {
    background: var(--code-bg);
    border: 1px solid var(--border);
    border-radius: 6px;
    padding: 7px 12px;
    font-size: 12.5px;
    color: var(--text);
  }
  .flow-arrow { color: var(--accent); font-size: 16px; font-weight: 700; }

  /* ── Code blocks ── */
  .code-block {
    background: var(--code-bg);
    border: 1px solid var(--border);
    border-radius: 8px;
    overflow: hidden;
    margin-top: 14px;
  }
  .code-label {
    padding: 7px 14px;
    font-family: 'JetBrains Mono', monospace;
    font-size: 11px;
    color: var(--text-dim);
    background: rgba(255,255,255,0.03);
    border-bottom: 1px solid var(--border);
  }
  .code-block pre {
    padding: 14px;
    font-family: 'JetBrains Mono', monospace;
    font-size: 12.5px;
    color: #a5f3fc;
    line-height: 1.6;
    overflow-x: auto;
    white-space: pre;
  }

  /* ── Pillar grid ── */
  .pillar-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
    gap: 12px;
    margin: 12px 0;
  }
  .pillar-card {
    background: var(--code-bg);
    border: 1px solid var(--border);
    border-radius: 10px;
    padding: 16px 14px;
    text-align: center;
  }
  .pillar-icon { font-size: 24px; margin-bottom: 8px; }
  .pillar-title { font-size: 13px; font-weight: 700; color: #fff; margin-bottom: 4px; }
  .pillar-desc { font-size: 11.5px; color: var(--text-dim); }

  /* ── Styled list ── */
  .styled-list { list-style: none; padding: 0; margin: 10px 0; }
  .styled-list li {
    position: relative;
    padding: 5px 0 5px 18px;
    font-size: 13px;
    color: var(--text-dim);
    border-bottom: 1px solid rgba(255,255,255,0.04);
  }
  .styled-list li::before { content: '›'; position: absolute; left: 0; color: var(--accent); font-weight: 700; }
  .styled-list li strong { color: var(--text); }

  /* ── Cheat sheet grid ── */
  .cheat-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 14px;
  }
  .cheat-card {
    background: var(--code-bg);
    border-radius: 10px;
    padding: 16px;
  }
  .cheat-title {
    font-family: 'JetBrains Mono', monospace;
    font-size: 12px;
    font-weight: 700;
    margin-bottom: 10px;
  }

  /* ── Footer ── */
  footer {
    text-align: center;
    padding: 40px 20px;
    color: var(--text-dim);
    font-size: 12.5px;
    border-top: 1px solid var(--border);
  }

  /* ── Responsive ── */
  @media (max-width: 600px) {
    .def-grid { grid-template-columns: 1fr; }
    .pillar-grid { grid-template-columns: repeat(2, 1fr); }
    .flow { flex-direction: column; align-items: flex-start; }
    .flow-arrow { transform: rotate(90deg); }
  }
`;

// ─── Sub-components ────────────────────────────────────────────────────────────

function Section({ title, dotColor = 'var(--accent)', children }) {
    const [open, setOpen] = useState(true);
    return (
        <div className={`section${open ? '' : ' collapsed'}`}>
            <div className="section-header" onClick={() => setOpen(!open)}>
                <div className="section-dot" style={{ background: dotColor }} />
                <h3>{title}</h3>
                <span className="toggle-icon">▼</span>
            </div>
            {open && <div className="section-body">{children}</div>}
        </div>
    );
}

function CodeBlock({ label, code }) {
    return (
        <div className="code-block">
            {label && <div className="code-label">{label}</div>}
            <pre>{code}</pre>
        </div>
    );
}

function Tip({ type = 'info', icon, children }) {
    return (
        <div className={`tip ${type}`}>
            <span className="tip-icon">{icon}</span>
            <div>{children}</div>
        </div>
    );
}

// ─── NAV LINKS ─────────────────────────────────────────────────────────────────
const NAV_LINKS = [
    { href: 'part1', label: '☁️ Cloud Native' },
    { href: 'part2', label: '⚡ APIs REST' },
    { href: 'part3', label: '🔐 JWT Auth' },
    { href: 'part4', label: '🔧 Microservices' },
    { href: 'part5', label: '🐳 Docker' },
    { href: 'part6', label: '🚀 Azure' },
    { href: 'part7', label: '📋 Synthèse' },
    { href: 'part8', label: '📝 Examens' },
];

// ─── MAIN COMPONENT ────────────────────────────────────────────────────────────
export default function CloudNative() {
    const [activeSection, setActiveSection] = useState('part1');
    const sectionRefs = useRef({});

    // Smooth scroll + active nav on scroll
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) setActiveSection(entry.target.id);
                });
            },
            { threshold: 0.2 }
        );
        NAV_LINKS.forEach(({ href }) => {
            const el = document.getElementById(href);
            if (el) { sectionRefs.current[href] = el; observer.observe(el); }
        });
        return () => observer.disconnect();
    }, []);

    const scrollTo = (id) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <>
            <style>{styles}</style>
            <div className="app">
                        <h1 className="module-title-main">Résumé de cours — Cloud Native</h1>

                {/* ── Nav ── */}
                <nav>
                    <ul>
                        {NAV_LINKS.map(({ href, label }) => (
                            <li key={href}>
                                <a
                                    href={`#${href}`}
                                    className={activeSection === href ? 'active' : ''}
                                    onClick={(e) => { e.preventDefault(); scrollTo(href); }}
                                >
                                    {label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className="container">

                    {/* ══════════════════════════════════════════════════════════════════ */}
                    {/* PARTIE 01 — Cloud Native                                          */}
                    {/* ══════════════════════════════════════════════════════════════════ */}
                    <div id="part1">
                        <div className="part-header">
                            <div><span className="part-number">PARTIE 01</span></div>
                            <h2>Introduire le Cloud Native</h2>
                        </div>

                        <Section title="Définitions fondamentales du Cloud">
                            <div className="def-grid">
                                {[
                                    { term: 'Cloud Computing', desc: 'Accès à des ressources informatiques (serveurs, stockage, réseau, logiciels) via Internet, à la demande, selon un modèle de tarification à l\'usage.' },
                                    { term: 'Cloud Public', desc: <>Infrastructure n'appartenant pas à l'utilisateur final. Fournisseurs : <strong>AWS, Azure, Google Cloud, Alibaba Cloud, IBM Cloud</strong>.</> },
                                    { term: 'Cloud Privé', desc: 'Spécifique à un utilisateur ou groupe, exécuté derrière le pare-feu de l\'organisation. Infrastructure dédiée avec accès entièrement isolé.' },
                                    { term: 'Cloud Hybride', desc: 'Environnement unique créé à partir de plusieurs environnements (privé + public) connectés via LAN, WAN, VPN et/ou APIs.' },
                                    { term: 'Cloud Privé Géré', desc: 'Créé et utilisé par les clients, mais déployé, configuré et géré par un fournisseur tiers.' },
                                    { term: 'Cloud Dédié', desc: 'Cloud au sein d\'un autre cloud — un cloud spécialisé déployé dans un cloud public.' },
                                ].map(({ term, desc }) => (
                                    <div className="def-card" key={term}>
                                        <div className="def-term">{term}</div>
                                        <div className="def-desc">{desc}</div>
                                    </div>
                                ))}
                            </div>
                            <Tip type="important" icon="⚠️">
                                <strong>4 caractéristiques essentielles du Cloud :</strong> Service en libre-service à la demande · Service mesurable · Mutualisation des ressources · Élasticité rapide
                            </Tip>
                        </Section>

                        <Section title="Services Cloud : IaaS / PaaS / SaaS">
                            <table className="compare-table">
                                <thead>
                                    <tr><th>Modèle</th><th>Qui gère quoi ?</th><th>Responsabilité utilisateur</th><th>Exemples</th></tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td><span className="badge badge-blue">IaaS</span> Infrastructure as a Service</td>
                                        <td>Fournisseur : virtualisation, stockage, réseau, serveurs</td>
                                        <td>OS, données, applications, middlewares, environnements d'exécution</td>
                                        <td>AWS EC2, Google Compute Engine, Azure VM</td>
                                    </tr>
                                    <tr>
                                        <td><span className="badge badge-purple">PaaS</span> Platform as a Service</td>
                                        <td>Fournisseur : infrastructure + OS + environnements d'exécution</td>
                                        <td>Déploiement et configuration des applications</td>
                                        <td>AWS Elastic Beanstalk, Google App Engine, Azure App Service</td>
                                    </tr>
                                    <tr>
                                        <td><span className="badge badge-green">SaaS</span> Software as a Service</td>
                                        <td>Fournisseur : application complète accessible via navigateur</td>
                                        <td>Utilisation seulement (pas de contrôle de la plateforme)</td>
                                        <td>Zoom, Google Apps, Microsoft Office 365</td>
                                    </tr>
                                </tbody>
                            </table>
                        </Section>

                        <Section title="L'Approche Cloud Native">
                            <div className="def-grid" style={{ gridTemplateColumns: '1fr' }}>
                                <div className="def-card">
                                    <div className="def-term">Cloud Native</div>
                                    <div className="def-desc">Approche de développement logiciel dans laquelle les applications sont <strong>dès le début conçues pour une utilisation sur le Cloud</strong>. Les applications Cloud Native exploitent pleinement les atouts de l'architecture Cloud Computing.</div>
                                </div>
                            </div>
                            <p style={{ color: 'var(--text-dim)', margin: '16px 0 10px', fontSize: '13.5px' }}>
                                Les <strong style={{ color: '#fff' }}>4 piliers interdépendants</strong> du Cloud Native :
                            </p>
                            <div className="pillar-grid">
                                {[
                                    { icon: '🧩', title: 'Microservices', desc: 'Décomposition en petits services indépendants' },
                                    { icon: '📦', title: 'Conteneurs', desc: 'Technologie d\'empaquetage et d\'isolation' },
                                    { icon: '🔄', title: 'Livraison Continue (CD)', desc: 'Pipelines automatisés DevOps' },
                                    { icon: '📝', title: 'IaC', desc: 'Infrastructure déclarée en code' },
                                ].map(p => (
                                    <div className="pillar-card" key={p.title}>
                                        <div className="pillar-icon">{p.icon}</div>
                                        <div className="pillar-title">{p.title}</div>
                                        <div className="pillar-desc">{p.desc}</div>
                                    </div>
                                ))}
                            </div>
                            <Tip type="success" icon="📊">
                                <strong>Exemples concrets :</strong> Netflix (600+ services, 100 déploiements/jour) · Uber (1000+ services, milliers/semaine) · WeChat (3000+ services, 1000/jour)
                            </Tip>
                            <div className="def-grid" style={{ marginTop: 14 }}>
                                {[
                                    { term: 'DevOps', desc: 'Pratique rassemblant les équipes Dev et Ops autour d\'un objectif commun via l\'automatisation des processus.' },
                                    { term: 'Microservices', desc: <>Architecture qui décompose les applications en éléments indépendants. Les microservices communiquent via des <strong>API REST basées sur HTTP</strong>.</> },
                                    { term: 'Conteneurs', desc: <>Package logiciel regroupant le code + fichiers de configuration + bibliothèques + dépendances, permettant un déploiement transparent dans tous les environnements.</> },
                                ].map(({ term, desc }) => (
                                    <div className="def-card" key={term}>
                                        <div className="def-term">{term}</div>
                                        <div className="def-desc">{desc}</div>
                                    </div>
                                ))}
                            </div>
                        </Section>
                    </div>

                    {/* ══════════════════════════════════════════════════════════════════ */}
                    {/* PARTIE 02 — APIs REST                                             */}
                    {/* ══════════════════════════════════════════════════════════════════ */}
                    <div id="part2">
                        <div className="part-header" style={{ borderLeftColor: 'var(--accent2)' }}>
                            <div><span className="part-number" style={{ color: '#c4b5fd', background: 'rgba(124,58,237,0.1)', borderColor: 'rgba(124,58,237,0.3)' }}>PARTIE 02</span></div>
                            <h2>APIs REST avec Node.js & Express.js</h2>
                        </div>

                        <Section title="Concepts essentiels : API, REST, HTTP" dotColor="var(--accent2)">
                            <div className="def-grid">
                                {[
                                    { term: 'API', desc: 'Application Programming Interface — ensemble de définitions et protocoles facilitant la création et l\'intégration de logiciels. Intermédiaire entre deux systèmes indépendants.' },
                                    { term: 'API REST', desc: <>Representational State Transfer — style architectural défini par Roy Fielding. Expose des ressources accessibles via des URLs, retournant des données en <strong>JSON, XML ou HTML</strong>.</> },
                                    { term: 'HTTP', desc: <>Hypertext Transfer Protocol — protocole de communication client/serveur fonctionnant en mode <strong>requête-réponse</strong>.</> },
                                    { term: 'Middleware Express', desc: <>Fonction qui s'exécute lors de la requête au serveur, ayant accès aux paramètres requête/réponse. Se situe <strong>entre la requête et la réponse</strong>.</> },
                                ].map(({ term, desc }) => (
                                    <div className="def-card" key={term}>
                                        <div className="def-term">{term}</div>
                                        <div className="def-desc">{desc}</div>
                                    </div>
                                ))}
                            </div>
                            <p style={{ color: 'var(--text-dim)', margin: '18px 0 10px', fontSize: '13.5px' }}><strong style={{ color: '#fff' }}>Méthodes HTTP</strong> à maîtriser :</p>
                            <div className="methods-row">
                                <div className="method-chip"><span className="method-verb get">GET</span><span>Récupérer des données (mis en cache, dans l'historique)</span></div>
                                <div className="method-chip"><span className="method-verb post">POST</span><span>Envoyer des données à traiter (non mis en cache)</span></div>
                                <div className="method-chip"><span className="method-verb put">PUT</span><span>Mettre à jour la ressource spécifiée</span></div>
                                <div className="method-chip"><span className="method-verb delete">DELETE</span><span>Supprimer la ressource spécifiée</span></div>
                                <div className="method-chip"><span className="method-verb" style={{ background: 'rgba(100,116,139,0.2)', color: '#94a3b8' }}>HEAD</span><span>Comme GET mais sans le corps de la réponse</span></div>
                                <div className="method-chip"><span className="method-verb" style={{ background: 'rgba(100,116,139,0.2)', color: '#94a3b8' }}>OPTIONS</span><span>Retourne les méthodes HTTP supportées</span></div>
                            </div>
                            <p style={{ color: 'var(--text-dim)', margin: '16px 0 8px', fontSize: '13px' }}><strong style={{ color: '#fff' }}>Codes HTTP importants :</strong></p>
                            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                                <span className="badge badge-green">200 OK</span>
                                <span className="badge badge-green">201 Created</span>
                                <span className="badge badge-yellow">401 Unauthorized</span>
                                <span className="badge badge-yellow">404 Not Found</span>
                                <span className="badge badge-red">500 Server Error</span>
                            </div>
                        </Section>

                        <Section title="Node.js & Express.js" dotColor="var(--accent2)">
                            <div className="def-grid">
                                {[
                                    { term: 'Node.js', desc: <>Environnement d'exécution <strong>single-thread, open-source, multi-plateforme</strong>. Fonctionne avec le moteur JS V8 de Google. Architecture E/S <strong>non bloquante</strong> et pilotée par les événements.</> },
                                    { term: 'Express.js', desc: <>Framework Node.js pour développer la partie <strong>Backend</strong>. Permet de développer des API REST via des méthodes get, post, put, delete pour manipuler les données.</> },
                                    { term: 'Module Node.js', desc: 'Fichier JavaScript contenant des fonctions, objets ou variables à partager entre plusieurs fichiers. Permet de modulariser et réutiliser le code.' },
                                    { term: 'Babel', desc: <>Transcompilateur qui convertit plusieurs types de code en JavaScript. Gère TypeScript et convertit les directives <code>import</code> en <code>require</code>.</> },
                                ].map(({ term, desc }) => (
                                    <div className="def-card" key={term}>
                                        <div className="def-term">{term}</div>
                                        <div className="def-desc">{desc}</div>
                                    </div>
                                ))}
                            </div>
                            <p style={{ color: 'var(--text-dim)', margin: '16px 0 10px', fontSize: '13.5px' }}><strong style={{ color: '#fff' }}>Étapes de création d'un projet Express :</strong></p>
                            <div className="flow">
                                {['1. Créer dossier projet', '2. npm init', '3. Créer index.js', '4. npm install express', '5. Configurer le port'].map((s, i, arr) => (
                                    <React.Fragment key={s}>
                                        <div className="flow-step">{s}</div>
                                        {i < arr.length - 1 && <span className="flow-arrow">→</span>}
                                    </React.Fragment>
                                ))}
                            </div>
                            <CodeBlock label="// Module export (CommonJS)" code={`// sum.js
module.exports = sum;

// Import
const sum = require('./sum');

// ES6 (nécessite Babel ou type:module)
import express from 'express';`} />
                            <table className="cmd-table" style={{ marginTop: 16 }}>
                                <thead><tr><th>Commande npm</th><th>Description</th></tr></thead>
                                <tbody>
                                    {[
                                        ['npm init', 'Crée un fichier package.json interactif'],
                                        ['npm init -y', 'Crée un package.json avec valeurs par défaut'],
                                        ['npm install', 'Installe toutes les dépendances du projet'],
                                        ['npm install express', 'Installe le framework Express'],
                                        ['npm install mongoose', 'Installe l\'ODM Mongoose pour MongoDB'],
                                        ['npm install jsonwebtoken', 'Installe la librairie JWT'],
                                        ['npm install bcryptjs', 'Installe la librairie de chiffrement bcrypt'],
                                        ['npm install nodemon', 'Redémarrage automatique du serveur'],
                                        ['npm i axios', 'Installe le client HTTP Axios'],
                                        ['npm i amqplib', 'Installe le client AMQP pour RabbitMQ'],
                                        ['node index.js', 'Lance le serveur Express'],
                                        ['npm start / npm run dev', 'Démarre selon les scripts de package.json'],
                                    ].map(([cmd, desc]) => <tr key={cmd}><td><code>{cmd}</code></td><td>{desc}</td></tr>)}
                                </tbody>
                            </table>
                        </Section>

                        <Section title="Routes CRUD REST & MongoDB" dotColor="var(--accent2)">
                            <table className="cmd-table">
                                <thead><tr><th>Route</th><th>Description</th></tr></thead>
                                <tbody>
                                    {[
                                        ['GET /equipes', 'Récupérer la liste de toutes les équipes'],
                                        ['GET /equipes/:id', 'Récupérer une équipe par son identifiant'],
                                        ['POST /equipes', 'Créer une nouvelle équipe'],
                                        ['PUT /equipes/:id', 'Modifier une équipe existante'],
                                        ['DELETE /equipes/:id', 'Supprimer une équipe'],
                                    ].map(([r, d]) => <tr key={r}><td><code>{r}</code></td><td>{d}</td></tr>)}
                                </tbody>
                            </table>
                            <div className="def-grid" style={{ marginTop: 16 }}>
                                <div className="def-card">
                                    <div className="def-term">MongoDB</div>
                                    <div className="def-desc">Base de données <strong>NoSQL orientée document</strong>. Données stockées sous forme de collections et de documents (paires clé-valeur). Alternative aux bases relationnelles SQL.</div>
                                </div>
                                <div className="def-card">
                                    <div className="def-term">Postman</div>
                                    <div className="def-desc">Plateforme API pour créer et tester des API. Permet de formuler et tester des requêtes <strong>sans écrire de code</strong> (Verbe HTTP + URI + Headers + Body).</div>
                                </div>
                            </div>
                            <CodeBlock label="// Connexion MongoDB avec Mongoose" code={`const mongoose = require('mongoose');
mongoose.set('strictQuery', true);
mongoose.connect('mongodb://localhost/bdmonapi', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}, () => { console.log('DB Connected'); });`} />
                            <table className="cmd-table" style={{ marginTop: 10 }}>
                                <thead><tr><th>Commande MongoDB</th><th>Description</th></tr></thead>
                                <tbody>
                                    {[
                                        ['mongosh', 'Ouvrir le shell MongoDB'],
                                        ['show databases', 'Afficher toutes les bases de données'],
                                        ['use <dbName>', 'Sélectionner/créer une base de données'],
                                        ['show collections', 'Afficher les collections de la base courante'],
                                        ['db.collection.find()', 'Afficher tous les documents d\'une collection'],
                                    ].map(([c, d]) => <tr key={c}><td><code>{c}</code></td><td>{d}</td></tr>)}
                                </tbody>
                            </table>
                        </Section>
                    </div>

                    {/* ══════════════════════════════════════════════════════════════════ */}
                    {/* PARTIE 03 — JWT                                                   */}
                    {/* ══════════════════════════════════════════════════════════════════ */}
                    <div id="part3">
                        <div className="part-header" style={{ borderLeftColor: 'var(--accent3)' }}>
                            <div><span className="part-number" style={{ color: '#6ee7b7', background: 'rgba(16,185,129,0.1)', borderColor: 'rgba(16,185,129,0.3)' }}>PARTIE 03</span></div>
                            <h2>Authentification avec JWT</h2>
                        </div>
                        <Section title="JWT, bcrypt et Cookies" dotColor="var(--accent3)">
                            <div className="def-grid">
                                {[
                                    { term: 'JWT – JSON Web Token', desc: <>Standard ouvert pour sécuriser les échanges d'informations entre parties. Composé de 3 parties séparées par des points : <strong>Header.Payload.Signature</strong>. Utilisé pour <strong>l'authentification sans état (stateless)</strong>.</> },
                                    { term: 'bcrypt', desc: <>Librairie de <strong>hachage de mots de passe</strong>. Utilise un salt pour protéger contre les attaques par table arc-en-ciel. <code>npm install bcryptjs</code></> },
                                    { term: 'cookie-parser', desc: 'Middleware Express pour parser les cookies. Permet de stocker le token JWT dans un cookie HTTP côté client.' },
                                    { term: 'dotenv', desc: <>Module pour charger les variables d'environnement depuis un fichier <code>.env</code>. Utilisé pour stocker la <strong>SECRET_KEY</strong> de JWT.</> },
                                ].map(({ term, desc }) => (
                                    <div className="def-card" key={term}>
                                        <div className="def-term">{term}</div>
                                        <div className="def-desc">{desc}</div>
                                    </div>
                                ))}
                            </div>
                            <p style={{ color: 'var(--text-dim)', margin: '18px 0 10px', fontSize: '13.5px' }}><strong style={{ color: '#fff' }}>Flux d'authentification JWT :</strong></p>
                            <div className="flow">
                                {['User envoie login/password', 'Vérifier avec bcrypt', 'Générer JWT', 'Stocker dans cookie', 'Middleware isAuthenticated vérifie'].map((s, i, arr) => (
                                    <React.Fragment key={s}>
                                        <div className="flow-step">{s}</div>
                                        {i < arr.length - 1 && <span className="flow-arrow">→</span>}
                                    </React.Fragment>
                                ))}
                            </div>
                            <CodeBlock label="// Middleware isAuthenticated" code={`const isAuthenticated = async (req, res, next) => {
  try {
    const { token } = req.cookies;
    if (!token) return next('Please login to access the data');
    const verify = await jwt.verify(token, process.env.SECRET_KEY);
    req.user = await userModel.findById(verify.id);
    next();
  } catch (error) { return next(error); }
};
module.exports = isAuthenticated;`} />
                            <table className="cmd-table" style={{ marginTop: 14 }}>
                                <thead><tr><th>Package</th><th>Rôle</th></tr></thead>
                                <tbody>
                                    {[
                                        ['npm install jsonwebtoken', 'Générer et vérifier les tokens JWT'],
                                        ['npm install bcryptjs', 'Hasher les mots de passe'],
                                        ['npm install cookie-parser', 'Parser les cookies de la requête'],
                                        ['npm install dotenv', 'Charger les variables d\'environnement (.env)'],
                                    ].map(([p, r]) => <tr key={p}><td><code>{p}</code></td><td>{r}</td></tr>)}
                                </tbody>
                            </table>
                            <Tip type="important" icon="🔑">
                                La <strong>SECRET_KEY</strong> doit toujours être stockée dans le fichier <code>.env</code> et ne jamais être exposée dans le code source. Le token JWT expire après un délai défini (ex: <code>expiresIn: '1d'</code>).
                            </Tip>
                        </Section>
                    </div>

                    {/* ══════════════════════════════════════════════════════════════════ */}
                    {/* PARTIE 04 — Microservices                                         */}
                    {/* ══════════════════════════════════════════════════════════════════ */}
                    <div id="part4">
                        <div className="part-header" style={{ borderLeftColor: 'var(--accent4)' }}>
                            <div><span className="part-number" style={{ color: '#fcd34d', background: 'rgba(245,158,11,0.1)', borderColor: 'rgba(245,158,11,0.3)' }}>PARTIE 04</span></div>
                            <h2>Architectures Microservices</h2>
                        </div>

                        <Section title="Monolithique vs Microservices" dotColor="var(--accent4)">
                            <table className="compare-table">
                                <thead>
                                    <tr><th>Critère</th><th>🧱 Architecture Monolithique</th><th>🔧 Architecture Microservices</th></tr>
                                </thead>
                                <tbody>
                                    <tr><td>Structure</td><td>Application en un seul bloc (war, jar, EAR, dll), même technologie, déployée dans un seul serveur d'application</td><td>Ensemble de petites unités indépendantes, chacune avec sa propre logique, BDD et serveur</td></tr>
                                    <tr><td>Déploiement</td><td>Tout changement nécessite le redéploiement de toute l'application</td><td>Services mis à jour, étendus et déployés indépendamment</td></tr>
                                    <tr><td>Scalabilité</td><td>Impossible de mettre à l'échelle uniquement une fonctionnalité</td><td>Mise à l'échelle par service (ex: Black Friday → multiplier les instances Commande)</td></tr>
                                    <tr><td>Technologie</td><td>Une seule stack technologique</td><td>Agilité technologique : chaque service peut utiliser sa propre stack</td></tr>
                                </tbody>
                            </table>
                            <p style={{ color: 'var(--accent5)', fontSize: '13.5px', margin: '16px 0 8px' }}><strong>❌ Inconvénients des microservices :</strong></p>
                            <ul className="styled-list">
                                {[
                                    'Complexité de la communication entre services (latence des appels distants)',
                                    'Plus de ressources : plusieurs bases de données et gestion de transactions',
                                    'Tests globaux difficiles',
                                    'Débogage plus complexe (chaque service a ses propres journaux)',
                                    'Ne s\'applique pas à tous les systèmes — si déploiement rare, préférer le monolithique',
                                ].map(item => <li key={item}>{item}</li>)}
                            </ul>
                        </Section>

                        <Section title="Communication entre Microservices" dotColor="var(--accent4)">
                            <div className="def-grid">
                                {[
                                    { term: 'Appel Synchrone Point à Point', desc: <>Un service appelle un autre et <strong>attend une réponse</strong> avant de continuer. Utilisé quand la réponse immédiate est nécessaire. (ex: Axios HTTP)</> },
                                    { term: 'Appel Asynchrone (Fire & Forget)', desc: <>Un service envoie un message et <strong>continue sans attendre</strong>. Implémenté via protocole <strong>AMQP</strong> (ex: RabbitMQ).</> },
                                    { term: 'Diffusion d\'Événements', desc: <>Un service envoie une notification <strong>sans savoir qui écoute</strong>, sans attendre de réponse. Pour notifier tout le système d'un événement.</> },
                                    { term: 'API Gateway', desc: <>Couche intermédiaire entre microservices et clients. <strong>Point d'entrée unique</strong>, expose les endpoints requis et équilibre la charge.</> },
                                ].map(({ term, desc }) => (
                                    <div className="def-card" key={term}>
                                        <div className="def-term">{term}</div>
                                        <div className="def-desc">{desc}</div>
                                    </div>
                                ))}
                            </div>
                        </Section>

                        <Section title="Projet Microservices e-commerce avec Node.js" dotColor="var(--accent4)">
                            <CodeBlock label="// Structure du projet" code={`expMicroservice/
├── produit-service/   ← port 4000
├── commande-service/  ← port 4001
└── auth-service/      ← port 4002`} />
                            <table className="cmd-table" style={{ marginTop: 14 }}>
                                <thead><tr><th>Service</th><th>Endpoint</th><th>Description</th></tr></thead>
                                <tbody>
                                    {[
                                        ['produit-service :4000', 'GET /produit/acheter', 'Cherche les produits par IDs et retourne leurs objets'],
                                        ['produit-service :4000', 'POST /produit/ajouter', 'Ajoute un nouveau produit à la BDD'],
                                        ['commande-service :4001', 'POST /commande/ajouter', 'Crée une commande (appelle produit-service via Axios)'],
                                        ['auth-service :4002', 'POST /auth/register', 'Crée un utilisateur (password hashé avec bcrypt)'],
                                        ['auth-service :4002', 'POST /auth/login', 'Vérifie les credentials et retourne un token JWT'],
                                    ].map(([s, e, d]) => <tr key={e}><td>{s}</td><td><code>{e}</code></td><td>{d}</td></tr>)}
                                </tbody>
                            </table>
                        </Section>

                        <Section title="RabbitMQ – Message Broker" dotColor="var(--accent4)">
                            <div className="def-grid">
                                {[
                                    { term: 'RabbitMQ', desc: <>Message broker basé sur le protocole <strong>AMQP</strong>. Transporte et route les messages depuis les <strong>publishers</strong> vers les <strong>consumers</strong>.</> },
                                    { term: 'AMQP', desc: <>Advanced Message Queuing Protocol. Avantage : <strong>n'impose pas le même langage de programmation</strong> à l'émetteur et au destinataire.</> },
                                    { term: 'Producteur (Publisher)', desc: <>Se connecte à RabbitMQ et <strong>envoie</strong> un ou plusieurs messages dans une file d'attente.</> },
                                    { term: 'Consommateur (Consumer)', desc: <>Se connecte à RabbitMQ et <strong>consomme</strong> les messages depuis une file d'attente.</> },
                                ].map(({ term, desc }) => (
                                    <div className="def-card" key={term}>
                                        <div className="def-term">{term}</div>
                                        <div className="def-desc">{desc}</div>
                                    </div>
                                ))}
                            </div>
                            <CodeBlock label="// Producteur RabbitMQ" code={`const amqp = require('amqplib');
async function connect() {
  const connection = await amqp.connect('amqp://localhost:5672');
  const channel = await connection.createChannel();
  const queue = 'file_attente1';
  await channel.assertQueue(queue);
  await channel.sendToQueue(queue, Buffer.from('Bonjour le monde'));
}
connect();`} />
                            <CodeBlock label="// Consommateur RabbitMQ" code={`async function connect() {
  const connection = await amqp.connect('amqp://localhost:5672');
  const channel = await connection.createChannel();
  const queue = 'file_attente1';
  await channel.assertQueue(queue);
  await channel.consume(queue, (msg) => {
    console.log('[x] Received:', msg.content.toString());
    channel.ack(msg); // ← Confirmer la réception
  });
}
connect();`} />
                            <table className="cmd-table" style={{ marginTop: 14 }}>
                                <thead><tr><th>Commande / URL</th><th>Description</th></tr></thead>
                                <tbody>
                                    {[
                                        ['npm i amqplib', 'Installer le client AMQP pour Node.js'],
                                        ['rabbitmq-plugins enable rabbitmq_management', 'Activer l\'interface web de gestion'],
                                        ['http://localhost:15672', 'Interface web (login: guest / guest)'],
                                        ['amqp://localhost:5672', 'Port de connexion RabbitMQ depuis Node.js'],
                                    ].map(([c, d]) => <tr key={c}><td><code>{c}</code></td><td>{d}</td></tr>)}
                                </tbody>
                            </table>
                        </Section>
                    </div>

                    {/* ══════════════════════════════════════════════════════════════════ */}
                    {/* PARTIE 05 — Docker                                                */}
                    {/* ══════════════════════════════════════════════════════════════════ */}
                    <div id="part5">
                        <div className="part-header" style={{ borderLeftColor: '#06b6d4' }}>
                            <div><span className="part-number" style={{ color: '#67e8f9', background: 'rgba(6,182,212,0.1)', borderColor: 'rgba(6,182,212,0.3)' }}>PARTIE 05</span></div>
                            <h2>Docker & Conteneurisation</h2>
                        </div>

                        <Section title="Terminologie Docker" dotColor="#06b6d4">
                            <div className="def-grid">
                                {[
                                    { term: 'Docker', desc: <>Plateforme de conteneurs open source lancée en 2013. Crée facilement des conteneurs et applications basées sur des conteneurs. Supporte <strong>Linux, Windows et Mac</strong>.</> },
                                    { term: 'Conteneurisation', desc: <>Virtualisation qui rassemble le code + bibliothèques + frameworks + dépendances dans un <strong>conteneur isolé</strong>, permettant une exécution cohérente dans tous les environnements.</> },
                                    { term: 'Image Docker', desc: <>Modèle en <strong>lecture seule</strong> pour créer des conteneurs. Composée de couches successives contenant toutes les installations, dépendances et code d'application.</> },
                                    { term: 'Conteneur Docker', desc: <><strong>Instance d'une image</strong>. Espace dans lequel une application tourne avec son propre environnement d'exécution et ses propres répertoires.</> },
                                    { term: 'Docker Daemon (dockerd)', desc: 'Serveur Docker qui écoute les requêtes de l\'API et gère les objets Docker (images, conteneurs, réseaux, volumes).' },
                                    { term: 'Docker Hub', desc: 'Registre public gratuit (hub.docker.com). ~100 000 images. Docker recherche les images ici par défaut.' },
                                    { term: 'Registre Docker', desc: 'Système pour héberger, pousser et extraire des images. Exemples : Docker Hub, Amazon ECR, Google Container Registry.' },
                                    { term: 'VM vs Conteneur', desc: 'VM = OS complet inclus (lourd, lent). Conteneur = partage le noyau OS (léger, démarre vite, moins de ressources).' },
                                ].map(({ term, desc }) => (
                                    <div className="def-card" key={term}>
                                        <div className="def-term">{term}</div>
                                        <div className="def-desc">{desc}</div>
                                    </div>
                                ))}
                            </div>
                        </Section>

                        <Section title="Commandes Docker – Images & Conteneurs" dotColor="#06b6d4">
                            <p style={{ color: 'var(--accent)', fontSize: '12px', fontFamily: "'JetBrains Mono',monospace", marginBottom: 8 }}>IMAGES</p>
                            <table className="cmd-table">
                                <thead><tr><th>Commande</th><th>Description</th></tr></thead>
                                <tbody>
                                    {[
                                        ['docker image ls', 'Lister toutes les images locales'],
                                        ['docker images', 'Alias de docker image ls'],
                                        ['docker pull <image>', 'Télécharger une image depuis un registre'],
                                        ['docker push <image>', 'Envoyer une image dans un registre'],
                                        ['docker rmi <image>', 'Supprimer une image locale'],
                                        ['docker build -t <nom> .', 'Construire une image depuis le Dockerfile (dossier courant)'],
                                        ['docker login', 'Se connecter à Docker Hub'],
                                    ].map(([c, d]) => <tr key={c}><td><code>{c}</code></td><td>{d}</td></tr>)}
                                </tbody>
                            </table>
                            <p style={{ color: 'var(--accent)', fontSize: '12px', fontFamily: "'JetBrains Mono',monospace", margin: '16px 0 8px' }}>CONTENEURS</p>
                            <table className="cmd-table">
                                <thead><tr><th>Commande</th><th>Description</th></tr></thead>
                                <tbody>
                                    {[
                                        ['docker run --name <nom> <img>', 'Créer et démarrer un conteneur avec un nom'],
                                        ['docker run -p 3000:3000 <img>', 'Mapper les ports hôte:conteneur'],
                                        ['docker run -d <img>', 'Démarrer en mode détaché (arrière-plan)'],
                                        ['docker run -e VAR=val <img>', 'Passer une variable d\'environnement'],
                                        ['docker ps', 'Lister les conteneurs actifs'],
                                        ['docker ps -a', 'Lister TOUS les conteneurs (actifs et arrêtés)'],
                                        ['docker stop <id>', 'Arrêter un conteneur'],
                                        ['docker start <id>', 'Démarrer un conteneur arrêté'],
                                        ['docker restart <id>', 'Redémarrer un conteneur'],
                                        ['docker rm <id>', 'Supprimer un conteneur'],
                                        ['docker logs <id>', 'Afficher les logs d\'un conteneur'],
                                        ['docker version', 'Afficher la version Docker'],
                                    ].map(([c, d]) => <tr key={c}><td><code>{c}</code></td><td>{d}</td></tr>)}
                                </tbody>
                            </table>
                            <Tip type="info" icon="💡">
                                <strong>Exemple MySQL :</strong> <code>docker run --name some-mysql -e MYSQL_ROOT_PASSWORD=123 -p 3306:3309 -d mysql:latest</code>
                            </Tip>
                        </Section>

                        <Section title="Dockerfile – Instructions essentielles" dotColor="#06b6d4">
                            <div className="def-card" style={{ marginBottom: 14 }}>
                                <div className="def-term">Dockerfile</div>
                                <div className="def-desc">Fichier listant les instructions à exécuter pour <strong>construire (build) une image Docker</strong>. Lu de haut en bas lors du processus de construction.</div>
                            </div>
                            <table className="cmd-table">
                                <thead><tr><th>Instruction</th><th>Description</th></tr></thead>
                                <tbody>
                                    {[
                                        ['FROM <image>', 'Spécifier l\'image de base (ex: FROM node:16)'],
                                        ['WORKDIR /app', 'Définir le répertoire de travail dans le conteneur'],
                                        ['COPY <src> <dest>', 'Copier des fichiers depuis la machine locale vers le conteneur'],
                                        ['ADD <src> <dest>', 'Similaire à COPY, avec support des URLs et archives tar'],
                                        ['RUN <cmd>', 'Exécuter une commande lors du BUILD (ex: RUN npm install)'],
                                        ['ENV VAR=valeur', 'Définir une variable d\'environnement'],
                                        ['EXPOSE <port>', 'Documenter le port exposé par le conteneur'],
                                        ['CMD ["node", "index.js"]', 'Commande exécutée au démarrage du conteneur'],
                                        ['ENTRYPOINT ["cmd"]', 'Point d\'entrée toujours exécuté au démarrage'],
                                        ['.dockerignore', 'Exclure des fichiers de l\'image (ex: node_modules) — analogue au .gitignore'],
                                    ].map(([c, d]) => <tr key={c}><td><code>{c}</code></td><td>{d}</td></tr>)}
                                </tbody>
                            </table>
                            <CodeBlock label="// Dockerfile – Application Node.js" code={`FROM node:16
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3000
CMD ["node", "index.js"]`} />
                            <CodeBlock label="// Construire et lancer" code={`docker build -t <image-name> .
docker run -p 3000:3000 <image-name>`} />
                            <Tip type="important" icon="⚠️">
                                Pour Azure, utiliser <strong>node:14-alpine</strong> dans les Dockerfiles (meilleure compatibilité que node:latest).
                            </Tip>
                        </Section>

                        <Section title="Docker Compose" dotColor="#06b6d4">
                            <div className="def-card" style={{ marginBottom: 14 }}>
                                <div className="def-term">Docker Compose</div>
                                <div className="def-desc">Outil pour définir et exécuter des applications Docker <strong>multi-conteneurs</strong>. Fonctionne depuis un fichier <code>docker-compose.yml</code> définissant tous les services.</div>
                            </div>
                            <CodeBlock label="// Structure docker-compose.yml" code={`version: '3.9'
services:
  service1:
    build: ./service1
    container_name: service1
    ports:
      - "5000:4000"
    volumes:
      - /app/node_modules
    depends_on:
      - db`} />
                            <Tip type="danger" icon="🔴">
                                <strong>Important !</strong> Dans docker-compose, remplacer <code>localhost:port</code> par <code>nom_du_service:port</code>.<br />
                                Ex: <code>"mongodb://localhost/produit"</code> → <code>"mongodb://db:27017/produit"</code>
                            </Tip>
                            <table className="cmd-table" style={{ marginTop: 14 }}>
                                <thead><tr><th>Commande Docker Compose</th><th>Description</th></tr></thead>
                                <tbody>
                                    {[
                                        ['docker-compose build', 'Construire les images des services'],
                                        ['docker-compose up', 'Démarrer tous les services (build si nécessaire)'],
                                        ['docker-compose up -d', 'Démarrer en mode détaché (arrière-plan)'],
                                        ['docker-compose up --build', 'Reconstruire les images avant de démarrer'],
                                        ['docker-compose down', 'Arrêter et supprimer les conteneurs/réseaux'],
                                        ['docker-compose stop', 'Arrêter les conteneurs sans les supprimer'],
                                        ['docker-compose ps', 'Lister les conteneurs du compose'],
                                        ['docker-compose rm', 'Supprimer les conteneurs stoppés'],
                                        ['docker-compose config', 'Valider la syntaxe du docker-compose.yml'],
                                        ['docker-compose logs', 'Voir les logs de tous les services'],
                                    ].map(([c, d]) => <tr key={c}><td><code>{c}</code></td><td>{d}</td></tr>)}
                                </tbody>
                            </table>
                        </Section>
                    </div>

                    {/* ══════════════════════════════════════════════════════════════════ */}
                    {/* PARTIE 06 — Azure                                                 */}
                    {/* ══════════════════════════════════════════════════════════════════ */}
                    <div id="part6">
                        <div className="part-header" style={{ borderLeftColor: 'var(--accent5)' }}>
                            <div><span className="part-number" style={{ color: '#fca5a5', background: 'rgba(239,68,68,0.1)', borderColor: 'rgba(239,68,68,0.3)' }}>PARTIE 06</span></div>
                            <h2>Déploiement sur Azure Cloud</h2>
                        </div>
                        <Section title="Azure Cloud & Azure App Service" dotColor="var(--accent5)">
                            <div className="def-grid">
                                <div className="def-card">
                                    <div className="def-term">Microsoft Azure</div>
                                    <div className="def-desc">Plateforme cloud de Microsoft offrant des services IaaS, PaaS et SaaS. Propose des régions, zones de disponibilité, groupes de ressources et Azure Resource Manager.</div>
                                </div>
                                <div className="def-card">
                                    <div className="def-term">Azure App Service</div>
                                    <div className="def-desc">Service Azure pour créer rapidement des applications web et mobiles. Déploie sur une infrastructure cloud <strong>évolutive et fiable</strong>.</div>
                                </div>
                            </div>
                            <p style={{ color: 'var(--text-dim)', margin: '14px 0 10px', fontSize: '13.5px' }}><strong style={{ color: '#fff' }}>Étapes de déploiement sur Azure App Service :</strong></p>
                            <div className="flow">
                                {['1. Créer images Docker localement', '2. Push images sur Docker Hub', '3. Créer Web App Azure', '4. Configurer pull depuis Docker Hub'].map((s, i, arr) => (
                                    <React.Fragment key={s}>
                                        <div className="flow-step">{s}</div>
                                        {i < arr.length - 1 && <span className="flow-arrow">→</span>}
                                    </React.Fragment>
                                ))}
                            </div>
                            <table className="cmd-table" style={{ marginTop: 16 }}>
                                <thead><tr><th>Commande</th><th>Description</th></tr></thead>
                                <tbody>
                                    {[
                                        ['docker login', 'Se connecter à Docker Hub'],
                                        ['docker-compose up', 'Construire et démarrer les conteneurs localement'],
                                        ['docker images', 'Vérifier les images créées'],
                                        ['docker push user/repo:tag', 'Envoyer une image vers Docker Hub'],
                                        ['docker push user/app:produits.v1', 'Pousser le service produits'],
                                        ['docker push user/app:commande.v1', 'Pousser le service commande'],
                                        ['docker push user/app:auth.v1', 'Pousser le service authentification'],
                                    ].map(([c, d]) => <tr key={c}><td><code>{c}</code></td><td>{d}</td></tr>)}
                                </tbody>
                            </table>
                            <CodeBlock label="// Format de nommage pour Docker Hub" code={`nom_utilisateur/nom_repository:tag
# Exemple:
ofpptdigital/ecommerce-app:produits.v1`} />
                            <Tip type="info" icon="ℹ️">
                                <strong>Configuration Azure App Service multi-conteneurs :</strong> Options = Docker Compose · Source = Docker Hub · Type d'accès = Public · Activer Déploiement Continu · Paramètre <code>WEBSITES_ENABLE_APP_SERVICE_STORAGE = true</code>
                            </Tip>
                            <Tip type="important" icon="⚠️">
                                Pour Azure, remplacer les chemins locaux <code>.</code> par <code>{`$\{WEBAPP_STORAGE_HOME}`}</code> dans docker-compose.yml :<br />
                                <code>{`build: $\{WEBAPP_STORAGE_HOME}/produit-service`}</code>
                            </Tip>
                        </Section>
                    </div>

                    {/* ══════════════════════════════════════════════════════════════════ */}
                    {/* PARTIE 07 — Synthèse                                              */}
                    {/* ══════════════════════════════════════════════════════════════════ */}
                    <div id="part7">
                        <div className="part-header" style={{ borderLeftColor: '#a78bfa' }}>
                            <div><span className="part-number" style={{ color: '#a78bfa', background: 'rgba(167,139,250,0.1)', borderColor: 'rgba(167,139,250,0.3)' }}>SYNTHÈSE</span></div>
                            <h2>Toutes les Commandes</h2>
                        </div>

                        <Section title="Node.js / NPM" dotColor="#a78bfa">
                            <table className="cmd-table">
                                <thead><tr><th>Commande</th><th>Description</th></tr></thead>
                                <tbody>
                                    {[
                                        ['node -v', 'Vérifier la version Node.js'],
                                        ['npm -v', 'Vérifier la version NPM'],
                                        ['npm init', 'Créer un package.json interactif'],
                                        ['npm init -y', 'Créer un package.json avec valeurs par défaut'],
                                        ['npm install', 'Installer toutes les dépendances'],
                                        ['npm install express', 'Installer Express'],
                                        ['npm install mongodb', 'Installer le driver MongoDB'],
                                        ['npm install mongoose', 'Installer Mongoose (ODM)'],
                                        ['npm install jsonwebtoken', 'Installer JWT'],
                                        ['npm install bcryptjs', 'Installer bcrypt'],
                                        ['npm install nodemon', 'Installer nodemon'],
                                        ['npm i axios', 'Installer Axios (HTTP client)'],
                                        ['npm i amqplib', 'Installer AMQP client (RabbitMQ)'],
                                        ['node index.js', 'Lancer le serveur directement'],
                                        ['npm start / npm run dev', 'Démarrer le projet'],
                                    ].map(([c, d]) => <tr key={c}><td><code>{c}</code></td><td>{d}</td></tr>)}
                                </tbody>
                            </table>
                        </Section>

                        <Section title="🗺️ Cheat Sheet — Tout le module en un coup d'œil" dotColor="#a78bfa">
                            <div className="cheat-grid">
                                {[
                                    { color: 'var(--accent)', border: 'rgba(0,212,255,0.2)', title: '☁️ CLOUD MODELS', items: ['IaaS → vous gérez l\'OS & apps', 'PaaS → vous gérez uniquement les apps', 'SaaS → vous utilisez uniquement', 'Public / Privé / Hybride'] },
                                    { color: '#c4b5fd', border: 'rgba(124,58,237,0.2)', title: '🧩 CLOUD NATIVE', items: ['Microservices → petits services indépendants', 'Conteneurs → empaquetage isolé', 'CD → pipelines automatisés', 'IaC → infrastructure en code'] },
                                    { color: '#6ee7b7', border: 'rgba(16,185,129,0.2)', title: '⚡ API REST', items: ['GET → récupérer (cacheable)', 'POST → créer (non cacheable)', 'PUT → mettre à jour', 'DELETE → supprimer'] },
                                    { color: '#fcd34d', border: 'rgba(245,158,11,0.2)', title: '🔐 JWT AUTH', items: ['Header.Payload.Signature', 'bcrypt → hasher les mots de passe', 'SECRET_KEY dans .env', 'Middleware isAuthenticated'] },
                                    { color: '#67e8f9', border: 'rgba(6,182,212,0.2)', title: '🐳 DOCKER', items: ['Image → modèle lecture seule', 'Conteneur → instance d\'une image', 'Dockerfile → instructions de build', 'Compose → multi-conteneurs'] },
                                    { color: '#fca5a5', border: 'rgba(239,68,68,0.2)', title: '🔧 MICROSERVICES', items: ['RabbitMQ → message broker AMQP', 'Axios → appels HTTP entre services', 'API Gateway → point d\'entrée unique', 'localhost → nom_service dans compose'] },
                                    { color: '#a78bfa', border: 'rgba(167,139,250,0.2)', title: '🚀 AZURE DEPLOY', items: ['Build image → docker build', 'Push Docker Hub → docker push', 'Azure App Service → créer Web App', 'Nommage: user/repo:tag'] },
                                ].map(({ color, border, title, items }) => (
                                    <div className="cheat-card" key={title} style={{ border: `1px solid ${border}` }}>
                                        <p className="cheat-title" style={{ color }}>{title}</p>
                                        <ul className="styled-list">
                                            {items.map(item => <li key={item}>{item}</li>)}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                        </Section>
                    </div>

                    {/* ══════════════════════════════════════════════════════════════════ */}
                    {/* PARTIE 08 — Examens Corrigés                                      */}
                    {/* ══════════════════════════════════════════════════════════════════ */}
                    <div id="part8">
                        <div className="part-header" style={{ borderLeftColor: '#f472b6' }}>
                            <div><span className="part-number" style={{ color: '#f9a8d4', background: 'rgba(244,114,182,0.1)', borderColor: 'rgba(244,114,182,0.3)' }}>EXAMENS</span></div>
                            <h2>📝 Examens Corrigés – 3 Exemples</h2>
                        </div>

                        {/* ── EXEMPLE 1 ── */}
                        <div className="part-header" style={{ borderLeftColor: 'var(--accent)', marginTop: 10 }}>
                            <div><span className="part-number">EXEMPLE 1</span></div>
                            <h2>Cloud Native – Concepts & Node.js Modules</h2>
                        </div>

                        <Section title="Exercice 1 – Questions théoriques (5 pts)">
                            <p style={{ color: 'var(--accent)', fontFamily: "'JetBrains Mono',monospace", fontSize: 12, marginBottom: 10 }}>Q1 — Cloud Privé Interne vs Cloud Privé Hébergé</p>
                            <div className="def-grid">
                                <div className="def-card">
                                    <div className="def-term">Cloud Privé Interne</div>
                                    <div className="def-desc">L'infrastructure est hébergée <strong>dans les locaux de l'entreprise</strong> (on-premise). L'entreprise possède et gère elle-même les serveurs, le réseau et la virtualisation.</div>
                                </div>
                                <div className="def-card">
                                    <div className="def-term">Cloud Privé Hébergé</div>
                                    <div className="def-desc">L'infrastructure est hébergée <strong>dans un datacenter tiers</strong> (hors site), mais reste dédiée à un seul client avec un accès isolé.</div>
                                </div>
                            </div>
                            <p style={{ color: 'var(--accent)', fontFamily: "'JetBrains Mono',monospace", fontSize: 12, margin: '16px 0 10px' }}>Q3 — Les 4 piliers d'une application Cloud Native</p>
                            <div className="pillar-grid">
                                {[
                                    { icon: '🧩', title: 'Microservices', desc: 'Décomposition en petits services indépendants' },
                                    { icon: '📦', title: 'Conteneurs', desc: 'Empaquetage et isolation (Docker)' },
                                    { icon: '🔄', title: 'Livraison Continue', desc: 'Pipelines CI/CD automatisés' },
                                    { icon: '📝', title: 'IaC', desc: 'Infrastructure as Code' },
                                ].map(p => (
                                    <div className="pillar-card" key={p.title}>
                                        <div className="pillar-icon">{p.icon}</div>
                                        <div className="pillar-title">{p.title}</div>
                                        <div className="pillar-desc">{p.desc}</div>
                                    </div>
                                ))}
                            </div>
                        </Section>

                        <Section title="Exercice 4 – Module convertisseur.js (5 pts)">
                            <CodeBlock label="// convertisseur.js" code={`function toDirham(euro) {
  const taux = 11;
  return euro * taux;
}
module.exports = toDirham;`} />
                            <CodeBlock label="// server.js" code={`const toDirham = require('./convertisseur');
const montant = 50;
const resultat = toDirham(montant);
console.log(\`\${montant} Euros = \${resultat} Dirhams\`);
// Affiche : 50 Euros = 550 Dirhams`} />
                            <CodeBlock label="// convertisseur.js — deux fonctions exportées" code={`function toDirham(euro) { return euro * 11; }
function toEuro(dirham) { return dirham / 11; }
module.exports = { toDirham, toEuro };`} />
                            <CodeBlock label="// server.js — déstructuration de l'import" code={`const { toDirham, toEuro } = require('./convertisseur');
console.log(toDirham(50));  // 550
console.log(toEuro(550));   // 50`} />
                            <Tip type="important" icon="⚠️">
                                Quand on exporte un <strong>objet</strong> avec <code>module.exports = {'{}'}</code>, l'import doit utiliser la <strong>déstructuration</strong> <code>const {'{func1, func2}'} = require(...)</code> pour accéder aux fonctions directement.
                            </Tip>
                        </Section>

                        <Section title="Exercice 5 – Serveur Node.js de base (3 pts)">
                            <CodeBlock label="// server.js" code={`const http = require('http');
const PORT = process.env.APP_PORT || 8080;

const server = http.createServer((req, res) => {
  res.end('Serveur Cloud Native opérationnel');
});

server.listen(PORT, () => {
  console.log(\`Serveur Cloud Native actif sur le port : \${PORT}\`);
});`} />
                            <Tip type="info" icon="💡">
                                <code>process.env.APP_PORT</code> lit la variable d'environnement <code>APP_PORT</code>. L'opérateur <code>||</code> signifie : si elle n'existe pas, utiliser <code>8080</code> par défaut.
                            </Tip>
                        </Section>

                        {/* ── EXEMPLE 2 ── */}
                        <div className="part-header" style={{ borderLeftColor: 'var(--accent2)', marginTop: 30 }}>
                            <div><span className="part-number" style={{ color: '#c4b5fd', background: 'rgba(124,58,237,0.1)', borderColor: 'rgba(124,58,237,0.3)' }}>EXEMPLE 2</span></div>
                            <h2>APIs REST Express + MongoDB (stockDB)</h2>
                        </div>

                        <Section title="Exercice 1 – Questions théoriques (5 pts)" dotColor="var(--accent2)">
                            <p style={{ color: 'var(--accent)', fontFamily: "'JetBrains Mono',monospace", fontSize: 12, marginBottom: 10 }}>Q1 — CRUD et méthodes HTTP</p>
                            <table className="compare-table">
                                <thead><tr><th>Opération CRUD</th><th>Méthode HTTP</th><th>Description</th></tr></thead>
                                <tbody>
                                    <tr><td>Create</td><td><span className="badge badge-yellow">POST</span></td><td>Ajouter une nouvelle ressource</td></tr>
                                    <tr><td>Read</td><td><span className="badge badge-green">GET</span></td><td>Récupérer une ou plusieurs ressources</td></tr>
                                    <tr><td>Update</td><td><span className="badge badge-blue">PUT</span></td><td>Mettre à jour une ressource existante</td></tr>
                                    <tr><td>Delete</td><td><span className="badge badge-red">DELETE</span></td><td>Supprimer une ressource</td></tr>
                                </tbody>
                            </table>
                            <Tip type="info" icon="💡" style={{ marginTop: 14 }}>
                                <strong>Rôle de <code>app.use(express.json())</code> :</strong> Ce middleware parse automatiquement le corps (body) des requêtes HTTP au format JSON et le rend accessible via <code>req.body</code>. Sans lui, <code>req.body</code> serait <code>undefined</code> pour les requêtes POST/PUT.
                            </Tip>
                        </Section>

                        <Section title="Exercice 3 – Route GET /produits/:nom (4 pts)" dotColor="var(--accent2)">
                            <CodeBlock label="// Route GET — rechercher un produit par nom dans produits.json" code={`app.get('/produits/:nom', (req, res) => {
  const nom = req.params.nom;
  const data = fs.readFileSync('./produits.json', 'utf-8');
  const produits = JSON.parse(data);
  const produit = produits.find(p => p.nom === nom);
  if (!produit) {
    return res.status(404).json({ message: \`Produit "\${nom}" non trouvé\` });
  }
  res.json(produit);
});`} />
                        </Section>

                        <Section title="Exercice 4 – Route POST /produits (5 pts)" dotColor="var(--accent2)">
                            <CodeBlock label="// Route POST — ajouter un produit dans la collection articles (MongoDB)" code={`app.use(express.json());

app.post('/produits', async (req, res) => {
  try {
    const { nom, prix } = req.body;
    if (!nom || !prix) {
      return res.status(400).json({ message: "Le nom et le prix sont obligatoires" });
    }
    const result = await db.collection('articles').insertOne({ nom, prix });
    res.status(201).json({ message: "Produit ajouté avec succès", id: result.insertedId });
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur", error });
  }
});`} />
                        </Section>

                        <Section title="Exercice 5 – Route GET /produits/chercher?prix (3 pts)" dotColor="var(--accent2)">
                            <Tip type="important" icon="⚠️">
                                La route <code>/produits/chercher</code> doit être déclarée <strong>AVANT</strong> <code>/produits/:nom</code> sinon Express interprétera "chercher" comme un <code>:nom</code>.
                            </Tip>
                            <CodeBlock label="// Route GET — filtrer les produits par prix (query param)" code={`app.get('/produits/chercher', async (req, res) => {
  try {
    const prixMin = parseFloat(req.query.prix) || 0;
    const produits = await db.collection('articles')
      .find({ prix: { $gt: prixMin } })
      .toArray();
    res.json(produits);
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur", error });
  }
});`} />
                            <Tip type="info" icon="💡">
                                <code>$gt</code> = "greater than". Pour supérieur ou égal : <code>$gte</code>. Le paramètre URL est lu avec <code>req.query.prix</code> et converti en nombre avec <code>parseFloat()</code>.
                            </Tip>
                        </Section>

                        {/* ── EXEMPLE 3 ── */}
                        <div className="part-header" style={{ borderLeftColor: 'var(--accent3)', marginTop: 30 }}>
                            <div><span className="part-number" style={{ color: '#6ee7b7', background: 'rgba(16,185,129,0.1)', borderColor: 'rgba(16,185,129,0.3)' }}>EXEMPLE 3</span></div>
                            <h2>APIs REST Express + MongoDB (MonAPI / patients)</h2>
                        </div>

                        <Section title="Exercice 3 – Route GET /patients/:id (4 pts)" dotColor="var(--accent3)">
                            <CodeBlock label="// Route GET — récupérer un patient par ID depuis patients.json" code={`app.get('/patients/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const data = fs.readFileSync('./patients.json', 'utf-8');
  const patients = JSON.parse(data);
  const patient = patients.find(p => p.id === id);
  if (!patient) {
    return res.status(404).json({ message: \`Patient avec l'ID \${id} non trouvé\` });
  }
  res.json(patient);
});`} />
                            <Tip type="info" icon="💡">
                                <code>req.params.id</code> retourne toujours une <strong>chaîne de caractères</strong>. Il faut le convertir avec <code>parseInt()</code> pour comparer avec des IDs numériques dans le JSON.
                            </Tip>
                        </Section>

                        <Section title="Exercice 4 – Route PUT /patients/:id (5 pts)" dotColor="var(--accent3)">
                            <CodeBlock label="// Route PUT — modifier le téléphone d'un patient" code={`app.put('/patients/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { telephone } = req.body;
    const patientExistant = await db.collection('rendezvous').findOne({ id });
    if (!patientExistant) {
      return res.status(404).json({ message: \`Patient avec l'ID \${id} non trouvé\` });
    }
    await db.collection('rendezvous').updateOne(
      { id },
      { $set: { telephone } }
    );
    res.status(201).json({ message: "Numéro de téléphone mis à jour avec succès" });
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur", error });
  }
});`} />
                            <Tip type="important" icon="⚠️">
                                <code>$set</code> est l'opérateur MongoDB pour <strong>modifier uniquement les champs spécifiés</strong> sans écraser tout le document.
                            </Tip>
                        </Section>

                        <Section title="Exercice 5 – Route GET /patients/chercher?age (3 pts)" dotColor="var(--accent3)">
                            <CodeBlock label="// Route GET — filtrer les patients par âge (query param)" code={`app.get('/patients/chercher', async (req, res) => {
  try {
    const ageMax = parseInt(req.query.age) || 100;
    const patients = await db.collection('rendezvous')
      .find({ age: { $lt: ageMax } })
      .toArray();
    res.json(patients);
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur", error });
  }
});`} />
                            <Tip type="info" icon="💡">
                                <strong>Opérateurs MongoDB :</strong> <code>$gt</code> › supérieur à | <code>$gte</code> › supérieur ou égal | <code>$lt</code> › inférieur à | <code>$lte</code> › inférieur ou égal
                            </Tip>
                        </Section>

                    </div>{/* end part8 */}
                </div>{/* end container */}

                <footer>
                    M214 – Créer une Application Cloud Native · OFPPT · Filière Développement Digital – Web Full Stack<br />
                    <span style={{ color: 'var(--accent)', marginTop: 6, display: 'inline-block' }}>Bonne chance pour ton examen ! 🎯</span>
                </footer>
            </div>
        </>
    );
}