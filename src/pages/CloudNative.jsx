import React from 'react';

const CloudNative = ({ currentChapter, currentMode }) => {
    return (
        <div style={{ maxWidth: '1100px', margin: '0 auto', paddingBottom: '4rem' }}>
            <header style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
                <h1 className="module-title-main">Résumé de cours – Créer une application Cloud Native</h1>
                <p style={{ maxWidth: '800px', margin: '0.5rem auto 0' }}>
                    Maîtrisez les concepts du Cloud, l'architecture Cloud Native, les microservices et le développement d'APIs REST avec Node.js.
                </p>
            </header>

            {/* ============================ CHAPITRE 1 ============================ */}
            {currentChapter === 'Définir le Cloud' && (
                <section style={{ marginBottom: '3rem' }}>
                    <h2 className="text-center section-title">1. Définir le Cloud</h2>

                    {currentMode === 'Cours' && (
                        <div className="glass-card" style={{ marginTop: '1.5rem' }}>
                            <h3>1.A – Cours</h3>
                            
                            <h4>1.1 Concept du cloud et ses avantages</h4>
                            <p>Le terme <strong>« cloud »</strong> désigne les serveurs accessibles sur Internet, ainsi que les logiciels et bases de données qui fonctionnent sur ces serveurs, hébergés dans des datacenters mondiaux.</p>
                            
                            <div className="info-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem', marginTop: '1rem' }}>
                                <div className="info-box" style={{ padding: '1rem', background: 'rgba(59, 130, 246, 0.05)', borderRadius: '12px', borderLeft: '4px solid var(--primary)' }}>
                                    <strong>Accessibilité</strong>
                                    <p style={{ margin: '0.5rem 0 0', fontSize: '0.9rem' }}>Accès aux fichiers depuis n'importe quel appareil (ex: Instagram, Gmail).</p>
                                </div>
                                <div className="info-box" style={{ padding: '1rem', background: 'rgba(139, 92, 246, 0.05)', borderRadius: '12px', borderLeft: '4px solid var(--secondary)' }}>
                                    <strong>Réduction des coûts</strong>
                                    <p style={{ margin: '0.5rem 0 0', fontSize: '0.9rem' }}>Pas besoin de gérer des serveurs physiques en interne.</p>
                                </div>
                                <div className="info-box" style={{ padding: '1rem', background: 'rgba(244, 63, 94, 0.05)', borderRadius: '12px', borderLeft: '4px solid var(--accent)' }}>
                                    <strong>Maintenance</strong>
                                    <p style={{ margin: '0.5rem 0 0', fontSize: '0.9rem' }}>Gérée entièrement par le fournisseur de cloud.</p>
                                </div>
                            </div>

                            <h4 style={{ marginTop: '2rem' }}>1.2 Caractéristiques essentielles</h4>
                            <ul className="premium-list">
                                <li><strong>Libre-service à la demande :</strong> Capacité de provisionner des ressources sans interaction humaine.</li>
                                <li><strong>Service mesurable :</strong> Paiement à l'usage (Pay-as-you-go).</li>
                                <li><strong>Mutualisation des ressources :</strong> Les ressources sont partagées entre plusieurs clients.</li>
                                <li><strong>Élasticité rapide :</strong> Capacité de monter ou descendre en charge instantanément.</li>
                            </ul>

                            <h4 style={{ marginTop: '2rem' }}>1.3 Modèles de déploiement</h4>
                            <div className="table-container" style={{ overflowX: 'auto' }}>
                                <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1rem' }}>
                                    <thead>
                                        <tr style={{ background: 'var(--primary)', color: 'white' }}>
                                            <th style={{ padding: '0.75rem', textAlign: 'left', borderTopLeftRadius: '8px' }}>Type de Cloud</th>
                                            <th style={{ padding: '0.75rem', textAlign: 'left', borderTopRightRadius: '8px' }}>Description</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td style={{ padding: '0.75rem', borderBottom: '1px solid #eee' }}><strong>Public</strong></td>
                                            <td style={{ padding: '0.75rem', borderBottom: '1px solid #eee' }}>Infrastructure appartenant à un fournisseur tiers (AWS, Azure, Google Cloud).</td>
                                        </tr>
                                        <tr>
                                            <td style={{ padding: '0.75rem', borderBottom: '1px solid #eee' }}><strong>Privé</strong></td>
                                            <td style={{ padding: '0.75rem', borderBottom: '1px solid #eee' }}>Environnement spécifique à un utilisateur ou groupe, derrière un pare-feu.</td>
                                        </tr>
                                        <tr>
                                            <td style={{ padding: '0.75rem' }}><strong>Hybride</strong></td>
                                            <td style={{ padding: '0.75rem' }}>Combinaison de clouds publics et privés connectés via LAN/VPN.</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>

                            <h4 style={{ marginTop: '2rem' }}>1.4 Modèles de services (IaaS, PaaS, SaaS)</h4>
                            <ul>
                                <li><strong>IaaS :</strong> Virtualisation, stockage, réseaux. L'utilisateur gère l'OS. <em>(Ex: AWS EC2, Azure VM)</em></li>
                                <li><strong>PaaS :</strong> Infrastructure + OS. L'utilisateur gère uniquement le code. <em>(Ex: Google App Engine)</em></li>
                                <li><strong>SaaS :</strong> Application complète via navigateur. <em>(Ex: Office 365, Zoom)</em></li>
                            </ul>
                        </div>
                    )}

                    {currentMode === 'EFM' && (
                        <div className="glass-card" style={{ marginTop: '1.5rem' }}>
                            <h3>1.B – EFM (Questions de révision)</h3>
                            <div className="qa-section">
                                <div className="qa-item" style={{ marginBottom: '1.5rem' }}>
                                    <p style={{ fontWeight: 600, color: 'var(--primary)' }}>Q1. Quelle est la différence entre IaaS et PaaS ?</p>
                                    <p>En IaaS, vous gérez l'OS et l'environnement d'exécution. En PaaS, le fournisseur gère tout sauf votre code applicatif.</p>
                                </div>
                                <div className="qa-item">
                                    <p style={{ fontWeight: 600, color: 'var(--primary)' }}>Q2. Citez deux caractéristiques essentielles du cloud selon le NIST.</p>
                                    <p>Élasticité rapide et Service mesurable.</p>
                                </div>
                            </div>
                        </div>
                    )}
                </section>
            )}

            {/* ============================ CHAPITRE 2 ============================ */}
            {currentChapter === 'Définir l’approche Cloud Native' && (
                <section style={{ marginBottom: '3rem' }}>
                    <h2 className="text-center section-title">2. Définir l’approche Cloud Native</h2>

                    {currentMode === 'Cours' && (
                        <div className="glass-card" style={{ marginTop: '1.5rem' }}>
                            <h3>2.A – Cours</h3>
                            <p>L'approche <strong>Cloud Native</strong> est une méthode de développement où les applications sont conçues dès le départ pour exploiter pleinement les atouts du Cloud Computing (résilience, évolutivité).</p>

                            <h4 style={{ marginTop: '1.5rem' }}>Les 4 Piliers Fondamentaux</h4>
                            <div className="pillars-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginTop: '1rem' }}>
                                <div className="pillar-card" style={{ padding: '1rem', border: '1px solid #e2e8f0', borderRadius: '12px', textAlign: 'center' }}>
                                    <span style={{ fontSize: '2rem' }}>🧩</span>
                                    <h5 style={{ margin: '0.5rem 0' }}>Microservices</h5>
                                    <p style={{ fontSize: '0.85rem' }}>Décomposition en éléments simples et indépendants.</p>
                                </div>
                                <div className="pillar-card" style={{ padding: '1rem', border: '1px solid #e2e8f0', borderRadius: '12px', textAlign: 'center' }}>
                                    <span style={{ fontSize: '2rem' }}>📦</span>
                                    <h5 style={{ margin: '0.5rem 0' }}>Conteneurs</h5>
                                    <p style={{ fontSize: '0.85rem' }}>Isolation du code et des dépendances (Docker).</p>
                                </div>
                                <div className="pillar-card" style={{ padding: '1rem', border: '1px solid #e2e8f0', borderRadius: '12px', textAlign: 'center' }}>
                                    <span style={{ fontSize: '2rem' }}>⚙️</span>
                                    <h5 style={{ margin: '0.5rem 0' }}>DevOps</h5>
                                    <p style={{ fontSize: '0.85rem' }}>Collaboration étroite entre équipes Dev et Ops.</p>
                                </div>
                                <div className="pillar-card" style={{ padding: '1rem', border: '1px solid #e2e8f0', borderRadius: '12px', textAlign: 'center' }}>
                                    <span style={{ fontSize: '2rem' }}>🚀</span>
                                    <h5 style={{ margin: '0.5rem 0' }}>CI/CD</h5>
                                    <p style={{ fontSize: '0.85rem' }}>Automatisation continue des déploiements.</p>
                                </div>
                            </div>

                            <h4 style={{ marginTop: '2rem' }}>Avantages et Exemples</h4>
                            <ul>
                                <li><strong>Flexibilité :</strong> Les modifications d'un service n'impactent pas l'ensemble.</li>
                                <li><strong>Scalabilité :</strong> Mise à l'échelle automatique selon la demande.</li>
                            </ul>
                            <div className="example-box" style={{ background: '#f8fafc', padding: '1rem', borderRadius: '12px', marginTop: '1rem' }}>
                                <strong>Exemples d'entreprises :</strong>
                                <ul style={{ margin: '0.5rem 0 0' }}>
                                    <li>Netflix (plus de 600 services)</li>
                                    <li>Uber (plus de 1000 services)</li>
                                    <li>WeChat (plus de 3000 services)</li>
                                </ul>
                            </div>
                        </div>
                    )}

                    {currentMode === 'EFM' && (
                        <div className="glass-card" style={{ marginTop: '1.5rem' }}>
                            <h3>2.B – EFM</h3>
                            <div className="qa-item">
                                <p style={{ fontWeight: 600, color: 'var(--primary)' }}>Q1. Pourquoi utilise-t-on des microservices en Cloud Native ?</p>
                                <p>Pour permettre une mise à l'échelle indépendante de chaque fonctionnalité et faciliter la maintenance progressive sans interrompre le système global.</p>
                            </div>
                        </div>
                    )}
                </section>
            )}

            {/* ============================ CHAPITRE 3 ============================ */}
            {currentChapter === 'Express et Node JS' && (
                <section style={{ marginBottom: '3rem' }}>
                    <h2 className="text-center section-title">3. Introduire Express et Node JS</h2>

                    {currentMode === 'Cours' && (
                        <div className="glass-card" style={{ marginTop: '1.5rem' }}>
                            <h3>3.A – Cours</h3>
                            
                            <h4>3.1 Concept des APIs REST</h4>
                            <p>Une API est une interface permettant à deux systèmes d'interagir. <strong>REST</strong> est un style architectural utilisant les méthodes HTTP :</p>
                            <ul className="method-list">
                                <li><strong>GET :</strong> Demande de données (visible dans l'URL).</li>
                                <li><strong>POST :</strong> Envoi de données (plus sûr, pas de limite de taille).</li>
                                <li><strong>PUT :</strong> Mise à jour d'une ressource existante.</li>
                                <li><strong>DELETE :</strong> Suppression d'une ressource.</li>
                            </ul>

                            <h4 style={{ marginTop: '2rem' }}>3.2 Écosystème Node.js</h4>
                            <p>Node.js est un environnement d'exécution JavaScript côté serveur (moteur V8).</p>
                            <ul>
                                <li><strong>Single Threaded Event Loop :</strong> Gestion non bloquante des entrées/sorties.</li>
                                <li><strong>NPM :</strong> Plus d'un million de modules disponibles.</li>
                            </ul>

                            <h4 style={{ marginTop: '2rem' }}>3.3 Configuration et Modules</h4>
                            <div className="code-block" style={{ background: '#0f172a', color: 'white', padding: '1rem', borderRadius: '12px' }}>
                                <p style={{ color: '#94a3b8', fontSize: '0.8rem', marginBottom: '0.5rem' }}>// Installation</p>
                                <code style={{ color: '#fbbf24' }}>npm init</code><br/>
                                <code style={{ color: '#fbbf24' }}>npm install express</code>
                                <p style={{ color: '#94a3b8', fontSize: '0.8rem', marginBottom: '0.5rem', marginTop: '1rem' }}>// Modules (CommonJS)</p>
                                <code style={{ color: '#38bdf8' }}>module.exports = maFonction;</code><br/>
                                <code style={{ color: '#38bdf8' }}>const monModule = require('./monFichier');</code>
                            </div>
                        </div>
                    )}

                    {currentMode === 'EFM' && (
                        <div className="glass-card" style={{ marginTop: '1.5rem' }}>
                            <h3>3.B – EFM</h3>
                            <p style={{ fontWeight: 600 }}>Citez 3 caractéristiques de Node.js.</p>
                            <ul>
                                <li>Basé sur le moteur V8 de Chrome.</li>
                                <li>Asynchrone et non bloquant.</li>
                                <li>Utilise un gestionnaire de paquets (NPM).</li>
                            </ul>
                        </div>
                    )}
                </section>
            )}

            {/* ============================ CHAPITRE 4 ============================ */}
            {currentChapter === 'Créer des APIs REST' && (
                <section style={{ marginBottom: '3rem' }}>
                    <h2 className="text-center section-title">4. Créer des APIs REST</h2>

                    {currentMode === 'Cours' && (
                        <div className="glass-card" style={{ marginTop: '1.5rem' }}>
                            <h3>4.A – Cours</h3>
                            <h4>4.1 Opérations CRUD sur JSON</h4>
                            <p>Exposer des données structurées via des routes Express :</p>
                            <div className="api-preview" style={{ background: '#f1f5f9', padding: '1rem', borderRadius: '8px', fontFamily: 'monospace' }}>
                                <div><span style={{ color: '#2563eb', fontWeight: 'bold' }}>GET</span> /equipes - Liste complète</div>
                                <div><span style={{ color: '#059669', fontWeight: 'bold' }}>POST</span> /equipes - Nouvel élément</div>
                                <div><span style={{ color: '#d97706', fontWeight: 'bold' }}>PUT</span> /equipes/:id - Mise à jour</div>
                                <div><span style={{ color: '#dc2626', fontWeight: 'bold' }}>DELETE</span> /equipes/:id - Suppression</div>
                            </div>

                            <h4 style={{ marginTop: '2rem' }}>4.2 Étapes de développement</h4>
                            <ol>
                                <li><strong>Ressources :</strong> Préparation des fichiers JSON ou bases de données.</li>
                                <li><strong>Routes :</strong> Définition des chemins HTTP et des gestionnaires d'événements.</li>
                                <li><strong>Middleware :</strong> Utilisation de <code>express.json()</code> pour analyser les corps de requêtes.</li>
                            </ol>
                        </div>
                    )}

                    {currentMode === 'EFM' && (
                        <div className="glass-card" style={{ marginTop: '1.5rem' }}>
                            <h3>4.B – EFM</h3>
                            <p style={{ fontWeight: 600 }}>Quel est le rôle du fichier <code>package.json</code> ?</p>
                            <p>Il contient les métadonnées du projet, ainsi que la liste des dépendances nécessaires au fonctionnement de l'application.</p>
                        </div>
                    )}
                </section>
            )}
        </div>
    );
};

export default CloudNative;
