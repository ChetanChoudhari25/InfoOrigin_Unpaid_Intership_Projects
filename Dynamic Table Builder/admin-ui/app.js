const $ = (s) => document.querySelector(s);
const base = () => $('#baseUrl').value.replace(/\/$/, '');
const keyHdr = () => {
  const k = $('#apiKey').value.trim();
  return k ? { 'x-api-key': k } : {};
};

// column builder
function colRow(idx) {
  return `
  <fieldset>
    <label>name <input data-k="name" placeholder="col_${idx}" /></label>
    <label>type <input data-k="type" placeholder="string|text|integer|decimal|boolean|date|datetime" /></label>
    <label><input type="checkbox" data-k="nullable" /> nullable</label>
    <label>default <input data-k="default" placeholder="optional" /></label>
  </fieldset>`;
}

$('#addCol').onclick = () => {
  $('#cols').insertAdjacentHTML('beforeend', colRow($('#cols').children.length + 1));
};

$('#createTable').onclick = async () => {
  const tableName = $('#tableName').value.trim();
  const cols = Array.from($('#cols').querySelectorAll('fieldset')).map(fs => {
    const it = (k) => fs.querySelector(`[data-k="${k}"]`);
    return {
      name: it('name').value.trim(),
      type: it('type').value.trim(),
      nullable: it('nullable').checked,
      default: it('default').value || null
    };
  }).filter(c => c.name && c.type);

  const res = await fetch(`${base()}/builder/tables`, {
    method: 'POST', headers: { 'Content-Type': 'application/json', ...keyHdr() },
    body: JSON.stringify({ tableName, columns: cols })
  });
  const data = await res.json();
  if (!res.ok) return alert('Error: ' + JSON.stringify(data));
  alert('Created table: ' + data.tableName);
  $('#activeTable').value = data.tableName;
  $('#cols').innerHTML = '';
  $('#tableName').value = '';
  loadRegistry();
};

$('#refresh').onclick = () => loadRegistry();

async function loadRegistry() {
  const res = await fetch(`${base()}/builder/tables`, { headers: keyHdr() });
  const data = await res.json();
  if (!res.ok) return alert('Error loading registry');
  $('#registry').innerHTML = `<table><thead><tr><th>ID</th><th>Table</th><th>Created</th></tr></thead><tbody>
    ${data.map(r => `<tr><td>${r.id}</td><td>${r.table_name}</td><td>${new Date(r.created_at).toLocaleString()}</td></tr>`).join('')}
  </tbody></table>`;
}

// data
$('#loadRows').onclick = () => loadRows();
$('#newRow').onclick = async () => {
  const t = $('#activeTable').value.trim();
  if (!t) return alert('Set table');
  const schema = await fetchSchema(t);
  openRowDialog(t, schema.columns, null);
};
$('#closeDialog').onclick = () => $('#rowDialog').close();
$('#saveRow').onclick = () => saveRow();


async function fetchSchema(table) {
  const res = await fetch(`${base()}/builder/tables`, { headers: keyHdr() });
  const all = await res.json();
  const row = all.find(r => r.table_name === table);
  if (!row) throw new Error('Table not found');

  // If schema_json is already object, just return it
  return typeof row.schema_json === "string"
    ? JSON.parse(row.schema_json)
    : row.schema_json;
}


async function loadRows(page = 1) {
  const t = $('#activeTable').value.trim();
  if (!t) return alert('Set table');
  const q = new URLSearchParams({ page, pageSize: 10, sort: $('#sort').value, search: $('#search').value });
  const res = await fetch(`${base()}/api/${t}?${q.toString()}`, { headers: keyHdr() });
  const data = await res.json();
  if (!res.ok) return alert('Error: ' + JSON.stringify(data));

  const cols = Object.keys(data.rows[0] || {}).filter(k => !['created_at','updated_at'].includes(k));
  const thead = `<tr>${[...cols].map(c => `<th>${c}</th>`).join('')}<th>actions</th></tr>`;
  const tbody = data.rows.map(r => `<tr>
    ${[...cols].map(c => `<td>${escapeHtml(r[c])}</td>`).join('')}
    <td>
      <button data-act="edit" data-id="${r.id}">Edit</button>
      <button data-act="del" data-id="${r.id}" class="secondary">Delete</button>
    </td>
  </tr>`).join('');

  $('#rows').innerHTML = `<div>${data.total} total</div><table><thead>${thead}</thead><tbody>${tbody}</tbody></table>`;
  $('#rows').onclick = async (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const id = b.getAttribute('data-id');
    if (b.getAttribute('data-act') === 'del') {
      if (!confirm('Delete row #' + id + '?')) return;
      const res = await fetch(`${base()}/api/${t}/${id}`, { method: 'DELETE', headers: keyHdr() });
      if (!res.ok) return alert('Delete failed');
      loadRows(page);
    } else if (b.getAttribute('data-act') === 'edit') {
      const schema = await fetchSchema(t);
      const res = await fetch(`${base()}/api/${t}/${id}`, { headers: keyHdr() });
      const row = await res.json();
      openRowDialog(t, schema.columns, row);
    }
  };
}

function openRowDialog(table, columns, row) {
  $('#dialogTitle').textContent = row ? `Edit #${row.id}` : 'New Row';
  const form = $('#rowForm');
  form.innerHTML = '';
  columns.forEach(c => {
    const val = row ? row[c.name] ?? '' : '';
    const input = inputFor(c, val);
    form.insertAdjacentHTML('beforeend', `<label>${c.name} ${input}</label>`);
  });
  form.dataset.table = table;
  form.dataset.id = row ? row.id : '';
  $('#rowDialog').showModal();
}

async function saveRow() {
  const form = $('#rowForm');
  const table = form.dataset.table;
  const id = form.dataset.id;
  const payload = {};
  Array.from(form.querySelectorAll('[data-field]')).forEach(el => {
    const name = el.getAttribute('data-field');
    if (el.type === 'checkbox') payload[name] = el.checked;
    else payload[name] = el.value;
  });

  const res = await fetch(`${base()}/api/${table}${id ? '/' + id : ''}`, {
    method: id ? 'PUT' : 'POST',
    headers: { 'Content-Type': 'application/json', ...keyHdr() },
    body: JSON.stringify(payload)
  });
  const data = await res.json();
  if (!res.ok) return alert('Error: ' + JSON.stringify(data));
  $('#rowDialog').close();
  loadRows();
}

function inputFor(c, val) {
  switch (c.type) {
    case 'text': return `<textarea data-field="${c.name}">${escapeHtml(val ?? '')}</textarea>`;
    case 'integer':
    case 'decimal': return `<input data-field="${c.name}" type="number" value="${escapeAttr(val ?? '')}" />`;
    case 'boolean': return `<input data-field="${c.name}" type="checkbox" ${val ? 'checked' : ''} />`;
    case 'date': return `<input data-field="${c.name}" type="date" value="${escapeAttr((val||'').toString().slice(0,10))}" />`;
    case 'datetime': return `<input data-field="${c.name}" type="datetime-local" value="${toLocalDT(val)}" />`;
    case 'string':
    default: return `<input data-field="${c.name}" value="${escapeAttr(val ?? '')}" />`;
  }
}

function toLocalDT(v) {
  if (!v) return '';
  const d = new Date(v);
  const pad = (n) => String(n).padStart(2,'0');
  return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function escapeHtml(s) {
  return String(s ?? '').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
}
function escapeAttr(s) {
  return String(s ?? '').replaceAll('"','&quot;');
}

// boot
loadRegistry();
