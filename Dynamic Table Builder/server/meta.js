import { query } from './db.js';
import { validateSchema, sqlTypeFor, validateTableName } from './validator.js';

export async function getRegistry() {
  return await query('SELECT id, table_name, schema_json, created_at FROM system_tables ORDER BY id DESC');
}


export async function getSchema(tableName) {
  validateTableName(tableName);
  const rows = await query(
    'SELECT schema_json FROM system_tables WHERE table_name = :t LIMIT 1',
    { t: tableName }
  );
  if (!rows.length) return null;

  const schema = rows[0].schema_json;

  // if it's a string, parse it; if already object, return as is
  return typeof schema === "string" ? JSON.parse(schema) : schema;
}


export async function createTable({ tableName, columns }) {
  const cols = validateSchema({ tableName, columns });
  const userCols = cols.map(c =>
    `\`${c.name}\` ${sqlTypeFor(c)} ${c.nullable ? 'NULL' : 'NOT NULL'}${
      c.default !== null && c.default !== undefined ? ` DEFAULT ${sqlDefault(c)}` : ''
    }`
  ).join(',\n  ');

  const ddl = `CREATE TABLE \`${tableName}\` (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  ${userCols ? userCols + ',\n  ' : ''}created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
)`;
  await query(ddl);

  await query('INSERT INTO system_tables (table_name, schema_json) VALUES (:t, :s)', {
    t: tableName,
    s: JSON.stringify({ tableName, columns: cols })
  });
  return { tableName, columns: cols };
}

function sqlDefault(c) {
  const d = c.default;
  switch (c.type) {
    case 'integer': return Number(d);
    case 'decimal': return Number(d);
    case 'boolean': return (d ? 1 : 0);
    case 'date':
    case 'datetime': return `'${String(d).replace(/'/g, "''")}'`;
    case 'string':
    case 'text': return `'${String(d).replace(/'/g, "''")}'`;
    default: return 'NULL';
  }
}
