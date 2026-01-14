const NAME_REGEX = /^[a-z][a-z0-9_]{0,29}$/; // start letter, max 30
const RESERVED = new Set([
  'select','insert','update','delete','table','from','where','and','or',
  'join','order','group','limit','offset','create','drop','alter'
]);

const TYPE_MAP = {
  string: (c) => `VARCHAR(${c.length ?? 255})`,
  text: () => `TEXT`,
  integer: () => `INT`,
  decimal: (c) => `DECIMAL(${c.precision ?? 18}, ${c.scale ?? 4})`,
  boolean: () => `TINYINT(1)`,
  date: () => `DATE`,
  datetime: () => `DATETIME`
};

export function validateTableName(name) {
  if (!NAME_REGEX.test(name)) throw new Error('Invalid table_name: must match [a-z][a-z0-9_]{0,29}');
  if (RESERVED.has(name)) throw new Error('Invalid table_name: reserved keyword');
}

function validateColumnName(name) {
  if (!NAME_REGEX.test(name)) throw new Error(`Invalid column name '${name}'`);
  if (RESERVED.has(name)) throw new Error(`Column name '${name}' is reserved`);
}

export function validateSchema({ tableName, columns }) {
  validateTableName(tableName);
  if (!Array.isArray(columns) || columns.length === 0) throw new Error('At least one column is required');
  if (columns.length > 10) throw new Error('Max 10 columns');

  const seen = new Set();
  const normalized = columns.map((c) => {
    const name = String(c.name || '').trim();
    const type = String(c.type || '').trim();
    const nullable = Boolean(c.nullable);
    const def = c.default ?? null;

    validateColumnName(name);
    if (seen.has(name)) throw new Error(`Duplicate column name: ${name}`);
    seen.add(name);

    if (!TYPE_MAP[type]) throw new Error(`Unsupported type: ${type}`);

    return { name, type, nullable, default: def, length: c.length, precision: c.precision, scale: c.scale };
  });
  return normalized;
}

export function sqlTypeFor(c) {
  return TYPE_MAP[c.type](c);
}

export function coerceValue(c, v) {
  if (v === null || v === undefined) return null;
  switch (c.type) {
    case 'integer': return Number.isNaN(Number(v)) ? NaN : Number(v);
    case 'decimal': return Number.isNaN(Number(v)) ? NaN : String(v);
    case 'boolean': return v === true || v === 1 || v === '1' || v === 'true' ? 1 : 0;
    case 'date': return new Date(v).toISOString().slice(0,10);
    case 'datetime': return new Date(v).toISOString().slice(0,19).replace('T',' ');
    case 'string':
    case 'text':
    default: return String(v);
  }
}
