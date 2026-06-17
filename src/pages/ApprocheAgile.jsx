import React from 'react';

const Agile = ({ currentChapter, currentMode }) => {
    return (
        <div style={{ maxWidth: '1100px', margin: '0 auto', paddingBottom: '4rem' }}>
            <header style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
                <h1>Résumé de cours – Module Agile</h1>
                <p style={{ maxWidth: '800px', margin: '0.5rem auto 0' }}>
                    Fondamentaux de gestion de projet, planification, approche Agile, Git &amp; qualité du code, et chaîne DevOps CI/CD.
                    Résumé clair pour réviser rapidement avant les EFM.
                </p>
            </header>

            {/* ============================ CHAPITRE 1 ============================ */}
            {currentChapter === 'Fondamentaux de gestion de projet' && (
                <section style={{ marginBottom: '3rem' }}>
                    <h2 className="text-center">1. Connaitre les fondamentaux de la gestion de projet</h2>

                    {/* 1.A COURS */}
                    {currentMode === 'Cours' && (
                        <div className="glass-card" style={{ marginTop: '1.5rem' }}>
                            <h3>1.A – Cours</h3>

                            <h4>1.1 Découvrir les concepts de gestion de projet</h4>
                            <h5>1.1.1 Définition d&apos;un projet</h5>
                            <ul>
                                <li><strong>Projet</strong> : série d&apos;activités menées par un effort <strong>complexe, non répétitif et unique</strong>.</li>
                                <li><strong>Contraintes</strong> : limité par le <strong>temps</strong>, le <strong>budget</strong> et les <strong>ressources</strong>.</li>
                                <li><strong>Résultat</strong> : produit, service, nouvelle organisation, changement dans l&apos;entreprise.</li>
                                <li><strong>Cycle de vie</strong> : idée → étude d&apos;opportunité → réalisation → clôture.</li>
                            </ul>

                            <h5>1.1.2 Gestion de projet</h5>
                            <ul>
                                <li>Ensemble des <strong>méthodes, techniques et outils</strong> pour organiser le bon déroulement du projet.</li>
                                <li>Objectif : atteindre les résultats <strong>en temps</strong> et <strong>en qualité</strong> avec les ressources disponibles.</li>
                                <li>Couvre toutes les étapes : opportunité, cadrage, planification, exécution, suivi, clôture.</li>
                            </ul>

                            <h5>1.1.3 Ressources du projet</h5>
                            <ul>
                                <li><strong>Ressources humaines</strong> : toutes les personnes qui interviennent sur le projet.</li>
                                <li><strong>Ressources financières</strong> : budget global du projet (coût des personnes, licences, matériel...).</li>
                                <li><strong>Ressources matérielles</strong> : salles, équipements informatiques, logiciels, infrastructure...</li>
                            </ul>

                            <h5>1.1.4 Livrables du projet</h5>
                            <ul>
                                <li>Résultat <strong>tangible</strong> attendu : produit, service, organisation, document, rapport...</li>
                                <li>Un projet peut avoir <strong>plusieurs livrables</strong> intermédiaires et finaux.</li>
                                <li>Chaque livrable doit être <strong>mesurable</strong> et <strong>validable</strong> par le client.</li>
                            </ul>

                            <h5>1.1.5 Charte de projet</h5>
                            <p>Document qui officialise le projet et donne l&apos;autorité au chef de projet pour utiliser des ressources.</p>
                            <ul>
                                <li><strong>Présentation du projet</strong> : objectifs, résultats attendus, critères de succès.</li>
                                <li><strong>Périmètre</strong> : inclusions / exclusions, caractéristiques du produit ou service.</li>
                                <li><strong>Jalons</strong> : grandes étapes et points de vérification.</li>
                                <li><strong>Livrables</strong> : liste des principaux livrables attendus.</li>
                                <li><strong>Budget</strong> : budget global et répartition approximative des coûts.</li>
                                <li><strong>Risques majeurs</strong> : risques identifiés, impact et probabilité (faible / moyen / élevé).</li>
                                <li><strong>Gouvernance</strong> : chef de projet, instances de décision, parties prenantes clés.</li>
                            </ul>

                            <h5>1.1.6 Parties prenantes externes</h5>
                            <ul>
                                <li><strong>Clients</strong> : achètent le produit ou service, jugent la qualité et la satisfaction.</li>
                                <li><strong>Utilisateurs</strong> : utilisent réellement le produit, parfois différents des clients.</li>
                                <li><strong>Fournisseurs / sous-traitants</strong> : fournissent composants, services, impactent coût et qualité.</li>
                                <li><strong>Intermédiaires</strong> : prescripteurs, grossistes, distributeurs...</li>
                                <li><strong>Concurrents</strong> : influencent le marché, les normes, les prix.</li>
                                <li><strong>État</strong> : fixe les lois, taxes, règles du jeu (droit du travail, fiscalité...).</li>
                                <li><strong>Associations / groupes de pression</strong> : par ex. acteurs du développement durable.</li>
                            </ul>

                            <h5>1.1.7 Parties prenantes internes</h5>
                            <ul>
                                <li><strong>Dirigeants / comité de direction</strong> : assurent la gouvernance globale.</li>
                                <li><strong>Managers</strong> : appliquent la stratégie, pilotent les équipes.</li>
                                <li><strong>Salariés</strong> : réalisent le travail, attendent rémunération et bonnes conditions.</li>
                                <li><strong>Actionnaires</strong> : intéressés par la rentabilité et la valeur créée.</li>
                                <li><strong>Business Units</strong> : services / départements avec leurs propres objectifs.</li>
                                <li><strong>Syndicats</strong> : défendent les intérêts des salariés, jouent un rôle de contre-pouvoir.</li>
                            </ul>

                            <h5>1.1.8 Principaux rôles dans un projet informatique</h5>
                            <ul>
                                <li><strong>MOA (Maîtrise d&apos;ouvrage)</strong> : &laquo; client &raquo; du projet, définit les besoins métier et attend des résultats concrets.</li>
                                <li><strong>MOE (Maîtrise d&apos;œuvre)</strong> : &laquo; fournisseur &raquo; technique, conçoit et réalise la solution.</li>
                                <li><strong>Chef de projet</strong> : pilote l&apos;équipe projet, organise la préparation, la réalisation et la finalisation.</li>
                                <li><strong>Développeur</strong> : écrit le code et implémente les fonctionnalités.</li>
                                <li><strong>Testeur / QA</strong> : vérifie la qualité, les bugs, la conformité aux exigences.</li>
                                <li><strong>Ops / Admin système</strong> : déploie en production, surveille la disponibilité et la performance.</li>
                            </ul>

                            <h5>1.1.9 Caractéristiques de base d&apos;un projet</h5>
                            <ul>
                                <li><strong>Objectifs / résultats attendus</strong> : buts clairs et mesurables (SMART).</li>
                                <li><strong>Durée / espace</strong> : date de début et de fin, contexte et lieu précis.</li>
                                <li><strong>Activités</strong> : organisation et pilotage spécifiques à chaque projet (unique).</li>
                                <li><strong>Ressources</strong> : bonne répartition des ressources humaines, matérielles et financières.</li>
                            </ul>

                            <h5>1.1.10 Contraintes dans la gestion d&apos;un projet</h5>
                            <p>Le projet est souvent représenté par le triangle classique :</p>
                            <pre style={{ background: '#0f172a', color: 'white', padding: '0.75rem', borderRadius: '0.75rem', fontSize: '0.8rem', overflowX: 'auto' }}>
                                {`        Qualité
          /\\
         /  \\
  Coût  /___ \\  Délai`}
                            </pre>
                            <ul>
                                <li><strong>Délai</strong> : date de livraison, planning.</li>
                                <li><strong>Coût</strong> : budget, charges, ressources.</li>
                                <li><strong>Qualité</strong> : respect des exigences, normes, tests.</li>
                                <li>Si on modifie un côté (ex : délai plus court), il faut ajuster les autres (plus de budget ou moins de périmètre).</li>
                            </ul>

                            <h4 style={{ marginTop: '1.5rem' }}>1.2 Découvrir les différentes méthodes de gestion de projet</h4>

                            <h5>1.2.1 Méthode en cascade (Waterfall)</h5>
                            <p>Approche linéaire et séquentielle, chaque phase doit être terminée avant de passer à la suivante.</p>
                            <ul>
                                <li><strong>Étapes principales</strong> :</li>
                            </ul>
                            <pre style={{ background: '#0f172a', color: 'white', padding: '0.75rem', borderRadius: '0.75rem', fontSize: '0.8rem', overflowX: 'auto' }}>
                                {`Exigences → Analyse → Conception → Implémentation → Tests → Mise en service`}
                            </pre>
                            <ul>
                                <li><strong>Exigences</strong> : définition et description détaillée des besoins.</li>
                                <li><strong>Analyse</strong> : étude de faisabilité, cahier des charges, plan et budget.</li>
                                <li><strong>Conception</strong> : architecture du système, choix techniques, plans de test.</li>
                                <li><strong>Mise en œuvre</strong> : programmation, tests unitaires et d&apos;intégration des modules.</li>
                                <li><strong>Validation</strong> : tests système, tests d&apos;acceptation (alpha / bêta).</li>
                                <li><strong>Mise en service</strong> : livraison, maintenance, corrections et améliorations.</li>
                            </ul>

                            <h5>1.2.2 Méthode Cycle en V</h5>
                            <p>Variante de la cascade où chaque phase de spécification a une phase de test associée.</p>
                            <pre style={{ background: '#0f172a', color: 'white', padding: '0.75rem', borderRadius: '0.75rem', fontSize: '0.8rem', overflowX: 'auto' }}>
                                {`Spécifications  →  Conception  →  Implémentation
    |                 |                |
Tests d'accept.  Tests système   Tests unitaires`}
                            </pre>
                            <ul>
                                <li><strong>Exigences</strong> : expression des besoins.</li>
                                <li><strong>Analyse</strong> : cahier des charges fonctionnel.</li>
                                <li><strong>Conception générale</strong> : architecture globale, composants principaux.</li>
                                <li><strong>Conception détaillée</strong> : détail de chaque composant.</li>
                                <li><strong>Implémentation</strong> : codage des composants.</li>
                                <li><strong>Tests unitaires</strong> : vérifient chaque composant.</li>
                                <li><strong>Tests d&apos;intégration</strong> : vérifient l&apos;assemblage des composants.</li>
                                <li><strong>Tests système</strong> : vérifient la conformité aux exigences.</li>
                                <li><strong>Tests d&apos;acceptation</strong> : validation finale par le client.</li>
                            </ul>

                            <h5>1.2.3 Cycle en Y (2TUP)</h5>
                            <p>Processus unifié qui sépare <strong>aspect fonctionnel</strong> et <strong>aspect technique</strong> puis les fusionne.</p>
                            <pre style={{ background: '#0f172a', color: 'white', padding: '0.75rem', borderRadius: '0.75rem', fontSize: '0.8rem', overflowX: 'auto' }}>
                                {`   Branche fonctionnelle      Branche technique
 (besoins métier, fonctions)  (contraintes, techno)
              \\                /
               \\   Réalisation /
                \\  (conception, dev, tests)`}
                            </pre>
                            <ul>
                                <li><strong>Branche fonctionnelle</strong> : capture des besoins métier, spécifications fonctionnelles, fonctionnalités attendues.</li>
                                <li><strong>Branche technique</strong> : contraintes d&apos;intégration, performance, sécurité, choix technologiques.</li>
                                <li><strong>Phase de réalisation</strong> : fusion des deux branches → conception applicative, codage, tests, recette.</li>
                            </ul>

                            <h5>1.2.4 Méthodes agiles (rappel)</h5>
                            <ul>
                                <li><strong>Itératif &amp; incrémental</strong> : travail en petits cycles (sprints) avec livraison fréquente.</li>
                                <li><strong>Scrum, Kanban</strong> : principaux frameworks.</li>
                                <li><strong>Adaptation</strong> : prise en compte des changements de besoin en cours de projet.</li>
                            </ul>

                            <h5>1.2.5 Vue d&apos;ensemble : traditionnel vs agile</h5>
                            <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '0.5rem' }}>
                                <thead>
                                    <tr>
                                        <th style={{ borderBottom: '1px solid #e5e7eb', padding: '0.5rem' }}>Critère</th>
                                        <th style={{ borderBottom: '1px solid #e5e7eb', padding: '0.5rem' }}>Cascade / V / Y</th>
                                        <th style={{ borderBottom: '1px solid #e5e7eb', padding: '0.5rem' }}>Agile (Scrum)</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td style={{ padding: '0.5rem' }}>Organisation</td>
                                        <td style={{ padding: '0.5rem' }}>Phases longues, séquentielles</td>
                                        <td style={{ padding: '0.5rem' }}>Sprints courts, itératifs</td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '0.5rem' }}>Changements</td>
                                        <td style={{ padding: '0.5rem' }}>Difficiles, coûteux</td>
                                        <td style={{ padding: '0.5rem' }}>Acceptés, intégrés régulièrement</td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '0.5rem' }}>Livraison</td>
                                        <td style={{ padding: '0.5rem' }}>En fin de projet</td>
                                        <td style={{ padding: '0.5rem' }}>À chaque sprint (incréments)</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    )}

                    {/* 1.B EFM */}
                    {currentMode === 'EFM' && (
                        <div className="glass-card" style={{ marginTop: '1.5rem' }}>
                            <h3>1.B – EFM (Questions + correction)</h3>
                            <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '0.5rem', fontSize: '0.9rem' }}>
                                <thead>
                                    <tr>
                                        <th style={{ borderBottom: '1px solid #e5e7eb', padding: '0.5rem', width: '40%' }}>Question</th>
                                        <th style={{ borderBottom: '1px solid #e5e7eb', padding: '0.5rem' }}>Correction</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Q1. Définir la notion de projet.</td>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Un <strong>projet</strong> est une démarche temporaire (avec un début et une fin définis) entreprise pour créer un produit, un service ou un résultat unique.</td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Q2. Qu’est-ce que la gestion de projet ?</td>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>La <strong>gestion de projet</strong> est l’application de connaissances, de compétences, d’outils et de techniques aux activités du projet afin d’en atteindre les exigences.</td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Q3. Quelles sont les phases du cycle de vie d’un projet ?</td>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>
                                            1. <strong>Initialisation</strong> (cadrage)<br />
                                            2. <strong>Planification</strong> (organisation)<br />
                                            3. <strong>Exécution</strong> (réalisation)<br />
                                            4. <strong>Clôture</strong> (bilan)
                                        </td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Q4. Citer deux objectifs principaux de la gestion de projet.</td>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Livrer le projet dans les <strong>délais</strong> et respecter le <strong>budget</strong>.</td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Q5. Citer deux méthodes traditionnelles de gestion de projet.</td>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>La méthode en <strong>Cascade</strong> (Waterfall) et le modèle en <strong>V</strong>.</td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Q6. Expliquer le triangle de gestion de projet (Coût – Délai – Qualité).</td>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Aussi appelé &quot;triple contrainte&quot;. La <strong>qualité</strong> est le résultat de l’équilibre entre les <strong>coûts</strong> et les <strong>délais</strong>. Modifier un point impacte les autres.</td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Q7. Qu’est-ce qu’un livrable dans un projet ?</td>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Un <strong>livrable</strong> est un produit, résultat ou capacité unique et vérifiable devant être produit pour terminer une phase ou le projet.</td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Q8. Donner deux exemples de contraintes de projet.</td>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}><strong>Le budget</strong> (financier) et <strong>Les délais</strong> (temps).</td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Q9. Comparer l’approche descendante et combinée.</td>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}><strong>Descendante</strong> : du général au particulier (Top-down). <strong>Combinée</strong> : mélange découpage hiérarchique et brainstorming équipe.</td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Q10. Donner avantages et inconvénients de la méthode en cascade.</td>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}><strong>Avantages</strong> : Simple, jalons clairs. <strong>Inconvénients</strong> : Rigide, effet tunnel (client ne voit le résultat qu&apos;à la fin).</td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Q11. Pourquoi dit-on que la méthode en cascade est rigide ?</td>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Car chaque phase doit être <strong>terminée</strong> avant la suivante. Revenir en arrière est très coûteux.</td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '0.5rem' }}>Q12. Citer trois avantages de l’approche agile.</td>
                                        <td style={{ padding: '0.5rem' }}>1. Adaptabilité aux changements. 2. Livraison fréquente. 3. Collaboration client continue.</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    )}
                </section>
            )}

            {/* ============================ CHAPITRE 2 ============================ */}
            {currentChapter === 'Planifier un projet' && (
                <section style={{ marginBottom: '3rem' }}>
                    <h2 className="text-center">2. Planifier un projet</h2>

                    {/* 2.A COURS */}
                    {currentMode === 'Cours' && (
                        <div className="glass-card" style={{ marginTop: '1.5rem' }}>
                            <h3>2.A – Cours</h3>

                            <h4>2.1 Analyser le cahier des charges</h4>
                            <h5>2.1.1 Compréhension des besoins client</h5>
                            <ul>
                                <li>Lire le cahier des charges et reformuler le besoin avec des mots simples.</li>
                                <li>Identifier les <strong>fonctionnalités</strong> attendues et les objectifs métiers.</li>
                                <li>Poser des questions au client pour clarifier les points flous.</li>
                            </ul>

                            <h5>2.1.2 Contexte du projet</h5>
                            <ul>
                                <li>Pourquoi ce projet maintenant ? (problème à résoudre, opportunité).</li>
                                <li>Environnement : technique (technologies existantes), organisationnel (équipe, structure).</li>
                                <li>Contraintes légales, de sécurité, de normes.</li>
                            </ul>

                            <h5>2.1.3 Périmètre du projet</h5>
                            <ul>
                                <li><strong>Inclus</strong> : ce que le projet doit absolument livrer.</li>
                                <li><strong>Exclus</strong> : ce qui ne sera pas fait (pour éviter les malentendus).</li>
                                <li>On peut utiliser une <strong>liste de fonctionnalités</strong> ou une WBS (Work Breakdown Structure).</li>
                            </ul>

                            <h5>2.1.4 Détection des risques liés au projet</h5>
                            <ul>
                                <li>Risques <strong>techniques</strong> : nouvelle technologie, intégration complexe.</li>
                                <li>Risques <strong>organisationnels</strong> : manque de ressources, changement de priorités.</li>
                                <li>Risques <strong>externes</strong> : dépendance à un fournisseur, réglementation.</li>
                                <li>Chaque risque doit avoir une <strong>probabilité</strong> et un <strong>impact</strong>.</li>
                            </ul>

                            <h5>2.1.5 Proposition de solutions possibles</h5>
                            <p>Résoudre un problème = suivre une démarche structurée en plusieurs étapes.</p>
                            <ol>
                                <li>
                                    <strong>Définir le problème</strong> : clarifier la situation, distinguer <strong>problème</strong> et <strong>symptômes</strong>,
                                    recueillir un maximum d&apos;informations, impliquer plusieurs services.
                                </li>
                                <li>
                                    <strong>Identifier les causes</strong> :
                                    <ul>
                                        <li>Phase de <strong>recherche</strong> : lister toutes les causes possibles (brainstorming, QQOQCP).</li>
                                        <li>Phase de <strong>sélection</strong> : analyser et garder les causes les plus impactantes (diagramme d&apos;Ishikawa).</li>
                                    </ul>
                                </li>
                                <li>
                                    <strong>Trouver une solution</strong> :
                                    <ul>
                                        <li>Recherche d&apos;idées (brainstorming, benchmark).</li>
                                        <li>Sélection avec des outils d&apos;aide à la décision (matrice de décision).</li>
                                        <li>Critères : coût, délai, risques, compétences nécessaires, facilité de mise en œuvre.</li>
                                        <li>On peut combiner plusieurs petites solutions simples plutôt qu&apos;une seule très lourde.</li>
                                        <li>Tester en <strong>pilote</strong> avant généralisation si possible.</li>
                                    </ul>
                                </li>
                                <li>
                                    <strong>Lancer les actions</strong> :
                                    <ul>
                                        <li>Définir des <strong>objectifs</strong> clairs pour les actions.</li>
                                        <li>Préparer un mini-plan (qui fait quoi, quand, avec quelles ressources).</li>
                                    </ul>
                                </li>
                                <li>
                                    <strong>Suivre l&apos;efficacité</strong> :
                                    <ul>
                                        <li>Mettre en place un <strong>tableau de bord</strong> simple pour suivre les indicateurs.</li>
                                        <li>Distinguer l&apos;efficacité de la <strong>mise en œuvre</strong> (actions bien réalisées ?) de l&apos;efficacité de la
                                            <strong>solution</strong> (problème réellement résolu ?).
                                        </li>
                                    </ul>
                                </li>
                            </ol>

                            <h4 style={{ marginTop: '1.5rem' }}>2.2 Préparer le projet</h4>
                            <h5>2.2.1 Répartition des fonctionnalités en tâches</h5>
                            <ul>
                                <li>Décomposer les fonctionnalités en <strong>tâches</strong> ou <strong>lots de travaux</strong> simples (analyse, dev, test, déploiement).</li>
                                <li>Une tâche doit être claire, réalisable et affectable à une personne.</li>
                            </ul>
                            <p style={{ marginTop: '0.5rem', fontWeight: 600 }}>OT – Organigramme des Tâches</p>
                            <ul>
                                <li>Représentation <strong>arborescente</strong> de tous les travaux du projet.</li>
                                <li>Les niveaux les plus bas sont les <strong>lots de travaux</strong> (chacun associé à un livrable précis).</li>
                                <li>Exemples : &laquo; site web développé &raquo;, &laquo; étude de marché réalisée &raquo;, &laquo; sponsors démarchés &raquo;.</li>
                            </ul>
                            <p style={{ marginTop: '0.5rem', fontWeight: 600 }}>Matrice des responsabilités (RACI)</p>
                            <ul>
                                <li><strong>R – Responsable</strong> : garant de la réalisation du lot (rend des comptes).</li>
                                <li><strong>A – Acteur</strong> : réalise concrètement le travail.</li>
                                <li><strong>C – Consulté</strong> : expert sollicité pour avis ou validation technique.</li>
                                <li><strong>I – Informé</strong> : tenu au courant de l&apos;avancement (impact sur sa mission).</li>
                            </ul>

                            <h5>2.2.2 Estimation de la durée de réalisation</h5>
                            <p>Objectif : obtenir des estimations <strong>réalistes</strong> de travail, sans gonfler artificiellement les durées.</p>
                            <p style={{ fontWeight: 600, marginTop: '0.5rem' }}>Méthode 1 – PERT (3 estimations)</p>
                            <ul>
                                <li>On estime 3 durées : Optimiste (O), Plus probable (M), Pessimiste (P).</li>
                                <li>Durée moyenne ≈ \((O + 4M + P) / 6\) (équation PERT).</li>
                            </ul>
                            <p style={{ fontWeight: 600, marginTop: '0.5rem' }}>Méthode 2 – Travail / Capacité</p>
                            <ul>
                                <li><strong>Durée</strong> = (Travail / Capacité) + temps non travaillé.</li>
                                <li>Travail : charge nécessaire pour 1 personne à 100%.</li>
                                <li>Capacité : nombre de personnes affectées à la tâche.</li>
                                <li>Temps non travaillé : week-ends, nuits, pauses, jours fériés...</li>
                            </ul>

                            <h5>2.2.3 Ordonnancement des tâches</h5>
                            <p>But : calculer des <strong>dates optimales</strong> pour exécuter les tâches en tenant compte des ressources.</p>
                            <ul>
                                <li><strong>Planification</strong> : définir opérations, dates et moyens humains/matériels.</li>
                                <li><strong>Exécution</strong> : réaliser concrètement les tâches prévues.</li>
                                <li><strong>Contrôle</strong> : comparer plan vs réel (coûts, délais) et ajuster.</li>
                            </ul>
                            <p style={{ marginTop: '0.5rem', fontWeight: 600 }}>Outils d&apos;ordonnancement</p>
                            <ul>
                                <li><strong>Diagramme de Gantt</strong> : calendrier des tâches sous forme de barres (début, durée, fin, jalons, liens).</li>
                                <li><strong>Diagramme PERT / réseaux (MPM, PERT)</strong> : graphe des tâches, dépendances, calcul du <strong>chemin critique</strong>.</li>
                                <li>Les <strong>marges</strong> (libres, totales) indiquent la flexibilité d&apos;une tâche sans retarder le projet.</li>
                            </ul>
                            <p style={{ marginTop: '0.75rem', fontWeight: 600 }}>Notations PERT (pour une tâche donnée)</p>
                            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
                                <thead>
                                    <tr>
                                        <th style={{ borderBottom: '1px solid #e5e7eb', padding: '0.35rem' }}>Symbole</th>
                                        <th style={{ borderBottom: '1px solid #e5e7eb', padding: '0.35rem' }}>Signification</th>
                                        <th style={{ borderBottom: '1px solid #e5e7eb', padding: '0.35rem' }}>Interprétation</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td style={{ padding: '0.35rem' }}>ti</td>
                                        <td style={{ padding: '0.35rem' }}>Date au plus tôt de début</td>
                                        <td style={{ padding: '0.35rem' }}>Moment le plus tôt où la tâche peut commencer</td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '0.35rem' }}>Ti</td>
                                        <td style={{ padding: '0.35rem' }}>Date au plus tard de début</td>
                                        <td style={{ padding: '0.35rem' }}>Moment le plus tard où la tâche peut commencer sans retarder le projet</td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '0.35rem' }}>tf</td>
                                        <td style={{ padding: '0.35rem' }}>Date au plus tôt de fin</td>
                                        <td style={{ padding: '0.35rem' }}>Moment le plus tôt où la tâche peut se terminer</td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '0.35rem' }}>Tf</td>
                                        <td style={{ padding: '0.35rem' }}>Date au plus tard de fin</td>
                                        <td style={{ padding: '0.35rem' }}>Moment le plus tard où la tâche peut se terminer sans retarder le projet</td>
                                    </tr>
                                </tbody>
                            </table>
                            <p style={{ marginTop: '0.5rem' }}>
                                d = durée de la tâche &nbsp; | &nbsp;
                                <strong>Marge totale</strong> = Tf - ti - d &nbsp; | &nbsp;
                                <strong>Marge libre</strong> = tf - ti - d
                            </p>
                            <p style={{ marginTop: '0.5rem', fontWeight: 600 }}>Petit exemple PERT avec 2 tâches en série</p>
                            <pre style={{ background: '#0f172a', color: 'white', padding: '0.75rem', borderRadius: '0.75rem', fontSize: '0.8rem', overflowX: 'auto' }}>
                                {`Noeuds (événements) et tâches :

 (1) --A(3j)--> (2) --B(2j)--> (3)

Supposons :
  Pour A : ti = 0, tf = 3, d = 3, Tf = 3
           Marge totale A = 3 - 0 - 3 = 0
  Pour B : ti = 3, tf = 5, d = 2, Tf = 5
           Marge totale B = 5 - 3 - 2 = 0

Les deux tâches sont sur le chemin critique (marge totale = 0).`}
                            </pre>

                            <h5>2.2.4 Chemin critique</h5>
                            <p>Le chemin critique est la <strong>suite de tâches</strong> qui détermine la durée minimale du projet.</p>
                            <ul>
                                <li>Si une tâche du chemin critique est en retard, le projet entier est en retard.</li>
                                <li>On surveille en priorité ces tâches.</li>
                            </ul>

                            <h5>2.2.5 Échéancier et chronologie des tâches</h5>
                            <ul>
                                <li>Regrouper les estimations et l&apos;ordre des tâches dans un <strong>planning daté</strong>.</li>
                                <li>Visualiser les débuts et fins de chaque tâche.</li>
                            </ul>

                            <h5>2.2.6 Affectation des ressources</h5>
                            <ul>
                                <li>Affecter chaque tâche à une <strong>ressource</strong> (personne, équipe, machine).</li>
                                <li>Vérifier la charge de travail par personne (éviter la surcharge).</li>
                            </ul>

                            <h5>2.2.7 Maîtrise des coûts</h5>
                            <ul>
                                <li>Le <strong>coût</strong> dépend de la durée des tâches et du tarif des ressources.</li>
                                <li>Suivre régulièrement les dépenses vs budget prévu.</li>
                                <li>Réagir rapidement en cas de dérive (réduction de périmètre, optimisation).</li>
                            </ul>
                        </div>
                    )}

                    {/* 2.B EFM */}
                    {currentMode === 'EFM' && (
                        <div className="glass-card" style={{ marginTop: '1.5rem' }}>
                            <h3>2.B – EFM (Questions + correction)</h3>
                            <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '0.5rem', fontSize: '0.9rem' }}>
                                <thead>
                                    <tr>
                                        <th style={{ borderBottom: '1px solid #e5e7eb', padding: '0.5rem', width: '40%' }}>Question</th>
                                        <th style={{ borderBottom: '1px solid #e5e7eb', padding: '0.5rem' }}>Correction</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Q1. Qu’est-ce que la planification d’un projet ?</td>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Consiste à définir les activités, estimer ressources/durées et déterminer dates début/fin.</td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Q2. Quel est l’objectif d’un diagramme de Gantt ?</td>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Visualiser dans le temps la planification des tâches, leurs chevauchements et dépendances.</td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Q3. Quel est l’objectif de la méthode PERT ?</td>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Optimiser la durée totale en analysant les dépendances et le chemin critique.</td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Q4. Différence Gantt vs PERT ?</td>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>PERT est un <strong>réseau logique</strong> (liens), Gantt est un <strong>calendrier</strong> (dates).</td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Q5. Que signifie R.A.C.I ?</td>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}><strong>R</strong>éalisateur, <strong>A</strong>pprobateur, <strong>C</strong>onsulté, <strong>I</strong>nformé.</td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Q6. À quoi sert la matrice RACI ?</td>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Outil de gestion des rôles pour éviter conflits ou oublis.</td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Q7. Types de risques projets ?</td>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Techniques, Humains/Organisationnels, Externes, Planification.</td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Q8. Exemples de risques techniques ?</td>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Problème de performance, incompatibilité système.</td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Q9. Exemples de risques organisationnels ?</td>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Départ d’un membre clé, manque de disponibilité utilisateurs.</td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Q10. Importance identification risques ?</td>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Pour <strong>anticiper</strong> et prévoir des plans d&apos;action.</td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Q11. Qu’est-ce qu’un jalon ?</td>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Événement marquant sans durée (date zéro) validant une étape importante.</td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '0.5rem' }}>Q12. Définir chemin critique.</td>
                                        <td style={{ padding: '0.5rem' }}>Séquence de tâches déterminant la durée totale du projet. Tout retard ici retarde le projet.</td>
                                    </tr>
                                </tbody>
                            </table><br></br>
                            <h3>2.C – Exercices Pratiques (Images)</h3>

                            {/* Exercice 1 */}
                            <div style={{ marginBottom: '3rem' }}>
                                <h4 style={{ borderBottom: '1px solid #ccc', paddingBottom: '0.5rem' }}>Exercice 1</h4>
                                <div style={{ marginBottom: '1.5rem' }}>
                                    <p style={{ fontWeight: 'bold', marginBottom: '0.5rem', color: '#3b82f6' }}>Donnée :</p>
                                    <img
                                        src="/section3/donnée/tableau 1.png"
                                        alt="Exercice 1 Donnée"
                                        style={{ maxWidth: '100%', height: 'auto', borderRadius: '0.5rem', border: '1px solid #e5e7eb' }}
                                    />
                                </div>
                                <div>
                                    <p style={{ fontWeight: 'bold', marginBottom: '0.5rem', color: '#10b981' }}>Correction :</p>
                                    <img
                                        src="/section3/correction/tab1.jpeg"
                                        alt="Exercice 1 Correction"
                                        style={{ maxWidth: '100%', height: 'auto', borderRadius: '0.5rem', border: '1px solid #e5e7eb' }}
                                    />
                                </div>
                            </div>

                            {/* Exercice 2 */}
                            <div style={{ marginBottom: '3rem' }}>
                                <h4 style={{ borderBottom: '1px solid #ccc', paddingBottom: '0.5rem' }}>Exercice 2</h4>
                                <div style={{ marginBottom: '1.5rem' }}>
                                    <p style={{ fontWeight: 'bold', marginBottom: '0.5rem', color: '#3b82f6' }}>Donnée :</p>
                                    <img
                                        src="/section3/donnée/tableau 2.png"
                                        alt="Exercice 2 Donnée"
                                        style={{ maxWidth: '100%', height: 'auto', borderRadius: '0.5rem', border: '1px solid #e5e7eb' }}
                                    />
                                </div>
                                <div>
                                    <p style={{ fontWeight: 'bold', marginBottom: '0.5rem', color: '#10b981' }}>Correction :</p>
                                    <img
                                        src="/section3/correction/tab 2.jpeg"
                                        alt="Exercice 2 Correction"
                                        style={{ maxWidth: '100%', height: 'auto', borderRadius: '0.5rem', border: '1px solid #e5e7eb' }}
                                    />
                                </div>
                            </div>

                            {/* Exercice 3 */}
                            <div style={{ marginBottom: '1rem' }}>
                                <h4 style={{ borderBottom: '1px solid #ccc', paddingBottom: '0.5rem' }}>Exercice 3</h4>
                                <div style={{ marginBottom: '1.5rem' }}>
                                    <p style={{ fontWeight: 'bold', marginBottom: '0.5rem', color: '#3b82f6' }}>Donnée :</p>
                                    <img
                                        src="/section3/donnée/tableau 3.png"
                                        alt="Exercice 3 Donnée"
                                        style={{ maxWidth: '100%', height: 'auto', borderRadius: '0.5rem', border: '1px solid #e5e7eb' }}
                                    />
                                </div>
                                <div>
                                    <p style={{ fontWeight: 'bold', marginBottom: '0.5rem', color: '#10b981' }}>Correction :</p>
                                    <img
                                        src="/section3/correction/tab 3.jpeg"
                                        alt="Exercice 3 Correction"
                                        style={{ maxWidth: '100%', height: 'auto', borderRadius: '0.5rem', border: '1px solid #e5e7eb' }}
                                    />
                                </div>
                            </div>

                        </div>


                    )}
                </section>
            )}

            {/* ============================ CHAPITRE 3 ============================ */}
            {currentChapter === 'Approche Agile' && (
                <section style={{ marginBottom: '3rem' }}>
                    <h2 className="text-center">3. Adopter l&apos;approche Agile dans la gestion de projet</h2>

                    {/* 3.A COURS */}
                    {currentMode === 'Cours' && (
                        <div className="glass-card" style={{ marginTop: '1.5rem' }}>
                            <h3>3.A – Cours</h3>

                            <h4>I. Fondamentaux de l&apos;Agilité</h4>
                            <h5>Définition</h5>
                            <p>L&apos;agilité est une approche de gestion de projet qui privilégie la <strong>flexibilité</strong>, l&apos;<strong>adaptation au changement</strong> et la <strong>collaboration humaine</strong>.</p>

                            <h5>Les 4 valeurs agiles</h5>
                            <ul>
                                <li><strong>Individus et interactions &gt; processus et outils</strong> : la communication directe et la confiance dans l&apos;équipe résolvent mieux les problèmes que des processus rigides.</li>
                                <li><strong>Logiciel opérationnel &gt; documentation exhaustive</strong> : priorité à la livraison régulière de fonctionnalités utilisables.</li>
                                <li><strong>Collaboration avec le client &gt; négociation contractuelle</strong> : le client est impliqué tout au long du projet pour ajuster le besoin.</li>
                                <li><strong>Réponse au changement &gt; suivi d&apos;un plan</strong> : on accepte les changements même tard pour rester aligné avec la réalité.</li>
                            </ul>

                            <h5>Les 12 principes agiles (version résumée)</h5>
                            <ul>
                                <li><strong>1. Satisfaction du client</strong> par des livraisons précoces et continues de valeur.</li>
                                <li><strong>2. Acceptation du changement</strong> même tard dans le projet.</li>
                                <li><strong>3. Livraisons fréquentes</strong> de logiciel opérationnel (cycles courts).</li>
                                <li><strong>4. Collaboration quotidienne</strong> entre métier et développeurs.</li>
                                <li><strong>5. Équipes motivées</strong>, environnement de confiance et soutien.</li>
                                <li><strong>6. Communication directe</strong>, idéalement en face à face.</li>
                                <li><strong>7. Mesure de l&apos;avancement</strong> = logiciel fonctionnel livré.</li>
                                <li><strong>8. Rythme soutenable</strong> : cadence stable sur la durée.</li>
                                <li><strong>9. Excellence technique</strong> et bonne conception pour rester agile.</li>
                                <li><strong>10. Simplicité</strong> : faire le minimum nécessaire pour atteindre l&apos;objectif.</li>
                                <li><strong>11. Auto-organisation</strong> des équipes pour trouver les meilleures solutions.</li>
                                <li><strong>12. Amélioration continue</strong> via des moments réguliers de réflexion et d&apos;ajustement.</li>
                            </ul>

                            <h4 style={{ marginTop: '1.5rem' }}>II. Framework Scrum</h4>
                            <h5>Définition</h5>
                            <p>Scrum est un <strong>framework agile</strong> pour gérer des projets complexes de manière <strong>itérative</strong> et <strong>incrémentale</strong>.</p>

                            <h5>Les 3 piliers de Scrum</h5>
                            <ul>
                                <li><strong>Transparence</strong> : tout le monde voit le même état (backlog, avancement, règles claires).</li>
                                <li><strong>Inspection</strong> : examens réguliers des artefacts et de l&apos;avancement.</li>
                                <li><strong>Adaptation</strong> : ajustement rapide du plan ou du produit dès qu&apos;un écart est détecté.</li>
                            </ul>

                            <h5>Rôles Scrum</h5>
                            <ul>
                                <li><strong>Product Owner</strong> : porte la vision, priorise le Product Backlog, garantit la valeur métier.</li>
                                <li><strong>Scrum Master</strong> : garant de Scrum, facilite les événements, supprime les obstacles.</li>
                                <li><strong>Development Team</strong> : équipe pluridisciplinaire, auto-organisée, réalise l&apos;incrément.</li>
                            </ul>

                            <h5>Événements Scrum</h5>
                            <ul>
                                <li><strong>Sprint</strong> : timebox de 1 à 4 semaines, produit un incrément.</li>
                                <li><strong>Sprint Planning</strong> : définir l&apos;objectif de sprint et le travail à accomplir.</li>
                                <li><strong>Daily Scrum</strong> : 15 minutes par jour pour synchroniser l&apos;équipe et ajuster le plan.</li>
                                <li><strong>Sprint Review</strong> : démonstration de l&apos;incrément et recueil de feedback.</li>
                                <li><strong>Sprint Retrospective</strong> : améliorer le processus pour les prochains sprints.</li>
                            </ul>

                            <h5>Artéfacts Scrum</h5>
                            <ul>
                                <li><strong>Product Backlog</strong> : liste priorisée de tous les besoins du produit.</li>
                                <li><strong>Sprint Backlog</strong> : éléments choisis pour le sprint + plan pour les livrer.</li>
                                <li><strong>Incrément</strong> : version fonctionnelle du produit à la fin du sprint.</li>
                            </ul>

                            <h4 style={{ marginTop: '1.5rem' }}>III. Jira – Définitions essentielles</h4>
                            <h5>Définition et objectifs</h5>
                            <ul>
                                <li><strong>Jira</strong> : outil de gestion de projet agile (Scrum, Kanban) pour planifier, suivre et gérer le travail.</li>
                                <li>Permet de gérer les <strong>issues</strong> (tickets), les <strong>sprints</strong> et de visualiser la performance de l&apos;équipe.</li>
                            </ul>

                            <h5>Rapports principaux</h5>
                            <ul>
                                <li><strong>Diagramme circulaire</strong> : montre la répartition des tickets (par statut, priorité, type).</li>
                                <li><strong>Burndown Chart</strong> : travail restant vs temps, utilisé pour suivre l&apos;avancement du sprint.</li>
                                <li><strong>Velocity Chart</strong> : quantité de valeur (story points) livrée par sprint, sert à prévoir la capacité future.</li>
                                <li><strong>Filtre bidimensionnel</strong> : vue matricielle croisant deux critères (ex : Statut x Priorité).</li>
                            </ul>

                            <h5>Quelques définitions clés</h5>
                            <ul>
                                <li><strong>Projet</strong> : espace Jira qui regroupe issues, sprints, utilisateurs et configuration.</li>
                                <li><strong>Issue</strong> : unité de travail (Epic, Story, Task, Bug...).</li>
                                <li><strong>User Story</strong> : besoin utilisateur écrit sous la forme &laquo; En tant que ... je veux ... afin de ... &raquo;.</li>
                                <li><strong>Sous-tâche</strong> : découpe d&apos;une issue principale en petits travaux.</li>
                                <li><strong>Backlog</strong> : liste priorisée de toutes les issues à réaliser.</li>
                                <li><strong>Sprint</strong> : période fixe (1–4 semaines) pour livrer un incrément.</li>
                                <li><strong>Objectif de sprint</strong> : but principal que l&apos;équipe s&apos;engage à atteindre pendant le sprint.</li>
                                <li><strong>Story Points</strong> : unité d&apos;estimation de l&apos;effort.</li>
                                <li><strong>Board</strong> : tableau visuel des issues (colonnes To Do, In Progress, Done...).</li>
                                <li><strong>Workflow</strong> : cycle de vie d&apos;une issue (ex : To Do → In Progress → Done).</li>
                                <li><strong>Statut</strong> : état actuel de l&apos;issue.</li>
                                <li><strong>Rôles Jira</strong> : Admin, Product Owner, Developer, Scrum Master, etc.</li>
                                <li><strong>Permissions</strong> : ce que chaque utilisateur a le droit de faire sur le projet.</li>
                                <li><strong>JQL</strong> : langage de requêtes avancées pour chercher des issues.</li>
                                <li><strong>Priorité</strong> : importance d&apos;une issue (High, Medium, Low...).</li>
                            </ul>
                        </div>
                    )}

                    {/* 3.B EFM */}
                    {currentMode === 'EFM' && (
                        <div className="glass-card" style={{ marginTop: '1.5rem' }}>
                            <h3>3.B – EFM (Questions + correction)</h3>
                            <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '0.5rem', fontSize: '0.9rem' }}>
                                <thead>
                                    <tr>
                                        <th style={{ borderBottom: '1px solid #e5e7eb', padding: '0.5rem', width: '40%' }}>Question</th>
                                        <th style={{ borderBottom: '1px solid #e5e7eb', padding: '0.5rem' }}>Correction</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Q1. Qu’est-ce que la méthodologie Agile ?</td>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Approche itérative et incrémentale privilégiant satisfaction client, adaptation et collaboration.</td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Q2. Citer les valeurs du Manifeste Agile.</td>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>
                                            1. Individus & interactions &gt; processus<br />
                                            2. Logiciel opérationnel &gt; documentation<br />
                                            3. Collaboration client &gt; contrat<br />
                                            4. Adaptation changement &gt; plan
                                        </td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Q3. Quels sont les trois piliers de Scrum ?</td>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}><strong>Transparence</strong>, <strong>Inspection</strong>, <strong>Adaptation</strong>.</td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Q4. Citer les rôles dans Scrum.</td>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Product Owner, Scrum Master, Développeurs.</td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Q5. Rôle du Scrum Master ?</td>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Garant de la méthode, facilitateur, supprime les obstacles.</td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Q6. Rôle du Product Owner ?</td>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Représente les utilisateurs, maximise la valeur, gère le Product Backlog.</td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Q7. Qu’est-ce qu’un Sprint ?</td>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Itération de durée fixe (ex: 2 semaines) produisant un incrément livrable.</td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Q8. Qu’est-ce que le Product Backlog ?</td>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Liste ordonnée et évolutive des besoins/fonctionnalités produit.</td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Q9. Pourquoi Scrum favorise la communication ?</td>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Grâce aux cérémonies (Daily, Review...) pour échanges continus.</td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Q10. Rôle de Jira dans une équipe Agile ?</td>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Outil pour créer, organiser, prioriser les user stories et visualiser le workflow.</td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Q11. Deux avantages de Jira ?</td>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Centralisation de l&apos;information et rapports de suivi (Burn-down).</td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '0.5rem' }}>Q12. Exemple d’utilisation de Jira ?</td>
                                        <td style={{ padding: '0.5rem' }}>Gérer le cycle de vie des tickets : &quot;À faire&quot; → &quot;En cours&quot; → &quot;Terminé&quot;.</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    )}
                </section>
            )}

            {/* ============================ CHAPITRE 4 ============================ */}
            {currentChapter === 'Gestion des versions' && (
                <section style={{ marginBottom: '3rem' }}>
                    <h2 className="text-center">4. Gestion de versions (Git)</h2>

                    {/* 4.A COURS */}
                    {currentMode === 'Cours' && (
                        <div className="glass-card" style={{ marginTop: '1.5rem' }}>
                            <h3>4.A – Cours</h3>

                            <h4>I. Concepts Théoriques Fondamentaux</h4>
                            <p>
                                Il est essentiel de comprendre que Git est un système de gestion de versions distribué.
                                Contrairement aux systèmes centralisés, chaque collaborateur possède une copie intégrale de l&apos;historique du projet sur sa machine locale.
                                Cette architecture garantit une rapidité d&apos;exécution accrue et permet de travailler sans connexion internet.
                            </p>
                            <p>
                                &gt;&gt;Git est un système de gestion de versions (Version Control System - VCS), souvent décrit comme une machine à remonter le temps pour le code.
                            </p>

                            <p>Le fonctionnement de Git repose sur la distinction entre trois zones de travail :</p>

                            <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1rem', marginBottom: '1rem' }}>
                                <thead>
                                    <tr>
                                        <th style={{ borderBottom: '1px solid #e5e7eb', padding: '0.5rem', textAlign: 'left' }}>Zone</th>
                                        <th style={{ borderBottom: '1px solid #e5e7eb', padding: '0.5rem', textAlign: 'left' }}>Nom Technique</th>
                                        <th style={{ borderBottom: '1px solid #e5e7eb', padding: '0.5rem', textAlign: 'left' }}>Rôle Principal</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Dossier de travail</td>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Working Directory</td>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Lieu où les fichiers sont créés et modifiés.</td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Index</td>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Staging Area</td>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Zone tampon pour sélectionner les changements à inclure dans le prochain commit.</td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '0.5rem' }}>Dépôt Local</td>
                                        <td style={{ padding: '0.5rem' }}>Local Repository</td>
                                        <td style={{ padding: '0.5rem' }}>Base de données contenant l&apos;historique complet des versions sauvegardées.</td>
                                    </tr>
                                </tbody>
                            </table>

                            <h4>II. Commandes Essentielles à Mémoriser</h4>
                            <p>Pour manipuler un projet Git, vous devez maîtriser les commandes suivantes, classées par étape du cycle de développement :</p>

                            <h5>1. Initialisation et Observation</h5>
                            <ul>
                                <li><code>git init</code> : Crée un nouveau dépôt Git dans le dossier actuel.</li>
                                <li><code>git status</code> : Affiche l&apos;état des fichiers (modifiés, indexés ou non suivis).</li>
                                <li><code>git log --oneline</code> : Visualise l&apos;historique des commits de manière concise.</li>
                            </ul>

                            <h5>2. Cycle de Sauvegarde (Le &quot;Workflow&quot; Local)</h5>
                            <ul>
                                <li><code>git add &lt;fichier&gt;</code> ou <code>git add .</code> : Déplace les modifications vers la Staging Area.</li>
                                <li><code>git commit -m &quot;message&quot;</code> : Enregistre définitivement les modifications dans le Dépôt Local.</li>
                            </ul>

                            <h5>3. Synchronisation avec le Serveur (GitHub)</h5>
                            <ul>
                                <li><code>git remote add origin URL</code> : Lie le dépôt local au dépôt GitHub .</li>
                                <li><code>git push origin &lt;branche&gt;</code> : Envoie vos commits locaux vers le dépôt distant.</li>
                                <li><code>git pull origin &lt;branche&gt;</code> : Récupère et fusionne les modifications distantes sur votre machine.</li>
                            </ul>
                            <h5>4. Gestion des Branches</h5>
                            <ul>
                                <li><code>git branch</code> : Affiche la liste des branches locales.</li>
                                <li><code>git branch &lt;nom_branche&gt;</code> : Crée une nouvelle branche.</li>
                                <li><code>git checkout &lt;nom_branche&gt;</code> : Bascule vers une branche.</li>
                                <li><code>git checkout -b &lt;nom_branche&gt;</code> : Crée une branche et bascule directement dessus.</li>
                                <li><code>git switch &lt;nom_branche&gt;</code> : Change de branche (commande moderne).</li>
                                <li><code>git switch -c &lt;nom_branche&gt;</code> : Crée une branche et bascule dessus.</li>
                                <li><code>git branch -d &lt;nom_branche&gt;</code> : Supprime une branche locale (si fusionnée).</li>
                                <li><code>git branch -D &lt;nom_branche&gt;</code> : Supprime une branche locale (forcé).</li>
                            </ul>

                            <h5>5. Fusion (Merge) et Conflits</h5>
                            <ul>
                                <li><code>git merge &lt;nom_branche&gt;</code> : Fusionne une branche dans la branche actuelle.</li>
                                <li><code>git diff</code> : Affiche les différences entre fichiers modifiés et dernière version.</li>
                                <li><code>git diff --staged</code> : Affiche les différences des fichiers déjà ajoutés au staging.</li>
                            </ul>

                            <h5>6. Récupération et Mise à jour du dépôt distant</h5>
                            <ul>
                                <li><code>git fetch</code> : Récupère les modifications distantes sans fusionner.</li>
                                <li><code>git remote -v</code> : Affiche les dépôts distants configurés.</li>
                                <li><code>git push -u origin &lt;branche&gt;</code> : Définit la branche distante par défaut (tracking).</li>
                                <li><code>git push origin --delete &lt;nom_branche&gt;</code> : Supprime une branche distante sur GitHub.</li>
                            </ul>

                            <h5>7. Annuler et Corriger (Commandes importantes)</h5>
                            <ul>
                                <li><code>git restore &lt;fichier&gt;</code> : Annule les modifications locales d’un fichier.</li>
                                <li><code>git restore --staged &lt;fichier&gt;</code> : Retire un fichier du staging area.</li>
                                <li><code>git reset HEAD &lt;fichier&gt;</code> : Retire un fichier du staging (ancienne méthode).</li>
                                <li><code>git reset --soft HEAD~1</code> : Annule le dernier commit mais garde les fichiers en staging.</li>
                                <li><code>git reset --hard HEAD~1</code> : Annule le dernier commit et supprime les modifications (dangereux).</li>
                                <li><code>git revert &lt;id_commit&gt;</code> : Annule un commit en créant un nouveau commit inverse.</li>
                            </ul>

                            <h5>8. Historique et Inspection avancée</h5>
                            <ul>
                                <li><code>git log</code> : Affiche l’historique complet des commits.</li>
                                <li><code>git log --graph --oneline</code> : Affiche l’historique sous forme de graphe.</li>
                                <li><code>git show &lt;id_commit&gt;</code> : Affiche les détails d’un commit (modifications incluses).</li>
                                <li><code>git blame &lt;fichier&gt;</code> : Affiche qui a modifié chaque ligne d’un fichier.</li>
                            </ul>

                            <h5>9. Configuration Git</h5>
                            <ul>
                                <li><code>git config --global user.name "Nom"</code> : Définit le nom de l’utilisateur.</li>
                                <li><code>git config --global user.email "email"</code> : Définit l’adresse email de l’utilisateur.</li>
                                <li><code>git config --list</code> : Affiche toute la configuration actuelle.</li>
                            </ul>

                            <h5>10. Sauvegarde temporaire (Stash)</h5>
                            <ul>
                                <li><code>git stash</code> : Sauvegarde temporairement les modifications non commit.</li>
                                <li><code>git stash list</code> : Affiche la liste des stash enregistrés.</li>
                                <li><code>git stash pop</code> : Restaure les modifications sauvegardées et supprime le stash.</li>
                                <li><code>git stash apply</code> : Restaure les modifications sans supprimer le stash.</li>
                            </ul>

                            <h5>11. Tags (Versionning)</h5>
                            <ul>
                                <li><code>git tag</code> : Affiche la liste des tags.</li>
                                <li><code>git tag v1.0</code> : Crée un tag de version.</li>
                                <li><code>git push origin v1.0</code> : Envoie un tag vers GitHub.</li>
                                <li><code>git push origin --tags</code> : Envoie tous les tags vers GitHub.</li>
                            </ul>

                            <h5>12. Commandes Linux utiles (vocabulaire EFM)</h5>
                            <ul>
                                <li><code>mkdir &lt;dossier&gt;</code> : Crée un dossier.</li>
                                <li><code>cd &lt;dossier&gt;</code> : Se déplacer dans un dossier.</li>
                                <li><code>ls</code> : Affiche les fichiers du dossier.</li>
                                <li><code>touch &lt;fichier&gt;</code> : Crée un fichier vide.</li>
                                <li><code>rm &lt;fichier&gt;</code> : Supprime un fichier.</li>
                                <li><code>rm -r &lt;dossier&gt;</code> : Supprime un dossier.</li>
                                <li><code>cat &lt;fichier&gt;</code> : Affiche le contenu d’un fichier.</li>
                                <li><code>echo "texte" &gt; fichier.txt</code> : Crée et écrit du texte dans un fichier.</li>
                                <li><code>echo "texte" &gt;&gt; fichier.txt</code> : Ajoute du texte à la fin d’un fichier.</li>
                            </ul>


                            <h4>III. Branches et Gestion des Conflits</h4>
                            <h5>Une branche :</h5>
                            <p>
                                Est une ligne de développement parallèle qui permet d&apos;isoler une nouvelle fonctionnalité sans risquer de corrompre la version stable du projet (souvent nommée main ou master).
                            </p>
                            <h5>Création et Navigation :</h5>
                            <p>Utilisez <code>git checkout -b &lt;nom-branche&gt;</code> pour créer et basculer instantanément sur une nouvelle branche.</p>
                            <h5>Fusion :</h5>
                            <p>La commande <code>git merge &lt;nom-branche&gt;</code> intègre les changements d&apos;une branche secondaire dans la branche actuelle.</p>
                            <h5>Un conflit :</h5>
                            <p>
                                Survient lorsque deux personnes modifient la même ligne d&apos;un fichier. Git marque alors le fichier avec des balises spécifiques (<code>&lt;&lt;&lt;&lt;&lt;&lt;&lt;</code>, <code>=======</code>, <code>&gt;&gt;&gt;&gt;&gt;&gt;&gt;</code>).
                                Pour le résoudre, vous devez choisir manuellement le code à conserver, supprimer les balises, puis effectuer un nouveau commit de résolution.
                            </p>

                            <h4>IV. Collaboration via GitHub et Pull Requests</h4>
                            <h5>Pull Requests (PR) :</h5>
                            <p>Demande formelle de fusionner votre travail dans la branche principale après une phase de revue de code.</p>
                            <h5>GitHub :</h5>
                            <p>La plateforme cloud qui héberge les dépôts Git et facilite le travail d&apos;équipe grâce aux Pull Requests.</p>

                            <p>Le processus de collaboration standard suit ces étapes :</p>
                            <ol>
                                <li>Créer une branche locale pour une tâche précise.</li>
                                <li>Effectuer les modifications et les commits.</li>
                                <li>Pousser la branche sur GitHub (<code>git push</code>).</li>
                                <li>Ouvrir une Pull Request sur l&apos;interface GitHub.</li>
                                <li>Attendre la validation (ou les corrections demandées) avant la fusion finale.</li>
                            </ol>

                            <h4>V. Définitions</h4>
                            <dl>
                                <dt><strong>Git</strong></dt>
                                <dd>Git est un système de gestion de versions qui permet d’enregistrer, suivre et gérer les modifications d’un projet au cours du temps.</dd>
                                <br />
                                <dt><strong>Système de gestion de versions</strong></dt>
                                <dd>Un système de gestion de versions est un outil qui permet de conserver l’historique des changements d’un projet et de revenir à une version précédente si nécessaire.</dd>
                                <br />
                                <dt><strong>GitHub</strong></dt>
                                <dd>GitHub est une plateforme en ligne qui permet d’héberger des dépôts Git et de faciliter le travail collaboratif entre développeurs.</dd>
                                <br />
                                <dt><strong>Repository (Dépôt)</strong></dt>
                                <dd>Un repository est un dossier contenant les fichiers d’un projet ainsi que l’historique de leurs modifications.</dd>
                                <br />
                                <dt><strong>Dépôt local</strong></dt>
                                <dd>Un dépôt local est un repository Git stocké sur l’ordinateur du développeur.</dd>
                                <br />
                                <dt><strong>Dépôt distant</strong></dt>
                                <dd>Un dépôt distant est un repository hébergé sur une plateforme en ligne comme GitHub.</dd>
                                <br />
                                <dt><strong>Commit</strong></dt>
                                <dd>Un commit est une sauvegarde des modifications d’un projet avec un message descriptif.</dd>
                                <br />
                                <dt><strong>Message de commit</strong></dt>
                                <dd>Un message de commit est un texte court qui décrit les modifications enregistrées lors d’un commit.</dd>
                                <br />
                                <dt><strong>Staging area (zone de préparation)</strong></dt>
                                <dd>La staging area est une zone intermédiaire où l’on prépare les fichiers avant de les enregistrer avec un commit.</dd>
                                <br />
                                <dt><strong>Branch (Branche)</strong></dt>
                                <dd>Une branche est une ligne de développement indépendante qui permet de travailler sur une fonctionnalité sans affecter la branche principale.</dd>
                                <br />
                                <dt><strong>Branche principale (main / master)</strong></dt>
                                <dd>La branche principale est la branche par défaut d’un projet, contenant la version stable du code.</dd>
                                <br />
                                <dt><strong>Clone</strong></dt>
                                <dd>Cloner un dépôt signifie copier un dépôt distant vers son ordinateur local.</dd>
                                <br />
                                <dt><strong>Push</strong></dt>
                                <dd>Le push permet d’envoyer les commits du dépôt local vers le dépôt distant.</dd>
                                <br />
                                <dt><strong>Pull</strong></dt>
                                <dd>Le pull permet de récupérer les modifications du dépôt distant vers le dépôt local.</dd>
                                <br />
                                <dt><strong>Remote</strong></dt>
                                <dd>Un remote est un lien entre un dépôt local et un dépôt distant.</dd>
                                <br />
                                <dt><strong>Historique</strong></dt>
                                <dd>L’historique est l’ensemble des commits enregistrés dans un repository.</dd>
                                <br />
                                <dt><strong>Conflit</strong></dt>
                                <dd>Un conflit apparaît lorsque Git ne peut pas fusionner automatiquement des modifications différentes sur les mêmes lignes de code.</dd>
                                <br />
                                <dt><strong>Collaboration</strong></dt>
                                <dd>La collaboration est le travail à plusieurs développeurs sur un même projet en utilisant Git et GitHub.</dd>
                                <br />
                                <dt><strong>Version</strong></dt>
                                <dd>Une version est un état précis et enregistré d’un projet à un moment donné.</dd>
                            </dl>

                            <h4>VI. Merge vs Rebase</h4>
                            <h5>Merge</h5>
                            <p>
                                Un merge est une opération qui permet de fusionner une branche avec une autre en conservant l’historique des deux branches.
                                <br />
                                En clair : Git rassemble les changements et crée un commit de fusion.
                                <br />
                                À retenir pour le contrôle : L’historique est conservé, Un nouveau commit de merge est créé, Utilisé en travail d’équipe.
                            </p>

                            <h5>Rebase</h5>
                            <p>
                                Un rebase est une opération qui permet de réappliquer les commits d’une branche sur une autre, en réécrivant l’historique.
                                <br />
                                En clair : Git déplace les commits pour avoir un historique plus linéaire.
                                <br />
                                À retenir : L’historique est modifié, Pas de commit de fusion, Historique plus propre.
                            </p>

                            <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1rem' }}>
                                <thead>
                                    <tr>
                                        <th style={{ borderBottom: '1px solid #e5e7eb', padding: '0.5rem', textAlign: 'left' }}>Merge</th>
                                        <th style={{ borderBottom: '1px solid #e5e7eb', padding: '0.5rem', textAlign: 'left' }}>Rebase</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Fusionne les branches</td>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Déplace les commits</td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Crée un commit de merge</td>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Ne crée pas de commit de merge</td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Conserve l’historique</td>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Réécrit l’historique</td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '0.5rem' }}>Plus sûr en équipe</td>
                                        <td style={{ padding: '0.5rem' }}>À éviter sur branches partagées</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    )}

                    {/* 4.B EFM */}
                    {currentMode === 'EFM' && (
                        <div className="glass-card" style={{ marginTop: '1.5rem' }}>
                            <h3>4.B – EFM (Questions + correction)</h3>
                            <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '0.5rem', fontSize: '0.9rem' }}>
                                <thead>
                                    <tr>
                                        <th style={{ borderBottom: '1px solid #e5e7eb', padding: '0.5rem', width: '40%' }}>Question</th>
                                        <th style={{ borderBottom: '1px solid #e5e7eb', padding: '0.5rem' }}>Correction</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Q1. Qu’est-ce qu’un système de contrôle de version ?</td>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Outil qui enregistre les changements de fichiers dans le temps pour gérer l&apos;historique.</td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Q2. Citer deux avantages d’un système de gestion de versions.</td>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Historique complet + Travail collaboratif sans écrasement.</td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Q3. Que signifie Git ?</td>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Système de contrôle de version <strong>décentralisé</strong> (DVCS).</td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Q4. Que signifie GitLab ?</td>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>GitLab est une **plateforme web** (forge logicielle) qui héberge des dépôts Git et ajoute des fonctionnalités comme la gestion de tickets, l’intégration continue (CI/CD) et la revue de code.</td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Q5. Différence Git vs GitHub ?</td>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}><strong>Git</strong> = outil (moteur local). <br /> <strong>GitHub</strong> = service Cloud (hébergement).</td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Q6. Commandes clone et push ?</td>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}><code>git clone &lt;url&gt;</code> pour copier. <br /> <code>git push</code> pour envoyer.</td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Q7. Commandes init et status ?</td>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}><code>git init</code> (créer dépôt). <br /> <code>git status</code> (voir état).</td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Q8. Commandes add et commit ?</td>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}><code>git add .</code> (ajouter). <br /> <code>git commit -m &quot;msg&quot;</code> (sauvegarder).</td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Q9. Commandes branche ?</td>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}><code>git branch &lt;nom&gt;</code> (créer). <br /> <code>git switch &lt;nom&gt;</code> (changer).</td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Q10. Commande récupérer modification d'une branche distante ?</td>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}><code>git pull</code> </td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Q11. Citer trois avantages de Git.</td>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>1. Travail hors-ligne.    <br /> 2. Branches faciles. <br /> 3. Rapidité/Sécurité.</td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Q12. Citer deux différences majeures entre GitHub et GitLab.</td>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>1. GitHub est plus orienté développement open source, tandis que GitLab est plus orienté DevOps. <br />
                                            2. GitHub est plus orienté développement open source, tandis que GitLab est plus orienté DevOps.</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    )}
                </section>
            )}

            {/* ============================ CHAPITRE 5 ============================ */}
            {currentChapter === 'Qualité du code' && (
                <section style={{ marginBottom: '3rem' }}>
                    <h2 className="text-center">5. Qualité du code (SonarQube)</h2>

                    {/* 5.A COURS */}
                    {currentMode === 'Cours' && (
                        <div className="glass-card" style={{ marginTop: '1.5rem' }}>
                            <h3>5.A – Cours</h3>

                            <h4>1. Qu’est-ce que la qualité du code ?</h4>
                            <p>Mesure objective de la lisibilité, de la maintenabilité, de la fiabilité et de la sécurité d’un programme.</p>
                            <p><strong>À savoir :</strong> Un code de qualité réduit les bugs, facilite l’évolution, améliore la sécurité et diminue la dette technique.</p>

                            <h4>2. SonarQube : rôle & objectifs</h4>
                            <p>SonarQube est un outil d’analyse de qualité de code qui :</p>
                            <ul>
                                <li>analyse automatiquement ton code source</li>
                                <li>détecte des bugs, des vulnérabilités et des code smells</li>
                                <li>fournit des métriques de qualité</li>
                                <li>centralise les résultats dans un tableau de bord clair</li>
                                <li>mesure la dette technique et l’évolution dans le temps</li>
                            </ul>
                            <p><strong>Phrase clé à apprendre :</strong> SonarQube permet d’analyser en continu un projet pour améliorer sa maintenabilité, fiabilité et sécurité en détectant automatiquement les défauts.</p>

                            <h4>3. Les catégories de défauts</h4>
                            <p>Tu dois pouvoir expliquer ces trois catégories comme si le prof te faisait réciter :</p>
                            <ul>
                                <li><strong>Bugs</strong> : erreurs logiques qui peuvent provoquer un mauvais fonctionnement du logiciel.</li>
                                <li><strong>Vulnérabilités</strong> : failles de sécurité exploitables.</li>
                                <li><strong>Code Smells</strong> : défauts de conception ou mauvaises pratiques qui rendent le code difficile à maintenir.</li>
                            </ul>

                            <h4>4. Les métriques et ce qu’elles mesurent</h4>
                            <p>Tu dois absolument connaître ce que mesurent ces métriques :</p>
                            <ul>
                                <li><strong>Complexité cyclomatique</strong> : mesure le nombre de chemins d’exécution possibles dans le code — plus elle est élevée, plus le code est difficile à comprendre et tester.</li>
                                <li><strong>Duplication de code</strong> : identifie les lignes répliquées, source de maintenance coûteuse.</li>
                                <li><strong>Couverture</strong> : proportion de code couverte par des tests (via PHPUnit par exemple).</li>
                            </ul>

                            <h4>5. Mesures et Notes affichées par SonarQube</h4>
                            <p>SonarQube utilise un système de notation de <strong>A à E</strong> pour évaluer le risque et la qualité sur plusieurs axes. Voici comment interpréter ces notes :</p>

                            <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1rem', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
                                <thead>
                                    <tr style={{ backgroundColor: '#1e293b', color: 'white' }}>
                                        <th style={{ padding: '0.75rem', border: '1px solid #334155', textAlign: 'center' }}>Note</th>
                                        <th style={{ padding: '0.75rem', border: '1px solid #334155', textAlign: 'left' }}>Signification & Critères</th>
                                        <th style={{ padding: '0.75rem', border: '1px solid #334155', textAlign: 'center' }}>Niveau de Risque</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td style={{ padding: '0.75rem', border: '1px solid #e2e8f0', textAlign: 'center', fontWeight: 'bold', color: '#16a34a' }}>A</td>
                                        <td style={{ padding: '0.75rem', border: '1px solid #e2e8f0' }}>Aucun bug / vulnérabilité, ou dette technique très faible.</td>
                                        <td style={{ padding: '0.75rem', border: '1px solid #e2e8f0', textAlign: 'center' }}><span style={{ backgroundColor: '#dcfce7', color: '#166534', padding: '0.2rem 0.5rem', borderRadius: '0.25rem', fontSize: '0.8rem' }}>Faible</span></td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '0.75rem', border: '1px solid #e2e8f0', textAlign: 'center', fontWeight: 'bold', color: '#84cc16' }}>B</td>
                                        <td style={{ padding: '0.75rem', border: '1px solid #e2e8f0' }}>Au moins 1 bug mineur ou 1 vulnérabilité mineure.</td>
                                        <td style={{ padding: '0.75rem', border: '1px solid #e2e8f0', textAlign: 'center' }}><span style={{ backgroundColor: '#f0fdf4', color: '#15803d', padding: '0.2rem 0.5rem', borderRadius: '0.25rem', fontSize: '0.8rem' }}>Jaloux</span></td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '0.75rem', border: '1px solid #e2e8f0', textAlign: 'center', fontWeight: 'bold', color: '#eab308' }}>C</td>
                                        <td style={{ padding: '0.75rem', border: '1px solid #e2e8f0' }}>Au moins 1 bug majeur ou 1 vulnérabilité majeure.</td>
                                        <td style={{ padding: '0.75rem', border: '1px solid #e2e8f0', textAlign: 'center' }}><span style={{ backgroundColor: '#fef9c3', color: '#854d0e', padding: '0.2rem 0.5rem', borderRadius: '0.25rem', fontSize: '0.8rem' }}>Moyen</span></td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '0.75rem', border: '1px solid #e2e8f0', textAlign: 'center', fontWeight: 'bold', color: '#f97316' }}>D</td>
                                        <td style={{ padding: '0.75rem', border: '1px solid #e2e8f0' }}>Au moins 1 bug critique ou 1 vulnérabilité critique.</td>
                                        <td style={{ padding: '0.75rem', border: '1px solid #e2e8f0', textAlign: 'center' }}><span style={{ backgroundColor: '#ffedd5', color: '#9a3412', padding: '0.2rem 0.5rem', borderRadius: '0.25rem', fontSize: '0.8rem' }}>Élevé</span></td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '0.75rem', border: '1px solid #e2e8f0', textAlign: 'center', fontWeight: 'bold', color: '#ef4444' }}>E</td>
                                        <td style={{ padding: '0.75rem', border: '1px solid #e2e8f0' }}>Au moins 1 bug bloquant. Code très difficile à maintenir.</td>
                                        <td style={{ padding: '0.75rem', border: '1px solid #e2e8f0', textAlign: 'center' }}><span style={{ backgroundColor: '#fee2e2', color: '#991b1b', padding: '0.2rem 0.5rem', borderRadius: '0.25rem', fontSize: '0.8rem' }}>Critique</span></td>
                                    </tr>
                                </tbody>
                            </table>

                            <h5>Détail des métriques clés</h5>
                            <dl>
                                <dt><strong>Reliability Rating (Bugs)</strong></dt>
                                <dd>Note basée sur la gravité du pire bug trouvé. (E = Bug bloquant).</dd>
                                <br />
                                <dt><strong>Security Rating (Vulnerabilities)</strong></dt>
                                <dd>Note basée sur la gravité de la pire vulnérabilité trouvée. (E = Faille critique).</dd>
                                <br />
                                <dt><strong>Maintainability (Code Smells / Dette Technique)</strong></dt>
                                <dd>Note basée sur le ratio de dette technique (temps pour fixer / temps de dev). A &lt; 5%, E &gt; 50%.</dd>
                                <br />
                                <dt><strong>Security Review Rating (Security Hotspots)</strong></dt>
                                <dd>Pourcentage de hotspots (points sensibles de sécurité) qui ont été <em>revus</em> par un humain. (A = &ge; 80% revus, E &lt; 30%).</dd>
                            </dl>

                            <h5>Autres Indicateurs Importants</h5>
                            <ul>
                                <li><strong>Coverage (%)</strong> : Pourcentage du code exécuté par les tests unitaires. Vise &gt; 80%.</li>
                                <li><strong>Duplications (%)</strong> : Pourcentage de code copié-collé. Doit être le plus bas possible.</li>
                                <li><strong>Complexity</strong> : Complexité cyclomatique moyenne. Si élevé, code dur à tester et maintenir.</li>
                                <li><strong>Technical Debt</strong> : Estimation du temps nécessaire pour corriger tous les Code Smells.</li>
                                <li><strong>Quality Gate (Passed/Failed)</strong> : Verdict final. Si &quot;Failed&quot;, le code ne doit pas aller en production.</li>
                            </ul>

                            <h4>6. SonarScanner & workflow</h4>
                            <p>Un point clé pour montrer que tu comprends l’outil :</p>
                            <ul>
                                <li><strong>SonarScanner</strong> est le programme qui analyse le code source et envoie les résultats à SonarQube.</li>
                                <li>Il s’intègre souvent dans un pipeline CI/CD pour exécuter l’analyse à chaque changement.</li>
                            </ul>

                            <h4>7. Integration pratique avec PHPUnit</h4>
                            <p>La partie pratique de ton guide montre le workflow classique :</p>
                            <ol>
                                <li>Exécuter <strong>PHPUnit</strong> pour générer un rapport de couverture de tests.</li>
                                <li>Exécuter <strong>SonarScanner</strong> pour analyser le code et lire ce rapport.</li>
                                <li>Consulter les résultats dans le tableau de bord SonarQube.</li>
                            </ol>
                            <p><strong>Très important :</strong> SonarQube ne remplace pas les tests ; il enrichit leur analyse.</p>

                            <h4>8. Pourquoi utiliser SonarQube ?</h4>
                            <p>Tu dois être capable de lister au moins trois bénéfices :</p>
                            <ul>
                                <li>Détection précoce des bugs et risques avant mise en production.</li>
                                <li>Analyse de sécurité automatique des failles.</li>
                                <li>Visualisation des métriques pour suivre l’évolution de la qualité.</li>
                                <li>Mesure de la dette technique pour planifier les améliorations.</li>
                            </ul>

                            <h4>9. Autres Definitions À Retenir</h4>
                            <dl>
                                <dt><strong>Analyse statique</strong></dt>
                                <dd>Analyse du code sans l’exécuter pour détecter défauts, complexité ou mauvaises pratiques.</dd>
                                <br />
                                <dt><strong>Quality Gates</strong></dt>
                                <dd>Conditions de qualité que le code doit satisfaire avant d’être accepté.</dd>
                                <br />
                                <dt><strong>Technical debt</strong></dt>
                                <dd>Dette technique — coût potentiel des défauts non corrigés.</dd>
                                <br />
                                <dt><strong>Tableau de bord</strong></dt>
                                <dd>Interface qui montre les scores et métriques.</dd>
                                <br />
                                <dt><strong>Tests automatisés</strong></dt>
                                <dd>
                                    Tests exécutés automatiquement pour vérifier que le code fonctionne correctement après chaque modification.
                                    <ul>
                                        <li><em>Test unitaire</em> : teste une fonction ou une classe isolée.</li>
                                        <li><em>Test d’intégration</em> : teste la collaboration entre plusieurs composants.</li>
                                    </ul>
                                </dd>
                                <br />
                                <dt><strong>PHPUnit</strong></dt>
                                <dd>
                                    Framework de tests unitaires pour PHP qui permet d’écrire et d’exécuter des tests pour vérifier le bon fonctionnement du code.
                                    <ul>
                                        <li><em>Cas de test (Test Case)</em> : scénario à tester.</li>
                                        <li><em>Assertions</em> : vérifications des résultats attendus.</li>
                                    </ul>
                                </dd>
                                <br />
                                <dt><strong>Xdebug</strong></dt>
                                <dd>
                                    Outil de débogage et d’analyse pour PHP, utilisé pour détecter les erreurs, suivre l’exécution du code et mesurer la couverture de tests.
                                    <br />
                                    <em>Couverture de code</em> : pourcentage du code exécuté par les tests.
                                </dd>
                                <br />
                                <dt><strong>SonarScanner</strong></dt>
                                <dd>Programme qui analyse le code source et envoie les résultats à SonarQube, souvent intégré dans un pipeline CI/CD.</dd>
                            </dl>

                            <h4>10. Mini-résumé pour apprendre vite</h4>
                            <p>
                                SonarQube permet d’analyser automatiquement le code source pour détecter bugs, vulnérabilités et code smells,
                                mesurer des métriques de qualité (comme la complexité et la couverture), et suivre l’état du code dans le temps via un tableau de bord.
                            </p>
                        </div>
                    )}

                    {/* 5.B EFM */}
                    {currentMode === 'EFM' && (
                        <div className="glass-card" style={{ marginTop: '1.5rem' }}>
                            <h3>5.B – EFM (Questions + correction)</h3>
                            <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '0.5rem', fontSize: '0.9rem' }}>
                                <thead>
                                    <tr>
                                        <th style={{ borderBottom: '1px solid #e5e7eb', padding: '0.5rem', width: '40%' }}>Question</th>
                                        <th style={{ borderBottom: '1px solid #e5e7eb', padding: '0.5rem' }}>Correction</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Q1. Qu’est-ce que la qualité du code ?</td>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Mesure de la <strong>maintenabilité</strong>, <strong>fiabilité</strong> et <strong>efficacité</strong>. Code propre et testé.</td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Q2. Pourquoi est-ce important ?</td>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Réduit bugs et coût de maintenance, facilite intégration nouveaux devs.</td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Q3. Comment mesurer ?</td>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Tests auto, analyse statique (SonarQube), revue de code.</td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Q4. Qu’est-ce que SonarQube ?</td>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Plateforme d’<strong>inspection continue</strong> (analyse statique) pour détecter anomalies.</td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Q6. Types de défauts identifiés ?</td>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Bugs, Vulnérabilités, Code Smells, Duplications.</td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Q7. Définir Bug, Vulnérabilité, Code Smell.</td>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>
                                            <strong>Bug</strong> : Erreur runtime.<br />
                                            <strong>Vulnérabilité</strong> : Faille sécurité.<br />
                                            <strong>Code Smell</strong> : Défaut conception (maintenance difficile).
                                        </td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Q8. Dette technique ?</td>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Coût futur du &quot;Rework&quot; causé par des solutions rapides/sales maintenant.</td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Q9. Quality Gate ?</td>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Seuils de validation (Feu vert/rouge) pour accepter le code en prod.</td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Q10. Notes A à E ?</td>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Notation maintenabilité/sécurité. <strong>A</strong>=Excellent, <strong>E</strong>=Critique.</td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '0.5rem' }}>Q12. SonarQube remplace-t-il les tests ?</td>
                                        <td style={{ padding: '0.5rem' }}><strong>Non</strong>. Il fait de l&apos;analyse statique. Les tests font de l&apos;analyse dynamique. Ils sont complémentaires.</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    )}
                </section>
            )}

            {/* ============================ CHAPITRE 6 ============================ */}
            {currentChapter === 'DevOps CI/CD' && (
                <section style={{ marginBottom: '3rem' }}>
                    <h2 className="text-center">6. Mettre en œuvre les outils de la chaîne DevOps</h2>

                    {/* 5.A COURS */}
                    {currentMode === 'Cours' && (
                        <div className="glass-card" style={{ marginTop: '1.5rem' }}>
                            <h3>6.A – Cours</h3>

                            <h4>I. Culture DevOps</h4>
                            <p>DevOps : culture et méthodologie qui vise à briser les silos entre développeurs (Dev) et administrateurs systèmes (Ops) pour livrer plus vite et plus fiablement des logiciels.</p>

                            <h5>C.A.L.M.S : 5 piliers essentiels</h5>
                            <ul>
                                <li><strong>Culture</strong> : confiance et responsabilité partagée entre équipes.</li>
                                <li><strong>Automatisation</strong> : supprimer les tâches répétitives et manuelles pour gagner du temps et réduire les erreurs.</li>
                                <li><strong>Lean</strong> : maximiser la valeur apportée et éliminer le gaspillage dans les processus.</li>
                                <li><strong>Mesure</strong> : suivre des métriques pour améliorer continuellement le flux de travail.</li>
                                <li><strong>Sharing</strong> : partager connaissances, succès et pratiques pour renforcer l’équipe.</li>
                            </ul>
                            <p><strong>Principe “You build it, you run it”</strong> : l’équipe qui écrit le code est aussi responsable de son bon fonctionnement en production.</p>

                            <h4>II. Pipeline CI/CD</h4>
                            <ul>
                                <li><strong>CI (Intégration Continue)</strong> : chaque développeur intègre fréquemment son code dans un dépôt partagé. Chaque intégration déclenche automatiquement des tests pour détecter rapidement les erreurs.</li>
                                <li><strong>CD (Continuous Delivery)</strong> : code toujours prêt à être déployé. La mise en production nécessite une validation humaine (bouton de déploiement).</li>
                                <li><strong>CD (Continuous Deployment)</strong> : code automatiquement déployé en production dès qu’il passe tous les tests, aucune intervention humaine nécessaire.</li>
                            </ul>
                            <p><strong>Objectif du pipeline CI/CD</strong> : automatiser les tests, la validation et le déploiement pour accélérer la livraison et garantir la qualité.</p>

                            <h4>III. Outils et Technologies Clés</h4>
                            <p>Les outils DevOps facilitent les pratiques DevOps comme la CI/CD, la surveillance, l’automatisation, la gestion de configuration, le build et le déploiement.</p>
                            <ul>
                                <li><strong>Docker (conteneurisation)</strong> : emballer une application avec toutes ses dépendances dans un conteneur. Avantage : fonctionne exactement de la même manière sur tous les environnements (“Ça marche chez moi et sur le serveur”).</li>
                                <li><strong>Kubernetes (orchestration)</strong> : déploie, met à l’échelle et gère automatiquement des milliers de conteneurs Docker. Il supervise leur disponibilité et équilibre la charge.</li>
                                <li><strong>Infrastructure as Code (IaC)</strong> : définir et gérer serveurs, réseaux et configurations via des fichiers de configuration versionnés comme du code, plutôt que de manipulations manuelles.</li>
                            </ul>
                            <p><strong>Avantage de ces outils</strong> : automatisation complète, réduction des erreurs humaines, déploiements rapides et fiables.</p>

                            <h4>IV. Méthodes et Bonnes Pratiques DevOps</h4>
                            <ul>
                                <li><strong>Infrastructure as Code (IaC)</strong> : utiliser des outils comme Terraform ou Ansible pour versionner l’infrastructure comme du code.</li>
                                <li><strong>Gestion de configuration</strong> : automatiser la configuration des serveurs et applications pour garantir cohérence et rapidité (ex : Ansible, Puppet, Chef).</li>
                                <li><strong>Contrôle de versions</strong> : Git est essentiel pour collaborer efficacement et gérer l’historique du code.</li>
                                <li><strong>Tests automatisés</strong> : unitaires, d’intégration, fonctionnels ; ils assurent que le code reste stable à chaque modification.</li>
                                <li><strong>Observabilité et monitoring</strong> : utilisation d’outils comme Prometheus, Grafana, ELK Stack pour suivre l’état des systèmes, détecter les incidents et le feedback continu.</li>
                                <li><strong>Boucle de feedback rapide</strong> : détecter rapidement les erreurs en production et les corriger grâce à des alertes et des métriques.</li>
                            </ul>

                            <h4>V. DevSecOps – sécurité intégrée</h4>
                            <ul>
                                <li>Intégrer la sécurité dès la conception et tout au long du pipeline CI/CD.</li>
                                <li>Automatiser les tests de sécurité (ex : scans de vulnérabilités, analyses statiques de code).</li>
                                <li>Sensibiliser toutes les équipes à la sécurité pour réduire les risques humains.</li>
                            </ul>

                            <h4>VI. Avantages concrets pour l’entreprise</h4>
                            <ul>
                                <li>Réduction du temps de mise sur le marché (time-to-market).</li>
                                <li>Diminution des incidents et bugs en production grâce aux tests et monitoring continus.</li>
                                <li>Collaboration renforcée entre développeurs, opérationnels et sécurité.</li>
                                <li>Capacité à déployer rapidement de nouvelles fonctionnalités avec confiance.</li>
                                <li>Amélioration continue des processus grâce aux métriques et feedbacks.</li>
                            </ul>

                            <h4>Autres Définitions importantes de DevOps</h4>
                            <dl>
                                <dt><strong>Cycle de vie DevOps</strong></dt>
                                <dd>Ensemble continu de phases (planification, développement, tests, déploiement, opérations, surveillance, feedback) qui assurent une livraison rapide, de qualité et fiable.</dd>
                                <br />
                                <dt><strong>Culture DevOps</strong></dt>
                                <dd>Repose sur la collaboration, la communication, l’automatisation, et l’amélioration continue entre toutes les équipes impliquées.</dd>
                                <br />
                                <dt><strong>Automatisation</strong></dt>
                                <dd>Rendre automatiques des tâches répétitives (tests, build, déploiement, surveillance) pour réduire les erreurs humaines et accélérer les processus.</dd>
                                <br />
                                <dt><strong>Collaboration inter-équipes</strong></dt>
                                <dd>Développeurs, opérationnels et parfois testeurs et experts sécurité travaillent ensemble tout au long du cycle DevOps pour maximiser l’efficacité.</dd>
                            </dl>

                            <h4 style={{ marginTop: '2rem' }}>COMMANDES DOCKER</h4>

                            <h5>IMAGES DOCKER</h5>
                            <ul>
                                <li>Télécharger une image : <code>docker pull nom_image</code></li>
                                <li>Lister les images locales : <code>docker images</code></li>
                                <li>Supprimer une image : <code>docker rmi nom_image</code></li>
                            </ul>

                            <h5>CONTENEURS DOCKER</h5>
                            <ul>
                                <li>Créer et lancer : <code>docker run nom_image</code></li>
                                <li>Lancer en arrière-plan : <code>docker run -d nom_image</code></li>
                                <li>Lancer avec un nom personnalisé : <code>docker run --name mon_conteneur nom_image</code></li>
                                <li>Voir les conteneurs actifs : <code>docker ps</code></li>
                                <li>Voir tous les conteneurs : <code>docker ps -a</code></li>
                                <li>Arrêter un conteneur : <code>docker stop id_conteneur</code></li>
                                <li>Supprimer un conteneur : <code>docker rm id_conteneur</code></li>
                            </ul>

                            <h5>DÉMARRER / REDÉMARRER</h5>
                            <ul>
                                <li>Démarrer un conteneur existant : <code>docker start id_conteneur</code></li>
                                <li>Redémarrer un conteneur : <code>docker restart id_conteneur</code></li>
                            </ul>

                            <h5>LOGS & TERMINAL</h5>
                            <ul>
                                <li>Voir les logs d’un conteneur : <code>docker logs id_conteneur</code></li>
                                <li>Entrer dans un conteneur : <code>docker exec -it id_conteneur bash</code></li>
                            </ul>

                            <h5>PORTS & VOLUMES</h5>
                            <ul>
                                <li>Mapper un port : <code>docker run -p 8080:80 nom_image</code></li>
                                <li>Monter un dossier local : <code>docker run -v chemin_local:/chemin_conteneur nom_image</code></li>
                            </ul>

                            <h5>DOCKERFILE & BUILD</h5>
                            <ul>
                                <li>Construire une image : <code>docker build -t nom_image .</code></li>
                            </ul>
                            <p style={{ fontWeight: 600, marginTop: '0.5rem' }}>Exemple Dockerfile :</p>
                            <pre style={{ background: '#0f172a', color: 'white', padding: '0.75rem', borderRadius: '0.75rem', fontSize: '0.8rem', overflowX: 'auto' }}>
                                {`FROM node
WORKDIR /app
COPY . .
RUN npm install
CMD ["npm", "start"]`}
                            </pre>

                            <h5>DOCKER COMPOSE</h5>
                            <ul>
                                <li>Lancer les services : <code>docker-compose up</code></li>
                                <li>Arrêter les services : <code>docker-compose down</code></li>
                            </ul>

                            <h5>NETTOYAGE DOCKER</h5>
                            <ul>
                                <li>Nettoyer ressources inutiles : <code>docker system prune</code></li>
                            </ul>
                        </div>
                    )}

                    {/* 5.B EFM */}
                    {currentMode === 'EFM' && (
                        <div className="glass-card" style={{ marginTop: '1.5rem' }}>
                            <h3>6.B – EFM (Questions + correction)</h3>
                            <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '0.5rem', fontSize: '0.9rem' }}>
                                <thead>
                                    <tr>
                                        <th style={{ borderBottom: '1px solid #e5e7eb', padding: '0.5rem', width: '40%' }}>Question</th>
                                        <th style={{ borderBottom: '1px solid #e5e7eb', padding: '0.5rem' }}>Correction</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Q1. Qu’est-ce que le DevOps ?</td>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Culture/Pratique de collaboration Dev + Ops pour cycle de dev court et fiable.</td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Q2. Objectif principal ?</td>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Accélérer livraison logicielle fiable via automatisation.</td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Q3. TTM (Time To Market) ?</td>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Temps entre l&apos;idée et la disponibilité produit pour les utilisateurs.</td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Q5. CI (Intégration Continue) ?</td>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Fusion fréquente du code (plusieurs fois/jour) avec tests automatiques.</td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Q6. CD (Déploiement Continu) ?</td>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Extension de CI : mise en prod automatique sans intervention humaine.</td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Q7. Différence CI vs CD ?</td>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>CI s&apos;arrête aux tests/artefacts. CD déploie en production auto.</td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Q8. Pipeline CI/CD ?</td>
                                        <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>Automatisation étapes : Commit → Build → Test → Package → Deploy.</td>
                                    </tr>
                                    <tr>
                                        <td style={{ padding: '0.5rem' }}>Q10. Deux avantages automatisation ?</td>
                                        <td style={{ padding: '0.5rem' }}>1. Réduction erreurs humaines. 2. Rapidité (délivrance fréquente).</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    )}
                </section>
            )}
        </div>
    );
};

export default Agile;