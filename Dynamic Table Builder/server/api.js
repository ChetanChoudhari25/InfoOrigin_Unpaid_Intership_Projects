import express from 'express';
import { query } from './db.js';
import { getSchema } from './meta.js';
import { coerceValue } from './validator.js';

export const api = express.Router();

// optional API key
api.use((req, res, next) => {
    const required = process.env.API_KEY;
    if (!required) return next();
    if (req.headers['x-api-key'] === required) return next();
    return res.status(401).json({ error: 'unauthorized' });
});

// resolve table + schema
api.param('table', async (req, res, next, table) => {
    try {
        const schema = await getSchema(table);
        if (!schema) return res.status(404).json({ error: 'table_not_found' });
        req.table = schema.tableName;
        req.columns = schema.columns;
        next();
    } catch (e) { next(e); }
});

function pickUserColumns(columns, payload, forUpdate = false) {
    const errors = {};
    const result = {};

    for (const c of columns) {
        const has = Object.prototype.hasOwnProperty.call(payload, c.name);
        const v = has ? coerceValue(c, payload[c.name]) : undefined;

        if (!forUpdate) {
            if (!c.nullable && (v === undefined || v === null || (Number.isNaN(v) && (c.type === 'integer' || c.type === 'decimal')))) {
                errors[c.name] = 'required';
                continue;
            }
        }

        if (has) {
            if ((c.type === 'integer' || c.type === 'decimal') && Number.isNaN(v)) {
                errors[c.name] = 'invalid_number';
            } else {
                result[c.name] = v;
            }
        }
    }

    if (Object.keys(errors).length) return { errors };
    return { values: result };
}

// list
api.get('/:table', async (req, res, next) => {
    try {
        const table = req.table;
        const { page = 1, pageSize = 10, sort, order = 'asc', search } = req.query;
        const p = Math.max(1, Number(page));
        const ps = Math.min(100, Math.max(1, Number(pageSize)));
        const offset = (p - 1) * ps;

        let sortClause = 'id ASC';
        if (sort && req.columns.some(c => c.name === sort)) {
            sortClause = `\`${sort}\` ${String(order).toUpperCase() === 'DESC' ? 'DESC' : 'ASC'}`;
        }

        const stringCols = req.columns.filter(c => c.type === 'string' || c.type === 'text').map(c => `\`${c.name}\``);
        let where = '';
        const params = { limit: ps, offset };
        if (search && stringCols.length) {
            const like = `%${String(search).replace(/%/g, '\\%').replace(/_/g, '\\_')}%`;
            where = 'WHERE ' + stringCols.map((c, i) => `${c} LIKE :s${i}`).join(' OR ');
            stringCols.forEach((_, i) => (params[`s${i}`] = like));
        }

        const rows = await query(
            // `SELECT SQL_CALC_FOUND_ROWS id, * FROM \`${table}\` ${where} ORDER BY ${sortClause} LIMIT :limit OFFSET :offset`, params
            `SELECT SQL_CALC_FOUND_ROWS * FROM \`${table}\` ${where} ORDER BY ${sortClause} LIMIT :limit OFFSET :offset`, params
        );
        const total = (await query('SELECT FOUND_ROWS() AS t'))[0].t;

        res.json({ page: p, pageSize: ps, total, rows });
    } catch (e) { next(e); }
});

// read
api.get('/:table/:id', async (req, res, next) => {
    try {
        // const rows = await query(`SELECT id, * FROM \`${req.table}\` WHERE id = :id LIMIT 1`, { id: Number(req.params.id) });
        const rows = await query(`SELECT * FROM \`${req.table}\` WHERE id = :id LIMIT 1`, { id: Number(req.params.id) });
        if (!rows.length) return res.status(404).json({ error: 'not_found' });
        res.json(rows[0]);
    } catch (e) { next(e); }
});

// create
api.post('/:table', async (req, res, next) => {
    try {
        const { errors, values } = pickUserColumns(req.columns, req.body, false);
        if (errors) return res.status(400).json({ error: 'validation_error', fields: errors });

        const cols = Object.keys(values);
        if (!cols.length) return res.status(400).json({ error: 'validation_error', fields: { _: 'no_values' } });

        const params = Object.fromEntries(cols.map(k => [k, values[k]]));
        const placeholders = cols.map(k => `:${k}`).join(',');

        const sql = `INSERT INTO \`${req.table}\` (${cols.map(c => `\`${c}\``).join(',')}) VALUES (${placeholders})`;
        const result = await query(sql, params);
        // const row = (await query(`SELECT id, * FROM \`${req.table}\` WHERE id = :id`, { id: result.insertId }))[0];
        const row = (await query(`SELECT * FROM \`${req.table}\` WHERE id = :id`, { id: result.insertId }))[0];

        res.status(201).json(row);
    } catch (e) { next(e); }
});

// update (full)
api.put('/:table/:id', async (req, res, next) => {
    try {
        const { errors, values } = pickUserColumns(req.columns, req.body, true);
        if (errors) return res.status(400).json({ error: 'validation_error', fields: errors });
        if (!Object.keys(values).length) return res.status(400).json({ error: 'nothing_to_update' });

        const sets = Object.keys(values).map(k => `\`${k}\` = :${k}`).join(', ');
        const params = { ...values, id: Number(req.params.id) };

        const sql = `UPDATE \`${req.table}\` SET ${sets} WHERE id = :id`;
        const result = await query(sql, params);
        if (result.affectedRows === 0) return res.status(404).json({ error: 'not_found' });
        // const row = (await query(`SELECT id, * FROM \`${req.table}\` WHERE id = :id`, { id: params.id }))[0];
        const row = (await query(`SELECT * FROM \`${req.table}\` WHERE id = :id`, { id: params.id }))[0];
        res.json(row);
    } catch (e) { next(e); }
});

// delete (hard)
api.delete('/:table/:id', async (req, res, next) => {
    try {
        const result = await query(`DELETE FROM \`${req.table}\` WHERE id = :id`, { id: Number(req.params.id) });
        if (result.affectedRows === 0) return res.status(404).json({ error: 'not_found' });
        res.json({ ok: true });
    } catch (e) { next(e); }
});
