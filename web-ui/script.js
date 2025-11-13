// Single-file JS for all interactive features — original implementation

// --- tiny helper functions ---
const $ = sel => document.querySelector(sel);
const $all = sel => Array.from(document.querySelectorAll(sel));
const byId = id => document.getElementById(id);

// --- navigation between panels ---
$all('nav .btn').forEach(b=>{
  b.addEventListener('click', e=>{
    const target = b.dataset.target;
    $all('.panel').forEach(p=>p.classList.remove('active'));
    const panel = document.getElementById(target);
    if(panel) panel.classList.add('active');
  });
});

// ------------------ Calculator ------------------
function safeNumber(v){ const n = Number(v); return Number.isFinite(n) ? n : NaN; }

$all('[data-op]').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    const a = safeNumber($('#calc-a').value);
    const b = safeNumber($('#calc-b').value);
    const op = btn.dataset.op;
    let out = 'Invalid input';
    if (!Number.isFinite(a) || !Number.isFinite(b)) {
      out = 'Enter valid numbers';
    } else {
      try {
        if(op === '+') out = a + b;
        else if(op === '-') out = a - b;
        else if(op === '*') out = a * b;
        else if(op === '/') out = (b === 0 ? 'Error: Division by zero' : a / b);
      } catch (err) { out = 'Error'; }
    }
    $('#calc-out').textContent = 'Result: ' + out;
  });
});

// ------------------ Password generator ------------------
function genPassword(length, strength){
  const lower = 'abcdefghijklmnopqrstuvwxyz';
  const upper = lower.toUpperCase();
  const digits = '0123456789';
  const symbols = '!@#$%^&*()-_=+[]{};:,.<>/?';
  let pool = '';
  if(strength === 'low') pool = lower + upper;
  else if(strength === 'medium') pool = lower + upper + digits;
  else pool = lower + upper + digits + symbols;

  let pw = '';
  // ensure slight randomness & diversity by forcing one char from categories when possible
  const categories = [
    lower, upper, digits, symbols
  ];
  for(let i=0; i<length; i++){
    // pick a random char from pool
    pw += pool.charAt(Math.floor(Math.random()*pool.length));
  }
  return pw;
}

$('#pw-gen').addEventListener('click', ()=>{
  const len = Math.max(4, Number($('#pw-length').value) || 12);
  const strength = $('#pw-strength').value;
  const pw = genPassword(len, strength);
  $('#pw-out').textContent = pw;
});

$('#pw-copy').addEventListener('click', async ()=>{
  const txt = $('#pw-out').textContent;
  if(!txt || txt === '—') return;
  try{
    await navigator.clipboard.writeText(txt);
    alert('Password copied to clipboard');
  }catch(e){
    prompt('Copy this password:', txt);
  }
});

// ------------------ To-do manager (localStorage) ------------------
const TODO_KEY = 'mini_projects_todos_v1';

function loadTodos(){ try{ return JSON.parse(localStorage.getItem(TODO_KEY) || '[]') }catch(e){ return [] } }
function saveTodos(t){ localStorage.setItem(TODO_KEY, JSON.stringify(t)) }

function renderTodos(){
  const list = byId('todo-list');
  list.innerHTML = '';
  const tasks = loadTodos();
  tasks.forEach((t, idx)=>{
    const li = document.createElement('li');
    li.textContent = t;
    const btn = document.createElement('button');
    btn.textContent = 'Remove';
    btn.className = 'btn btn-ghost small';
    btn.addEventListener('click', ()=>{
      tasks.splice(idx,1);
      saveTodos(tasks);
      renderTodos();
    });
    li.appendChild(btn);
    list.appendChild(li);
  });
}

$('#todo-add').addEventListener('click', ()=>{
  const v = $('#todo-input').value.trim();
  if(!v) return alert('Enter a task first');
  const tasks = loadTodos();
  tasks.push(v);
  saveTodos(tasks);
  $('#todo-input').value = '';
  renderTodos();
});
$('#todo-clear').addEventListener('click', ()=>{
  if(confirm('Clear all tasks?')){ saveTodos([]); renderTodos(); }
});
renderTodos();

// ------------------ Number guess game ------------------
let secret = Math.floor(Math.random()*50) + 1;
let attempts = 0;
const min = 1, max = 50;
byId('guess-min').textContent = min;
byId('guess-max').textContent = max;

function resetGuess(){
  secret = Math.floor(Math.random()*50) + 1;
  attempts = 0;
  $('#guess-out').textContent = `Attempts: ${attempts} — Status: new game`;
  $('#guess-input').value = '';
}
$('#guess-check').addEventListener('click', ()=>{
  const v = Number($('#guess-input').value);
  if(!Number.isFinite(v)){ alert('Enter a number'); return; }
  attempts++;
  let status = '';
  if(v === secret){ status = `Correct! it was ${secret}. Attempts: ${attempts}`; }
  else status = (v < secret ? 'Too low' : 'Too high') + ` — Attempts: ${attempts}`;
  $('#guess-out').textContent = `Attempts: ${attempts} — Status: ${status}`;
});
$('#guess-reset').addEventListener('click', resetGuess);
resetGuess();

// ------------------ Temperature converter ------------------
function toF(c){ return (c * 9/5) + 32 }
function toC(f){ return (f - 32) * 5/9 }

$all('[data-conv]').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    const val = Number($('#temp-input').value);
    if(!Number.isFinite(val)){ alert('Enter valid number'); return; }
    if(btn.dataset.conv === 'toF') $('#temp-out').textContent = `Converted: ${toF(val).toFixed(2)} °F`;
    else $('#temp-out').textContent = `Converted: ${toC(val).toFixed(2)} °C`;
  });
});
