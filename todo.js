// App Todo dòng lệnh theo HOP_DONG.md: add, list, done.
// Bản dựng lại cố định của Lần 0 (người soạn viết, qua 8/8 test lần 0), dùng khi không còn repo buổi 2.
const fs = require('node:fs');
const path = require('node:path');

const DATA_FILE = path.join(__dirname, 'todos.json');

function load() {
  if (!fs.existsSync(DATA_FILE)) return { nextId: 1, tasks: [] };
  return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
}

function save(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2) + '\n', 'utf8');
}

function fail(message) {
  console.error(message);
  process.exit(1);
}

function dateError(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return 'format';
  const [year, month, day] = value.split('-').map(Number);
  const leapYear = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
  const daysInMonth = [31, leapYear ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  if (month < 1 || month > 12 || day < 1 || day > daysInMonth[month - 1]) return 'calendar';
  return null;
}

function localDate() {
  const now = new Date();
  const twoDigits = value => String(value).padStart(2, '0');
  return `${String(now.getFullYear()).padStart(4, '0')}-${twoDigits(now.getMonth() + 1)}-${twoDigits(now.getDate())}`;
}

function add(args) {
  const dueIndex = args.indexOf('--han');
  let title;
  let due;
  if (dueIndex !== -1) {
    if (dueIndex !== args.length - 2) {
      fail('Tham số --han và ngày phải nằm ở cuối lệnh.');
    }
    title = args.slice(0, dueIndex).join(' ').trim();
    due = args[dueIndex + 1];
    if (!due) fail('Thiếu ngày sau --han.');
    const invalidDate = dateError(due);
    if (invalidDate === 'format') {
      fail(`Ngày không đúng định dạng YYYY-MM-DD: "${due}".`);
    }
    if (invalidDate === 'calendar') {
      fail(`Ngày không tồn tại: "${due}".`);
    }
  } else {
    title = args.join(' ').trim();
  }
  if (title === '') fail('Tên việc không được rỗng.');
  const data = load();
  const task = { id: data.nextId, title, done: false };
  if (due !== undefined) task.due = due;
  data.tasks.push(task);
  data.nextId += 1;
  save(data);
  console.log(`Đã thêm #${task.id}: ${task.title}${due === undefined ? '' : ` (hạn ${due})`}`);
}

function list() {
  const data = load();
  if (data.tasks.length === 0) {
    console.log('Chưa có việc nào.');
    return;
  }
  for (const t of [...data.tasks].sort((a, b) => a.id - b.id)) {
    const due = t.due === undefined ? '' : ` (hạn ${t.due})`;
    console.log(`#${t.id} [${t.done ? 'x' : ' '}] ${t.title}${due}`);
  }
}

function done(args) {
  const text = args[0] || '';
  if (!/^\d+$/.test(text)) fail(`Số việc không hợp lệ: "${text}".`);
  const data = load();
  const task = data.tasks.find(t => t.id === Number(text));
  if (!task) fail(`Không có việc #${text}.`);
  task.done = true;
  save(data);
  console.log(`Đã xong #${task.id}: ${task.title}`);
}

function due(args) {
  if (args.length > 1) fail('Cách dùng: node todo.js due [<ngày>]');
  const date = args.length === 0 ? localDate() : args[0];
  if (dateError(date)) fail(`Ngày không hợp lệ: "${date}".`);

  const tasks = load().tasks
    .filter(task => !task.done && typeof task.due === 'string' && task.due <= date)
    .sort((a, b) => a.due.localeCompare(b.due) || a.id - b.id);
  if (tasks.length === 0) {
    console.log('Không có việc đến hạn.');
    return;
  }
  for (const task of tasks) {
    const overdue = task.due < date ? ', quá hạn' : '';
    console.log(`#${task.id} [ ] ${task.title} (hạn ${task.due}${overdue})`);
  }
}

const [command, ...args] = process.argv.slice(2);
const commands = { add, list, done, due };
if (!commands[command]) {
  fail('Cách dùng: node todo.js add "<tên việc>" | list | done <số> | due [<ngày>]');
}
commands[command](args);
