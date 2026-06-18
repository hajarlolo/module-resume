import React, { useState } from 'react';

/* ─────────────────────────────────────────────
   DESIGN TOKENS
   SQL  theme → indigo  (#6366f1 / #e0e7ff)
   NoSQL theme → emerald (#10b981 / #d1fae5)
───────────────────────────────────────────── */
const TOKEN = {
  sql: { accent: '#6366f1', light: '#e0e7ff', text: '#3730a3' },
  nosql: { accent: '#10b981', light: '#d1fae5', text: '#065f46' },
};

const S = {
  root: { maxWidth: '1100px', margin: '0 auto', paddingBottom: '4rem', fontFamily: 'inherit' },
  header: { textAlign: 'center', marginBottom: '2rem' },
  subtitle: { maxWidth: '860px', margin: '0.5rem auto 0', color: 'var(--text-muted, #64748b)', fontSize: '0.9rem' },
  pillRow: { display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap', marginTop: '1rem' },
  pill: (theme) => ({
    background: TOKEN[theme].light,
    color: TOKEN[theme].text,
    borderRadius: '20px',
    padding: '4px 14px',
    fontSize: '0.78rem',
    fontWeight: 700,
    border: `1px solid ${TOKEN[theme].accent}33`,
  }),

  /* Part divider */
  partDivider: (theme) => ({
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    margin: '2.5rem 0 1.5rem',
    borderTop: `2px solid ${TOKEN[theme].accent}`,
    paddingTop: '1rem',
  }),
  partNum: (theme) => ({
    background: TOKEN[theme].accent,
    color: '#fff',
    borderRadius: '8px',
    padding: '4px 12px',
    fontSize: '0.7rem',
    fontWeight: 800,
    letterSpacing: '0.1em',
    whiteSpace: 'nowrap',
  }),
  partTitle: { margin: 0, fontSize: '1rem', fontWeight: 700, color: 'var(--text, #1e293b)' },

  /* Tab bar */
  tabs: { display: 'flex', flexWrap: 'wrap', gap: '6px', justifyContent: 'center', marginBottom: '1.5rem' },
  tab: (active, theme) => ({
    padding: '7px 14px',
    borderRadius: '20px',
    border: 'none',
    cursor: 'pointer',
    fontWeight: active ? 700 : 500,
    fontSize: '0.8rem',
    background: active ? TOKEN[theme].accent : 'var(--surface-2, #f1f5f9)',
    color: active ? '#fff' : 'var(--text, #334155)',
    transition: 'all 0.18s',
  }),

  /* Layout helpers */
  conceptGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '12px', marginBottom: '1rem' },
  codeGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '12px', marginBottom: '8px' },
  card: {
    background: 'var(--surface-2, #f8fafc)',
    border: '1px solid var(--border, #e2e8f0)',
    borderRadius: '10px',
    padding: '14px',
  },
  cardH4: { margin: '0 0 8px', fontSize: '0.82rem', fontWeight: 700, color: 'var(--text, #334155)' },
  pillList: { display: 'flex', flexWrap: 'wrap', gap: '5px' },
  inlinePill: {
    background: 'var(--surface, #fff)',
    border: '1px solid var(--border, #e2e8f0)',
    borderRadius: '5px',
    padding: '2px 7px',
    fontSize: '0.72rem',
    fontFamily: 'monospace',
    color: 'var(--text, #334155)',
  },

  /* Tags */
  tag: (color) => {
    const map = {
      blue: { bg: '#dbeafe', color: '#1d4ed8' },
      green: { bg: '#dcfce7', color: '#15803d' },
      purple: { bg: '#ede9fe', color: '#7c3aed' },
      amber: { bg: '#fef3c7', color: '#b45309' },
      coral: { bg: '#fee2e2', color: '#b91c1c' },
      teal: { bg: '#ccfbf1', color: '#0f766e' },
      gray: { bg: '#f1f5f9', color: '#475569' },
    };
    const c = map[color] || map.blue;
    return {
      display: 'inline-block',
      background: c.bg,
      color: c.color,
      borderRadius: '6px',
      padding: '3px 10px',
      fontSize: '0.72rem',
      fontWeight: 700,
      marginBottom: '6px',
      marginTop: '1rem',
    };
  },

  /* Code block */
  codeBlock: {
    background: '#0f172a',
    borderRadius: '10px',
    overflowX: 'auto',
    marginBottom: '8px',
  },
  codeLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '7px 14px 0',
    fontSize: '0.7rem',
    color: '#94a3b8',
  },
  langBadge: {
    background: '#1e293b',
    borderRadius: '4px',
    padding: '1px 7px',
    fontFamily: 'monospace',
    fontSize: '0.68rem',
    color: '#7dd3fc',
  },
  pre: {
    margin: 0,
    padding: '10px 16px 14px',
    fontFamily: 'monospace',
    fontSize: '0.77rem',
    lineHeight: 1.65,
    color: '#e2e8f0',
    whiteSpace: 'pre',
    overflowX: 'auto',
  },

  /* Note box */
  note: {
    background: 'var(--surface-2, #f8fafc)',
    border: '1px solid var(--border, #e2e8f0)',
    borderLeft: '3px solid #6366f1',
    borderRadius: '0 8px 8px 0',
    padding: '10px 14px',
    fontSize: '0.8rem',
    color: 'var(--text, #334155)',
    marginTop: '8px',
    marginBottom: '8px',
  },

  /* Reference table */
  table: { width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem', marginBottom: '12px', marginTop: '8px' },
  th: { background: 'var(--surface-2, #f1f5f9)', padding: '8px 12px', textAlign: 'left', borderBottom: '2px solid var(--border, #e2e8f0)', fontWeight: 700, fontSize: '0.75rem' },
  td: { padding: '7px 12px', borderBottom: '1px solid var(--border, #e2e8f0)', verticalAlign: 'top' },

  sectionTitle: { fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#6366f1', margin: '1.5rem 0 0.5rem', borderBottom: '1px solid var(--border,#e2e8f0)', paddingBottom: '3px' },
  topicTitle: { fontSize: '1rem', fontWeight: 700, color: 'var(--text, #1e293b)', margin: '0 0 0.5rem' },
  p: { fontSize: '0.85rem', color: 'var(--text, #334155)', lineHeight: 1.7, margin: '0 0 0.7rem' },
  ul: { fontSize: '0.85rem', color: 'var(--text, #334155)', lineHeight: 1.7, paddingLeft: '1.3rem', margin: '0 0 0.7rem' },
  ol: { fontSize: '0.85rem', color: 'var(--text, #334155)', lineHeight: 1.7, paddingLeft: '1.3rem', margin: '0 0 0.7rem' },
};

/* ─── Micro components ─── */

function Tag({ color, children }) {
  return <div style={S.tag(color)}>{children}</div>;
}

function Note({ children }) {
  return <div style={S.note}>{children}</div>;
}

function ConceptCard({ title, pills }) {
  return (
    <div style={S.card}>
      <h4 style={S.cardH4}>{title}</h4>
      <div style={S.pillList}>
        {pills.map(p => <span key={p} style={S.inlinePill}>{p}</span>)}
      </div>
    </div>
  );
}

function RefTable({ headers, rows }) {
  return (
    <table style={S.table}>
      <thead>
        <tr>{headers.map(h => <th key={h} style={S.th}>{h}</th>)}</tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={i}>
            {row.map((cell, j) => (
              <td key={j} style={S.td} dangerouslySetInnerHTML={{ __html: cell }} />
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/* ─── Syntax-highlighted code block ─── */
function Code({ lang = 'sql', label, children }) {
  const escaped = children
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  let html = escaped;

  if (lang === 'sql') {
    html = html
      // single-line comments
      .replace(/(--[^\n]*)/g, '<span style="color:#6b7280;font-style:italic">$1</span>')
      // strings
      .replace(/('(?:[^'\\]|\\.)*')/g, '<span style="color:#86efac">$1</span>')
      // keywords
      .replace(/\b(SELECT|INSERT|UPDATE|DELETE|FROM|WHERE|JOIN|INNER|LEFT|RIGHT|ON|AS|INTO|VALUES|SET|CREATE|DROP|ALTER|TABLE|DATABASE|INDEX|VIEW|PROCEDURE|FUNCTION|TRIGGER|EVENT|CURSOR|DECLARE|BEGIN|END|IF|THEN|ELSE|ELSEIF|END IF|CASE|WHEN|END CASE|LOOP|WHILE|DO|REPEAT|UNTIL|LEAVE|ITERATE|OPEN|FETCH|CLOSE|CALL|RETURN|RETURNS|START|TRANSACTION|COMMIT|ROLLBACK|GRANT|REVOKE|LOCK|UNLOCK|TABLES|SHOW|DESCRIBE|USE|DELIMITER|SIGNAL|RESIGNAL|PREPARE|EXECUTE|DEALLOCATE|IN|OUT|INOUT|FOR|EACH|ROW|BEFORE|AFTER|NOT|NULL|DEFAULT|AUTO_INCREMENT|PRIMARY|KEY|FOREIGN|REFERENCES|UNIQUE|ENGINE|LIKE|AND|OR|GROUP BY|ORDER BY|HAVING|LIMIT|DISTINCT|UNION|ADD|MODIFY|CHANGE|COLUMN|RENAME|TO|BY|IDENTIFIED|ROLE|USER|HANDLER|CONTINUE|EXIT|FOUND|CONSTRAINT|CASCADE|RESTRICT|NO|ACTION|TEMPORARY|SCHEMA|ROUTINE|TYPE|BTREE|HASH|FULLTEXT|SPATIAL|ASC|DESC|ALL|SOME|EXISTS)\b/g,
        '<span style="color:#93c5fd">$1</span>')
      // functions
      .replace(/\b([A-Z_][A-Z0-9_]*)\s*(?=\()/g, '<span style="color:#fde68a">$1</span>')
      // @variables
      .replace(/(@\w+)/g, '<span style="color:#f9a8d4">$1</span>');
  }

  if (lang === 'javascript' || lang === 'json') {
    html = html
      .replace(/(\/\/[^\n]*)/g, '<span style="color:#6b7280;font-style:italic">$1</span>')
      .replace(/("(?:[^"\\]|\\.)*")/g, '<span style="color:#86efac">$1</span>')
      .replace(/\b(use|show|db|true|false|null|const|let|var|function|return|new)\b/g,
        '<span style="color:#93c5fd">$1</span>')
      .replace(/\b([a-zA-Z_][a-zA-Z0-9_]*)\s*(?=\()/g, '<span style="color:#fde68a">$1</span>');
  }

  if (lang === 'bash') {
    html = html
      .replace(/(#[^\n]*)/g, '<span style="color:#6b7280;font-style:italic">$1</span>')
      .replace(/\b(mysqldump|mysql|mongod|mongosh)\b/g, '<span style="color:#fde68a">$1</span>');
  }

  return (
    <div style={S.codeBlock}>
      {label && (
        <div style={S.codeLabel}>
          <span style={S.langBadge}>{lang}</span>
          <span>{label}</span>
        </div>
      )}
      <pre style={S.pre} dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  );
}

/* ══════════════════════════════════════════════
   PART 1 — MySQL
══════════════════════════════════════════════ */

function DDLPanel() {
  return (
    <>
      <p style={S.p}>Le LDD permet de créer, modifier et supprimer les structures de la base. <code>CREATE TABLE ... LIKE</code> copie la structure sans les données.</p>
      <Tag color="blue">Créer / supprimer une base et une table</Tag>
      <Code lang="sql" label="DDL — CREATE / DROP">{`-- Création et suppression d'une base de données
CREATE DATABASE eshop_app_db;
DROP DATABASE \`eshop_app_db\`;

-- Création d'une table
CREATE TABLE clients (
  id INT NOT NULL AUTO_INCREMENT,
  nom CHAR(50) NOT NULL,
  prenom CHAR(40),
  date_naissance DATE,
  adresse VARCHAR(50) DEFAULT 'Agadir',
  PRIMARY KEY (id)
) ENGINE = InnoDB;

-- Copier la structure (sans données)
CREATE TABLE nouvelle_table LIKE ancienne_table;

DROP TABLE \`clients\`;`}</Code>

      <Tag color="amber">ALTER TABLE</Tag>
      <Code lang="sql" label="Modifier une table">{`ALTER TABLE clients ADD Email VARCHAR(255);
ALTER TABLE clients DROP COLUMN Email;
ALTER TABLE clients MODIFY COLUMN date_naissance INT;

ALTER TABLE clients
  ADD pays VARCHAR(50),
  ADD sexe VARCHAR(20) AFTER prenom;

ALTER TABLE clients
  CHANGE COLUMN adresse ville VARCHAR(100) NOT NULL;

ALTER TABLE commandes RENAME TO achats;

-- Afficher la structure
DESCRIBE clients;`}</Code>
    </>
  );
}

function DMLDQLPanel() {
  return (
    <>
      <p style={S.p}><code>INSERT</code>, <code>UPDATE</code>, <code>DELETE</code> manipulent les données. <code>SELECT</code> interroge une ou plusieurs tables avec filtres, regroupements et tris.</p>
      <div style={S.codeGrid}>
        <div>
          <Tag color="blue">INSERT / UPDATE / DELETE</Tag>
          <Code lang="sql">{`INSERT INTO clients (nom, prenom, date_naissance, adresse)
VALUES ('Alami','Said','1980-05-22','casa');

UPDATE clients
SET nom = 'Fadani', adresse = 'Rabat'
WHERE id = 2;

DELETE FROM clients WHERE id = 3;`}</Code>
        </div>
        <div>
          <Tag color="green">SELECT avancé</Tag>
          <Code lang="sql">{`SELECT nom,
  ROUND(YEAR(CURDATE()) - date_naissance) AS age
FROM clients
WHERE adresse = 'Agadir'
ORDER BY age DESC;

-- Jointure interne
SELECT produit.id, produit.designation,
       categorie.nom_cat
FROM produit
INNER JOIN categorie
  ON produit.id_cat = categorie.id;`}</Code>
        </div>
      </div>
      <Note><strong>Syntaxe SELECT :</strong> <code>SELECT [DISTINCT|ALL] colonnes FROM table [WHERE] [GROUP BY] [HAVING] [ORDER BY] [LIMIT]</code>. Les crochets indiquent une clause optionnelle.</Note>
    </>
  );
}

function ViewsTempPanel() {
  return (
    <>
      <p style={S.p}>Une <strong>vue</strong> enregistre un SELECT réutilisable comme une table. Une <strong>table temporaire</strong> stocke un résultat pour la durée d'une session et n'est visible que par le client qui l'a créée.</p>
      <div style={S.codeGrid}>
        <div>
          <Tag color="purple">Vue</Tag>
          <Code lang="sql">{`CREATE VIEW vw_clients_agadir AS
SELECT * FROM clients
WHERE UPPER(adresse) = UPPER('agadir');`}</Code>
        </div>
        <div>
          <Tag color="amber">Table temporaire</Tag>
          <Code lang="sql">{`CREATE TEMPORARY TABLE temp_resultats (
  id INT, total DECIMAL(10,2)
);

-- Structure seule à partir d'un SELECT
CREATE TEMPORARY TABLE temp_clients
  SELECT * FROM clients LIMIT 0;

DROP TEMPORARY TABLE temp_clients;`}</Code>
        </div>
      </div>
    </>
  );
}


import React from 'react';

function FunctionsPanel() {
  return (
    <>
      <p style={S.p}>
        Une fonction encapsule une logique réutilisable et renvoie toujours une valeur scalaire — jamais une table. Le <code>DELIMITER</code> permet d'écrire un bloc multi-lignes comme une seule unité.
      </p>

      <div style={S.conceptGrid}>
        <ConceptCard title="Déclarations informatives" pills={['DETERMINISTIC', 'READS SQL DATA', 'MODIFIES SQL DATA', 'CONTAINS SQL']} />
        <ConceptCard title="Structure" pills={['DELIMITER $$', 'CREATE FUNCTION', 'RETURNS type', 'BEGIN ... END $$', 'DELIMITER ;']} />
      </div>

      <hr style={{ margin: '24px 0', borderColor: '#eee' }} />

      {/* --- SECTION 1: DETERMINISTIC --- */}
      <div style={{ marginBottom: '32px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
          <Tag color="green">DETERMINISTIC</Tag>
          <h3 style={{ margin: 0 }}>Fonction Déterministe</h3>
        </div>
        <p style={S.p}>
          Une fonction déterministe retourne <strong>toujours le même résultat</strong> pour les mêmes paramètres d'entrée. Elle ne peut pas lire des tables de la base de données (qui pourraient changer) ni utiliser des fonctions non-déterministes comme <code>NOW()</code> ou <code>RAND()</code>.
        </p>
        <Code lang="sql">{`CREATE FUNCTION CalculateCircleArea(radius DECIMAL(10,2))
RETURNS DECIMAL(10,2)
DETERMINISTIC
BEGIN
    RETURN PI() * radius * radius;
END;

-- Appel
SELECT CalculateCircleArea(5.5);`}</Code>
      </div>

      {/* --- SECTION 2: READS SQL DATA --- */}
      <div style={{ marginBottom: '32px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
          <Tag color="blue">READS SQL DATA</Tag>
          <h3 style={{ margin: 0 }}>Lecture de données</h3>
        </div>
        <p style={S.p}>
          Indique au moteur de la base de données que le code <strong>lit des données</strong> à partir des tables (via un <code>SELECT</code>), mais qu'il ne modifiera jamais l'état ou le contenu de la base de données.
        </p>
        <Code lang="sql">{`CREATE FUNCTION GetTotalUserOrders(target_user_id INT)
RETURNS INT
READS SQL DATA
BEGIN
    DECLARE order_count INT;
    SELECT COUNT(*) INTO order_count 
    FROM orders 
    WHERE user_id = target_user_id;
    RETURN order_count;
END;

-- Appel
SELECT GetTotalUserOrders(42);`}</Code>
      </div>

      {/* --- SECTION 3: MODIFIES SQL DATA --- */}
      <div style={{ marginBottom: '32px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
          <Tag color="red">MODIFIES SQL DATA</Tag>
          <h3 style={{ margin: 0 }}>Modification de données</h3>
        </div>
        <p style={S.p}>
          Indique que la fonction exécute des instructions qui <strong>modifient les données</strong> de la base de données, telles que <code>INSERT</code>, <code>UPDATE</code>, <code>DELETE</code>, ou <code>ALTER</code>.
        </p>
        <Code lang="sql">{`CREATE FUNCTION InsertLogMessage(log_text VARCHAR(255))
RETURNS INT
MODIFIES SQL DATA
BEGIN
    INSERT INTO system_logs (message, created_at) 
    VALUES (log_text, NOW());
    RETURN LAST_INSERT_ID();
END;

-- Appel
SELECT InsertLogMessage('Connexion réussie de l\\'utilisateur');`}</Code>
      </div>

      {/* --- SECTION 4: CONTAINS SQL --- */}
      <div style={{ marginBottom: '32px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
          <Tag color="orange">CONTAINS SQL</Tag>
          <h3 style={{ margin: 0 }}>Contient du SQL</h3>
        </div>
        <p style={S.p}>
          La fonction contient des instructions SQL standards mais <strong>ne lit et n'écrit dans aucune table</strong>. Elle est généralement utilisée pour des opérations sur des variables, des fonctions système (comme des manipulations de dates) ou des calculs mathématiques via des mots-clés SQL.
        </p>
        <Code lang="sql">{`CREATE FUNCTION CalculerAge(annee_naissance INT)
RETURNS INT
CONTAINS SQL
BEGIN
    DECLARE annee_actuelle INT;
    DECLARE age INT;
    
    -- On récupère l'année en cours via le système (le calcul change chaque année)
    SET annee_actuelle = YEAR(NOW()); 
    SET age = annee_actuelle - annee_naissance;
    
    RETURN age;
END;

-- Appel
SELECT CalculerAge(2000);`}</Code>
      </div>
    </>
  );
}

function ProceduresPanel() {
  return (
    <>
      <p style={S.p}>Une procédure stockée regroupe des requêtes SQL exécutables via <code>CALL</code>. Elle réduit le trafic réseau, facilite la maintenance et renforce la sécurité.</p>
      <Tag color="purple">Syntaxe générale et exemple</Tag>
      <Code lang="sql">{`DELIMITER $$
CREATE PROCEDURE sp_client_par_ville(IN ville VARCHAR(50))
BEGIN
  SELECT * FROM clients
  WHERE UPPER(adresse) = UPPER(ville);
END $$
DELIMITER ;

CALL sp_client_par_ville('agadir');

SHOW PROCEDURE STATUS WHERE db = 'eshop_app_db';
SELECT routine_name FROM information_schema.routines
WHERE routine_type = 'PROCEDURE'
  AND routine_schema = 'eshop_app_db';

DROP PROCEDURE IF EXISTS sp_client_par_ville;`}</Code>

      <Tag color="amber">Modes de passage des paramètres</Tag>
      <RefTable
        headers={['Mode', 'Description']}
        rows={[
          ['<code>IN</code> (défaut)', 'Valeur transmise <em>vers</em> la procédure, par valeur.'],
          ['<code>OUT</code>', 'Valeur transmise <em>depuis</em> la procédure ; la variable externe reçoit la valeur modifiée.'],
          ['<code>INOUT</code>', 'Combine IN et OUT : la valeur entre, peut être modifiée, puis est renvoyée à l\'appelant.'],
        ]}
      />
      <div style={S.codeGrid}>
        <div>
          <Tag color="green">Paramètre OUT</Tag>
          <Code lang="sql">{`DELIMITER $$
CREATE PROCEDURE sp_client_par_ville(
  IN ville VARCHAR(50),
  OUT nombre_clients INT)
BEGIN
  SELECT COUNT(*) INTO nombre_clients
  FROM clients
  WHERE UPPER(adresse) = UPPER(ville);
END $$
DELIMITER ;

CALL sp_client_par_ville('agadir', @total);
SELECT @total;`}</Code>
        </div>
        <div>
          <Tag color="coral">Paramètre INOUT</Tag>
          <Code lang="sql">{`DELIMITER $$
CREATE PROCEDURE SetCounter(
  INOUT counter INT,
  IN inc INT)
BEGIN
  SET counter = counter + inc;
END $$
DELIMITER ;

SET @counter = 1;
CALL SetCounter(@counter, 1); -- 2
CALL SetCounter(@counter, 1); -- 3
CALL SetCounter(@counter, 5); -- 8
SELECT @counter; -- 8`}</Code>
        </div>
      </div>
    </>
  );
}

function ControlPanel() {
  return (
    <>
      <p style={S.p}><code>IF</code> et <code>CASE</code> permettent d'exécuter des instructions selon une condition. <code>CASE</code> existe en deux formes : avec sélecteur (compare une variable) et sans sélecteur (évalue une condition booléenne par branche).</p>
      <div style={S.codeGrid}>
        <div>
          <Tag color="blue">IF / ELSEIF / ELSE</Tag>
          <Code lang="sql">{`IF SUBSTR(v_telephone,1,2) = '06' THEN
  SELECT 'C''est un portable';
ELSE
  SELECT 'C''est un fixe';
END IF;

DELIMITER $$
CREATE FUNCTION IncomeLevel(monthly_value INT)
RETURNS VARCHAR(20)
BEGIN
  DECLARE income_level VARCHAR(20);
  IF monthly_value <= 4000 THEN
    SET income_level = 'Low Income';
  ELSEIF monthly_value <= 7000 THEN
    SET income_level = 'Avg Income';
  ELSE
    SET income_level = 'High Income';
  END IF;
  RETURN income_level;
END $$
DELIMITER ;`}</Code>
        </div>
        <div>
          <Tag color="purple">CASE avec / sans sélecteur</Tag>
          <Code lang="sql">{`-- CASE avec sélecteur
CASE customerCountry
  WHEN 'USA'    THEN SET pShipping = '2-day';
  WHEN 'Canada' THEN SET pShipping = '3-day';
  ELSE               SET pShipping = '5-day';
END CASE;

-- CASE sans sélecteur (dans SELECT)
SELECT OrderID,
  CASE
    WHEN Quantity > 30 THEN 'Dépasse 30'
    WHEN Quantity = 30 THEN 'Égal à 30'
    ELSE 'Inférieur à 30'
  END
FROM OrderDetails;

-- Mention selon note
CASE
  WHEN v_note >= 16 THEN SET v_mention := 'TB';
  WHEN v_note >= 14 THEN SET v_mention := 'B';
  WHEN v_note >= 12 THEN SET v_mention := 'AB';
  WHEN v_note >= 10 THEN SET v_mention := 'P';
  ELSE                    SET v_mention := 'R';
END CASE;`}</Code>
        </div>
      </div>
    </>
  );
}

function LoopsPanel() {
  return (
    <>
      <p style={S.p}><code>LOOP</code> répète jusqu'à un <code>LEAVE</code> ; <code>WHILE</code> teste avant chaque itération ; <code>REPEAT…UNTIL</code> teste après (s'exécute toujours au moins une fois). <code>ITERATE</code> ≈ <code>continue</code>.</p>
      <div style={S.codeGrid}>
        <div>
          <Tag color="blue">LOOP + LEAVE</Tag>
          <Code lang="sql">{`DELIMITER $$
CREATE PROCEDURE ps_nombres()
BEGIN
  DECLARE a INT DEFAULT 1;
  simple_loop: LOOP
    INSERT INTO test VALUES (a);
    SET a = a + 1;
    IF a = 11 THEN
      LEAVE simple_loop;
    END IF;
  END LOOP simple_loop;
END $$
DELIMITER ;`}</Code>
        </div>
        <div>
          <Tag color="amber">LOOP + ITERATE</Tag>
          <Code lang="sql">{`DELIMITER $$
CREATE PROCEDURE LoopDemo()
BEGIN
  DECLARE x INT DEFAULT 0;
  DECLARE str VARCHAR(255) DEFAULT '';
  loop_label: LOOP
    IF x > 10 THEN LEAVE loop_label; END IF;
    SET x = x + 1;
    IF (x MOD 2) THEN
      ITERATE loop_label; -- saute les impairs
    ELSE
      SET str = CONCAT(str, x, ',');
    END IF;
  END LOOP;
  SELECT str;
END $$
DELIMITER ;`}</Code>
        </div>
        <div>
          <Tag color="green">WHILE</Tag>
          <Code lang="sql">{`DELIMITER $$
CREATE PROCEDURE dowhile()
BEGIN
  DECLARE v1 INT DEFAULT 5;
  WHILE v1 > 0 DO
    -- traitement
    SET v1 = v1 - 1;
  END WHILE;
END $$
DELIMITER ;`}</Code>
        </div>
        <div>
          <Tag color="coral">REPEAT ... UNTIL</Tag>
          <Code lang="sql">{`DELIMITER $$
CREATE PROCEDURE dorepeat(p1 INT)
BEGIN
  SET @x = 0;
  REPEAT
    SET @x = @x + 1;
  UNTIL @x > p1 END REPEAT;
END $$
DELIMITER ;`}</Code>
        </div>
      </div>
    </>
  );
}

function TransactionsPanel() {
  return (
    <>
      <p style={S.p}>Par défaut, MySQL valide automatiquement chaque instruction (<em>autocommit</em>). <code>START TRANSACTION</code> regroupe plusieurs instructions pour les valider (<code>COMMIT</code>) ou les annuler (<code>ROLLBACK</code>) ensemble. S'applique uniquement aux DML.</p>
      <Tag color="blue">Virement bancaire — transaction complète</Tag>
      <Code lang="sql">{`SET autocommit = OFF;

START TRANSACTION;
  UPDATE compte SET solde = solde - 200 WHERE accountno = 'ACC1';
  UPDATE compte SET solde = solde + 200 WHERE accountno = 'ACC2';
COMMIT;  -- ou ROLLBACK; pour annuler les deux`}</Code>
      <Note><strong>Principe :</strong> si le crédit échoue après un débit réussi, la base resterait incohérente sans transaction. <code>ROLLBACK</code> garantit que <strong>tout ou rien</strong> n'est appliqué.</Note>
    </>
  );
}

function ExceptionsPanel() {
  return (
    <>
      <p style={S.p}>Une exception correspond à une condition d'erreur interceptée par un <code>HANDLER</code>. Type <code>CONTINUE</code> : poursuit l'exécution. Type <code>EXIT</code> : sort du bloc courant.</p>
      <RefTable
        headers={['Élément', 'Rôle']}
        rows={[
          ['<code>CONTINUE</code>', 'Poursuit l\'exécution après l\'action du handler.'],
          ['<code>EXIT</code>', 'Sort immédiatement du bloc <code>BEGIN…END</code> courant.'],
          ['<code>SQLWARNING</code>', 'Couvre tous les SQLSTATE commençant par <code>01</code>.'],
          ['<code>NOT FOUND</code>', 'Couvre les SQLSTATE commençant par <code>02</code> (fin de curseur).'],
          ['<code>SQLEXCEPTION</code>', 'Couvre toutes les erreurs non gérées par les deux précédents.'],
        ]}
      />
      <div style={S.codeGrid}>
        <div>
          <Tag color="coral">EXIT — champ NOT NULL</Tag>
          <Code lang="sql">{`DELIMITER $$
CREATE PROCEDURE ps_ajouter_client_Exception1(
  IN p_nom VARCHAR(200),
  IN p_prenom VARCHAR(200),
  IN p_adresse VARCHAR(200))
BEGIN
  DECLARE flagNOTNULL BOOLEAN DEFAULT 0;
  BEGIN
    DECLARE EXIT HANDLER FOR 1048
      SET flagNOTNULL := -1;
    INSERT INTO clients (nom, prenom, adresse)
    VALUES (p_nom, p_prenom, p_adresse);
    SELECT 'Le client est ajouté avec succès';
  END;
  IF flagNOTNULL THEN
    SELECT 'Le champ nom doit être non null';
  END IF;
END $$
DELIMITER ;`}</Code>
        </div>
        <div>
          <Tag color="amber">CONTINUE — clé dupliquée</Tag>
          <Code lang="sql">{`DELIMITER $$
CREATE PROCEDURE handlerdemo()
BEGIN
  DECLARE CONTINUE HANDLER FOR SQLSTATE '23000'
    SET @x2 = 1;

  SET @x = 1;
  INSERT INTO test VALUES (1);
  SET @x = 2;
  INSERT INTO test VALUES (1); -- doublon intercepté
  SET @x = 3;                  -- exécuté grâce à CONTINUE
END $$
DELIMITER ;

CALL handlerdemo();
SELECT @x; -- 3`}</Code>
        </div>
        <div>
          <Tag color="blue">SIGNAL — erreur personnalisée</Tag>
          <Code lang="sql">{`DELIMITER $$
CREATE PROCEDURE ajouter_commande(IN commandeNo INT)
BEGIN
  DECLARE C INT;
  SELECT COUNT(commandeNumber) INTO C
  FROM commandes
  WHERE commandeNumber = commandeNo;

  IF (C != 1) THEN
    SIGNAL SQLSTATE '45000'
      SET MESSAGE_TEXT = 'Commande introuvable';
  END IF;
END $$
DELIMITER ;`}</Code>
        </div>
        <div>
          <Tag color="purple">RESIGNAL dans un handler</Tag>
          <Code lang="sql">{`DELIMITER $$
CREATE PROCEDURE Divide(
  IN numerator INT,
  IN denominator INT,
  OUT result DOUBLE)
BEGIN
  DECLARE division_by_zero
    CONDITION FOR SQLSTATE '22012';
  DECLARE CONTINUE HANDLER FOR division_by_zero
    RESIGNAL SET MESSAGE_TEXT =
      'Division par zéro interdite';

  IF denominator = 0 THEN
    SIGNAL division_by_zero;
  ELSE
    SET result := numerator / denominator;
  END IF;
END $$
DELIMITER ;`}</Code>
        </div>
      </div>
      <Note><strong>Exception nommée :</strong> <code>DECLARE nomException CONDITION FOR &#123;SQLSTATE 'valeur' | code_mysql&#125;;</code></Note>
    </>
  );
}

function CursorsPanel() {
  return (
    <>
      <p style={S.p}>Un curseur traite ligne par ligne le résultat d'un SELECT. Il est <strong>read-only</strong>, <strong>non-scrollable</strong> et <strong>asensitive</strong>. Cycle : déclaration → <code>OPEN</code> → <code>FETCH</code> → <code>CLOSE</code>. Un handler <code>NOT FOUND</code> est obligatoire.</p>
      <Tag color="blue">Parcours d'un curseur</Tag>
      <Code lang="sql">{`DELIMITER $$
CREATE PROCEDURE lister_clients(INOUT resultat_txt VARCHAR(4000))
BEGIN
  DECLARE finished INT DEFAULT 0;
  DECLARE v_id INT;
  DECLARE v_nom VARCHAR(100);
  DECLARE v_prenom VARCHAR(100);

  DECLARE cur_info_client CURSOR FOR
    SELECT id, nom, prenom FROM clients;
  DECLARE CONTINUE HANDLER FOR NOT FOUND SET finished = 1;

  OPEN cur_info_client;
  boucle: LOOP
    FETCH cur_info_client INTO v_id, v_nom, v_prenom;
    IF finished = 1 THEN LEAVE boucle; END IF;
    SET resultat_txt = CONCAT(v_id,'-',v_nom,'-',v_prenom,';',resultat_txt);
  END LOOP boucle;
  CLOSE cur_info_client;
END $$
DELIMITER ;

SET @resultat_txt = '';
CALL lister_clients(@resultat_txt);
SELECT @resultat_txt;`}</Code>

      <Tag color="amber">Curseur FOR UPDATE (verrouillage des lignes)</Tag>
      <Code lang="sql">{`DECLARE cur_info_client CURSOR FOR
  SELECT id, nom, prenom, adresse FROM clients FOR UPDATE;
-- FOR UPDATE verrouille les lignes à l'ouverture

-- Dans la boucle :
IF UPPER(v_adresse) = 'AGADIR' THEN
  UPDATE clients SET adresse = 'GRANDE AGADIR' WHERE id = v_id;
END IF;`}</Code>
      <Note><strong>Restriction :</strong> un curseur FOR UPDATE ne peut pas porter sur une requête avec <code>DISTINCT</code>, <code>GROUP BY</code>, opérateur ensembliste ou fonction d'agrégat.</Note>
    </>
  );
}

function TriggersPanel() {
  return (
    <>
      <p style={S.p}>Un déclencheur est attaché à une table et s'exécute automatiquement lors d'un <code>INSERT</code>, <code>UPDATE</code> ou <code>DELETE</code>. <code>OLD</code> = anciennes valeurs, <code>NEW</code> = nouvelles valeurs.</p>
      <RefTable
        headers={['Type', 'OLD disponible ?', 'NEW disponible ?']}
        rows={[
          ['<code>INSERT</code>', 'Non', 'Oui'],
          ['<code>UPDATE</code>', 'Oui', 'Oui'],
          ['<code>DELETE</code>', 'Oui', 'Non'],
        ]}
      />
      <Tag color="gray">Syntaxe générale</Tag>
      <Code lang="sql">{`CREATE TRIGGER nom_declencheur
{BEFORE | AFTER} {INSERT | UPDATE | DELETE}
ON nom_table [FOR EACH ROW]
corps_declencheur;`}</Code>
      <div style={S.codeGrid}>
        <div>
          <Tag color="coral">BEFORE INSERT — contrôle d'âge</Tag>
          <Code lang="sql">{`DELIMITER //
CREATE TRIGGER tr_contrainte_age BEFORE INSERT
ON clients FOR EACH ROW
BEGIN
  DECLARE MinAge INT;
  SET MinAge := 18;
  IF NEW.date_naissance >
    DATE_SUB(CURDATE(), INTERVAL MinAge YEAR) THEN
    SIGNAL SQLSTATE '50001'
      SET MESSAGE_TEXT =
        'La personne doit avoir plus de 18 ans.';
  END IF;
END //
DELIMITER ;`}</Code>
        </div>
        <div>
          <Tag color="green">AFTER INSERT — table dérivée</Tag>
          <Code lang="sql">{`DELIMITER //
CREATE TRIGGER mise_ajour_moyenne_age AFTER INSERT
ON clients FOR EACH ROW
  UPDATE moyenne_age
  SET moyenne = (
    SELECT AVG(TIMESTAMPDIFF(YEAR, date_naissance, CURDATE()))
    FROM clients
  );
//
DELIMITER ;`}</Code>
        </div>
        <div>
          <Tag color="amber">AFTER UPDATE — journal</Tag>
          <Code lang="sql">{`DELIMITER //
CREATE TRIGGER after_sales_update AFTER UPDATE
ON sales FOR EACH ROW
BEGIN
  IF OLD.quantity <> NEW.quantity THEN
    INSERT INTO SalesChanges
      (salesId, beforeQuantity, afterQuantity)
    VALUES (OLD.id, OLD.quantity, NEW.quantity);
  END IF;
END //
DELIMITER ;`}</Code>
        </div>
        <div>
          <Tag color="blue">BEFORE DELETE — archivage</Tag>
          <Code lang="sql">{`DELIMITER //
CREATE TRIGGER before_salaries_delete BEFORE DELETE
ON salaries FOR EACH ROW
BEGIN
  INSERT INTO SalaryArchives
    (employeeNumber, validFrom, amount)
  VALUES (OLD.employeeNumber, OLD.validFrom, OLD.amount);
END //
DELIMITER ;`}</Code>
        </div>
      </div>
      <Tag color="gray">Gestion des déclencheurs</Tag>
      <Code lang="sql">{`SHOW TRIGGERS;
DROP TRIGGER IF EXISTS [nom_bd.]nom_declencheur;
-- Modifier : DROP puis CREATE (pas d'ALTER TRIGGER)`}</Code>
      <Note><strong>Restrictions :</strong> un seul déclencheur par événement et par table ; pas de <code>CALL</code>, pas de création de tables temporaires ; la suppression d'une table supprime ses déclencheurs.</Note>
    </>
  );
}

function OptimisationPanel() {
  return (
    <>
      <div style={S.sectionTitle}>2.1 Bonnes pratiques SQL</div>
      <ul style={S.ul}>
        <li>Éviter <code>SELECT *</code> : charger uniquement les colonnes nécessaires.</li>
        <li>Remplacer <code>WHERE … IN</code> par <code>WHERE EXISTS</code> quand possible.</li>
        <li>Éviter les fonctions dans les prédicats (<code>WHERE UPPER(COL1)='ABC'</code> bloque les index).</li>
        <li>Éviter <code>%</code> en début de motif <code>LIKE</code>.</li>
        <li>Préférer <code>INNER JOIN</code> à <code>OUTER JOIN</code>.</li>
        <li>N'utiliser <code>DISTINCT</code>, <code>UNION</code>, <code>ORDER BY</code> que si nécessaire.</li>
        <li>Surveiller le problème N+1 (SELECT dans une boucle).</li>
        <li>Utiliser <code>EXPLAIN</code> pour analyser le plan d'exécution.</li>
      </ul>

      <div style={S.sectionTitle}>2.2 Instructions préparées</div>
      <Code lang="sql">{`PREPARE stmt1 FROM
  'SELECT id, designation FROM produit WHERE id = ?';

SET @id = 999;
EXECUTE stmt1 USING @id;

DEALLOCATE PREPARE stmt1;`}</Code>

      <div style={S.sectionTitle}>2.3 Index</div>
      <p style={S.p}>Un index accélère l'accès aux données. La plupart des index MySQL sont des B-trees. L'index <code>PRIMARY</code> (clusterisé) est stocké avec les données ; les autres sont des index secondaires.</p>
      <Code lang="sql">{`-- Créer un index
ALTER TABLE nom_table ADD INDEX nom_index (liste_colonnes);

CREATE UNIQUE INDEX idx_clients_adresse USING BTREE
  ON clients (adresse DESC);

DROP INDEX idx_clients_adresse ON clients;`}</Code>
      <RefTable
        headers={['Option', 'Effet']}
        rows={[
          ['<code>UNIQUE</code>', 'N\'accepte pas les doublons.'],
          ['<code>FULLTEXT</code>', 'Recherche dans des flux de texte.'],
          ['<code>SPATIAL</code>', 'Optimisé pour données géographiques.'],
          ['<code>ASC / DESC</code>', 'Précise l\'ordre de tri de l\'index.'],
        ]}
      />
      <Note><strong>Stratégie :</strong> indexer les colonnes fréquentes dans <code>WHERE</code>, <code>GROUP BY</code>, <code>ORDER BY</code>, et les colonnes utilisées avec les fonctions d'agrégat. Ne pas surcharger (impact sur les écritures).</Note>

      <div style={S.sectionTitle}>2.4 Configuration du serveur</div>
      <ul style={S.ul}>
        <li>Migrer des HDD vers des SSD.</li>
        <li>Ajuster le cache mémoire.</li>
        <li>Privilégier <strong>InnoDB</strong> plutôt que MyISAM.</li>
        <li>Utiliser la dernière version stable de MySQL.</li>
        <li>Outils d'analyse : MySQLTuner, tuning-primer.</li>
      </ul>
    </>
  );
}

function SecurityPanel() {
  return (
    <>
      <div style={S.sectionTitle}>3.1 Sécurité générale</div>
      <p style={S.p}>La sécurité d'une base couvre : <strong>confidentialité</strong>, <strong>intégrité</strong> et <strong>disponibilité</strong> — à tous les niveaux (données, SGBD, applications, serveur, réseau).</p>
      <div style={S.conceptGrid}>
        <ConceptCard title="Bonnes pratiques" pills={['Serveurs physiques sécurisés', 'Serveur DB dédié', 'Proxy HTTPS', 'Chiffrement', 'Sauvegardes régulières', 'MAJ applications', 'Authentification forte', 'Rôles utilisateurs', 'Ports non-standard']} />
      </div>

      <div style={S.sectionTitle}>3.2 Sauvegarde et restauration</div>
      <Code lang="bash">{`# Sauvegarde
mysqldump -u utilisateur -p nom_bd > nom_fichier.sql

# Restauration
mysql -u utilisateur -p -e "CREATE DATABASE nom_bd;"
mysql -u utilisateur -p nom_bd < nom_fichier.sql`}</Code>

      <div style={S.sectionTitle}>3.3 Comptes utilisateurs et privilèges</div>
      <p style={S.p}>Un utilisateur MySQL est identifié par son login et son hôte. Le joker <code>%</code> autorise la connexion depuis n'importe quel hôte.</p>
      <div style={S.codeGrid}>
        <div>
          <Tag color="blue">Création d'utilisateurs</Tag>
          <Code lang="sql">{`CREATE USER 'saadi'@'localhost'
  IDENTIFIED BY 'saadi_anass';

-- Plage d'IP
CREATE USER 'Said'@'194.28.12.%'
  IDENTIFIED BY 'basketball18';

-- N'importe quel hôte
CREATE USER 'Hanane'@'%'
  IDENTIFIED BY 'looking4sun';

RENAME USER 'ancien'@'hote' TO 'nouveau'@'hote';
SET PASSWORD FOR 'user'@'hote' = PASSWORD('pw');
DROP USER 'login'@'hote';`}</Code>
        </div>
        <div>
          <Tag color="green">GRANT / REVOKE</Tag>
          <Code lang="sql">{`GRANT SELECT,
      UPDATE (nom, prenom, adresse),
      DELETE, INSERT
  ON eshop_app_db.clients
  TO saadi@localhost;

GRANT SELECT ON *.* TO saadi@localhost;

REVOKE INSERT ON eshop_app_db.clients
  FROM saadi@localhost;`}</Code>
        </div>
        <div>
          <Tag color="purple">Rôles</Tag>
          <Code lang="sql">{`CREATE ROLE 'webdeveloper';
GRANT SELECT ON mysql.user TO 'webdeveloper';

GRANT 'webdeveloper' TO 'rh_salmi'@'entrbc.com.net';
SET ROLE 'webdeveloper';

CREATE USER 'u2'@'%'
  IDENTIFIED BY 'foobar'
  DEFAULT ROLE 'webdeveloper';

SELECT CURRENT_ROLE(), CURRENT_USER();
REVOKE 'webdeveloper' FROM 'med34'@'localhost';`}</Code>
        </div>
      </div>
      <Note>Un utilisateur créé avec <code>CREATE USER</code> n'a aucun privilège par défaut. Seul un compte avec <code>GRANT OPTION</code> (initialement <code>root</code>) peut accorder des privilèges.</Note>
    </>
  );
}

/* ══════════════════════════════════════════════
   PART 2 — NoSQL / MongoDB
══════════════════════════════════════════════ */

function SqlVsNoSQLPanel() {
  return (
    <>
      <p style={S.p}>Les SGBDR montrent leurs limites face aux <strong>3V du Big Data</strong> (Volume, Vélocité, Variété). Le <strong>NoSQL</strong> (« Not Only SQL ») propose une alternative distribuée sans schéma fixe, né au milieu des années 2000 chez les géants du web.</p>
      <RefTable
        headers={['Base de données SQL', 'Base de données NoSQL']}
        rows={[
          ['Tables rigides, schéma strict et standard.', 'Collections de documents, clé-valeur, graphes... sans schéma standard.'],
          ['Scalabilité <strong>verticale</strong> : plus de CPU/RAM sur un serveur.', 'Scalabilité <strong>horizontale</strong> : ajout de serveurs.'],
          ['Conforme <strong>ACID</strong> (Atomicité, Cohérence, Isolation, Durabilité).', 'Repose sur <strong>BASE</strong> (Basically Available, Soft state, Eventually consistent).'],
          ['Recommandé pour applications transactionnelles intensives.', 'Recommandé pour données semi/non structurées et gros volumes.'],
        ]}
      />
      <Note><strong>À retenir :</strong> SQL et NoSQL ne servent pas les mêmes objectifs. SQL privilégie la fiabilité et la cohérence ; NoSQL privilégie la performance sur d'énormes volumes.</Note>
    </>
  );
}

function CAPPanel() {
  return (
    <>
      <p style={S.p}>Les bases NoSQL partagent : modèle <strong>sans schéma</strong>, architecture <strong>distribuée</strong>, propriétés <strong>BASE</strong> et langages variés.</p>
      <div style={S.codeGrid}>
        <div>
          <Tag color="teal">Relationnel (normalisé)</Tag>
          <Code lang="sql">{`Posts(id, titre)
Commentaires(id, idPosts FK, texte)`}</Code>
        </div>
        <div>
          <Tag color="green">NoSQL (dénormalisé)</Tag>
          <Code lang="json">{`{
  "id": "P1",
  "titre": "Titre1",
  "commentaires": [
    { "texte": "Comment1" },
    { "texte": "Comment3" }
  ]
}`}</Code>
        </div>
      </div>

      <p style={S.p}><strong>Théorème CAP :</strong> une base distribuée ne peut garantir que <strong>2 des 3 propriétés</strong> simultanément.</p>
      <RefTable
        headers={['Propriété', 'Définition']}
        rows={[
          ['<strong>Consistency</strong> (cohérence)', 'Tous les nœuds voient les mêmes données au même moment.'],
          ['<strong>Availability</strong> (disponibilité)', 'La perte d\'un nœud n\'empêche pas le service de fonctionner.'],
          ['<strong>Partition tolerance</strong>', 'Chaque nœud fonctionne de manière autonome.'],
        ]}
      />

      <p style={S.p}><strong>Propriétés BASE :</strong></p>
      <RefTable
        headers={['Propriété BASE', 'Signification']}
        rows={[
          ['<strong>Basically Available</strong>', 'Disponibilité garantie quelle que soit la charge.'],
          ['<strong>Soft state</strong>', 'L\'état peut changer dans le temps sans nuire à la performance.'],
          ['<strong>Eventually consistent</strong>', 'Les données se synchronisent éventuellement entre les nœuds.'],
        ]}
      />
    </>
  );
}

function NoSQLTypesPanel() {
  return (
    <>
      <RefTable
        headers={['Type', 'Principe', 'Exemples']}
        rows={[
          ['<strong>Clé-Valeur</strong>', 'Le plus simple : chaque enregistrement est un couple (clé, valeur). Très efficace pour des requêtes simples ; idéal pour les profils utilisateurs.', 'Redis, DynamoDB, Riak'],
          ['<strong>Orienté Document</strong>', 'Évolution du clé-valeur : la valeur est un document JSON ou XML à structure libre. Évite les jointures car l\'information est rassemblée dans le document.', 'MongoDB, CouchDB'],
          ['<strong>Orienté Colonne</strong>', 'Données organisées par colonnes plutôt que par lignes, permettant de cibler uniquement les colonnes utiles. Adapté aux calculs analytiques.', 'HBase, Cassandra'],
          ['<strong>Orienté Graphe</strong>', 'Basé sur la théorie des graphes : conçu pour des données fortement interconnectées (ex. réseaux sociaux). Le plus proche du monde réel.', 'Neo4j'],
        ]}
      />
      <div style={S.codeGrid}>
        <div>
          <Tag color="teal">Clé-Valeur</Tag>
          <Code lang="json">{`// Clé: "Sanaa"
{
  "type": "Stagiaire",
  "filiere": "Dev digital",
  "groupe": "DD203",
  "niveau": "2A"
}`}</Code>
        </div>
        <div>
          <Tag color="green">Orienté Document</Tag>
          <Code lang="json">{`{
  "type": "Formateur",
  "spec": "Dev digital",
  "modules": ["M102","M104","M106","M203"]
}`}</Code>
        </div>
      </div>
    </>
  );
}

function MongoBasicsPanel() {
  return (
    <>
      <p style={S.p}><strong>MongoDB</strong> (« Humongous DB ») est la base NoSQL la plus populaire. Open-source, orientée document, haute performance, scalabilité automatique. Repose sur <strong>CP</strong> dans le théorème CAP.</p>
      <div style={S.conceptGrid}>
        <ConceptCard title="Points forts" pills={['Open-source', 'Haute performance', 'Scalabilité auto', 'CP (CAP)', 'Multi-langages', 'Multi-plateformes']} />
        <ConceptCard title="Analogies SQL ↔ MongoDB" pills={['Table → Collection', 'Ligne → Document', 'Colonne → Champ', 'Clé primaire → _id']} />
      </div>

      <Tag color="teal">Commandes de base</Tag>
      <Code lang="javascript">{`// Aide
db.help()

// Lister les bases
show dbs

// Sélectionner / créer une base
use myDB
// (visible dans show dbs dès qu'elle contient un document)

// Lister les collections
show collections

// Supprimer une collection
db.nomcollection.drop()

// Supprimer la base courante
db.dropDatabase()`}</Code>

      <Tag color="green">Créer un document (et la collection implicitement)</Tag>
      <Code lang="javascript">{`use myDB
db.myCollection.insert({
  "id": "Sanaa",
  "filiere": "Dev Digital",
  "niveau": "2A",
  "option": "Mobile"
})

show dbs  // myDB apparaît maintenant`}</Code>

      <Note><strong>À retenir :</strong> dans MongoDB, il n'existe pas de commande <code>CREATE COLLECTION</code> explicite — la collection est créée dès l'insertion du premier document. Seul le champ <code>_id</code> est obligatoire et commun à tous les documents d'une collection.</Note>
    </>
  );
}

function MongoCRUDPanel() {
  return (
    <>
      <p style={S.p}>
        Les opérations CRUD dans MongoDB : Create, Read, Update et Delete.
      </p>

      <Tag color="green">MongoDB CRUD Complet</Tag>

      <Code lang="javascript">{`db.createCollection("etudiants")

/* INSERT */

db.etudiants.insertOne({ nom: "Hajar" })

db.etudiants.insertOne({
  nom: "Hajar",
  age: 18,
  ville: "Casablanca"
})

db.etudiants.insertMany([
  { nom: "Sara", age: 20, ville: "Rabat" },
  { nom: "Oussama", age: 22, ville: "Casa" }
])

/* FIND */

db.etudiants.find()

db.etudiants.find({ ville: "Casa" })

db.etudiants.find({ age: { $gt: 18 } })
db.etudiants.find({ age: { $lt: 20 } })
db.etudiants.find({ age: { $gte: 20 } })
db.etudiants.find({ age: { $lte: 20 } })
db.etudiants.find({ age: { $ne: 20 } })

db.etudiants.find({
  ville: { $in: ["Casa","Rabat"] }
})

db.etudiants.find({
  ville: { $nin: ["Casa","Rabat"] }
})

db.etudiants.find({
  $or: [
    { ville: "Casa" },
    { ville: "Rabat" }
  ]
})

db.etudiants.find({
  $and: [
    { age: { $gt: 18 } },
    { ville: "Casa" }
  ]
})

db.etudiants.find({
  age: { $not: { $gt: 20 } }
})

db.etudiants.find({
  $nor: [
    { ville: "Casa" },
    { age: { $lt: 20 } }
  ]
})

db.etudiants.find({}, { nom: 1, age: 1 })

db.etudiants.find().sort({ age: 1 })
db.etudiants.find().sort({ age: -1 })

db.etudiants.find().count()

db.etudiants.find().limit(2)

db.etudiants.find().skip(1).limit(2)

/* DELETE */

db.etudiants.deleteOne({ nom: "Oussama" })

db.etudiants.deleteMany({ ville: "Rabat" })

/* UPDATE */

db.etudiants.updateMany(
  { ville: "Casa" },
  { $set: { ville: "Casablanca" } }
)

db.etudiants.updateOne(
  { nom: "Hajar" },
  { $set: { ville: "Marrakech" } }
)

db.etudiants.updateOne(
  { nom: "Hajar" },
  { $unset: { ville: "" } }
)

db.etudiants.updateOne(
  { nom: "Sara" },
  { $inc: { age: 1 } }
)`}</Code>
    </>
  );
}
/* ══════════════════════════════════════════════
   TAB CONFIGURATION
══════════════════════════════════════════════ */
const SQL_TABS = [
  { id: 'ddl', label: '1.1 DDL', Panel: DDLPanel },
  { id: 'dml', label: '1.2 DML / DQL', Panel: DMLDQLPanel },
  { id: 'views', label: '1.3 Vues & Temp', Panel: ViewsTempPanel },
  { id: 'functions', label: '1.5 Fonctions', Panel: FunctionsPanel },
  { id: 'procedures', label: '1.6 Procédures', Panel: ProceduresPanel },
  { id: 'control', label: '1.9 IF / CASE', Panel: ControlPanel },
  { id: 'loops', label: '1.10 Boucles', Panel: LoopsPanel },
  { id: 'transactions', label: '1.11 Transactions', Panel: TransactionsPanel },
  { id: 'exceptions', label: '1.13 Exceptions', Panel: ExceptionsPanel },
  { id: 'cursors', label: '1.14 Curseurs', Panel: CursorsPanel },
  { id: 'triggers', label: '1.15 Triggers', Panel: TriggersPanel },
  { id: 'optimisation', label: 'Ch2 Optimisation', Panel: OptimisationPanel },
  { id: 'security', label: 'Ch3 Sécurité', Panel: SecurityPanel },
];

const NOSQL_TABS = [
  { id: 'sqlvsnosql', label: 'SQL vs NoSQL', Panel: SqlVsNoSQLPanel },
  { id: 'cap', label: 'CAP / BASE', Panel: CAPPanel },
  { id: 'nosqltypes', label: '4 Types NoSQL', Panel: NoSQLTypesPanel },
  { id: 'mongobasics', label: 'MongoDB Bases', Panel: MongoBasicsPanel },
  { id: 'mongocrud', label: 'MongoDB CRUD', Panel: MongoCRUDPanel },
];

/* ══════════════════════════════════════════════
   MAIN COMPONENT
══════════════════════════════════════════════ */
const GestionBD = ({ currentChapter, currentMode }) => {
  const [activePart, setActivePart] = useState('sql');
  const [sqlTab, setSqlTab] = useState('ddl');
  const [nosqlTab, setNosqlTab] = useState('sqlvsnosql');

  const SqlPanel = SQL_TABS.find(t => t.id === sqlTab)?.Panel ?? DDLPanel;
  const NoSQLPanel = NOSQL_TABS.find(t => t.id === nosqlTab)?.Panel ?? SqlVsNoSQLPanel;

  return (
    <div style={S.root}>
      {/* Header */}
      <header style={S.header}>
        <h1 className="module-title-main">Gérer les données — MySQL &amp; NoSQL</h1>
        <p style={S.subtitle}>
          Résumé M111 · Programmation procédurale MySQL (procédures, fonctions, curseurs, triggers,
          transactions), optimisation, sécurité, puis NoSQL et MongoDB (CRUD, agrégation, sécurité).
        </p>
        <div style={S.pillRow}>
          <button
            onClick={() => setActivePart('sql')}
            style={{
              ...S.pill('sql'),
              cursor: 'pointer',
              opacity: activePart === 'sql' ? 1 : 0.6,
              fontWeight: 800
            }}
          >
            PARTIE 1 — SGBD Relationnel (MySQL)
          </button>

          <button
            onClick={() => setActivePart('nosql')}
            style={{
              ...S.pill('nosql'),
              cursor: 'pointer',
              opacity: activePart === 'nosql' ? 1 : 0.6,
              fontWeight: 800
            }}
          >
            PARTIE 2 — NoSQL (MongoDB)
          </button>
        </div>
      </header>

      {/* ── PART 1 : MySQL ── */}
      {activePart === 'sql' && (
        <>
          <div style={S.partDivider('sql')}>
            <div style={S.partNum('sql')}>PARTIE 1</div>
            <h2 style={S.partTitle}>
              Exploiter les fonctionnalités avancées d'un SGBD relationnel (MySQL)
            </h2>
          </div>

          <nav style={S.tabs} aria-label="MySQL sections">
            {SQL_TABS.map(({ id, label }) => (
              <button
                key={id}
                style={S.tab(sqlTab === id, 'sql')}
                onClick={() => setSqlTab(id)}
              >
                {label}
              </button>
            ))}
          </nav>

          <SqlPanel />
        </>
      )}

      {/* ── PART 2 : NoSQL ── */}
      {activePart === 'nosql' && (
        <>
          <div style={S.partDivider('nosql')}>
            <div style={S.partNum('nosql')}>PARTIE 2</div>
            <h2 style={S.partTitle}>
              Exploiter les fonctionnalités des bases de données NoSQL — MongoDB
            </h2>
          </div>

          <nav style={S.tabs} aria-label="NoSQL sections">
            {NOSQL_TABS.map(({ id, label }) => (
              <button
                key={id}
                style={S.tab(nosqlTab === id, 'nosql')}
                onClick={() => setNosqlTab(id)}
              >
                {label}
              </button>
            ))}
          </nav>

          <NoSQLPanel />
        </>
      )}
    </div>
  );
};

export default GestionBD;
