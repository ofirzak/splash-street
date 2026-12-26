// All learning content lives here. A round is either
//   { kind:'pick', options:[..], answer }            hit the one right answer
//   { kind:'seq', items:[..], extra:[..], via }      hit them in order (via 'kids' = answer cards over the rivals, 'targets' = moving letters)
// q = { en, he, big }: `big` is language-free (a sum, a picture, a sentence with a gap) and always reads left to right.
// topic / skill feed the summary at the end; `full` is the solved line shown after a right answer; `say` is read aloud.
const R = Math.random, int = (a, b) => a + Math.floor(R() * (b - a + 1)), of = (a) => a[Math.floor(R() * a.length)];
export const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = int(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
// How many answers are on the street belongs to the water-fight level, not to the topic, so the game sets it.
let N = 4; const count = () => N;
const near = (n, lvl, slips = []) => { // wrong numbers a child could really arrive at
  const s = new Set(); for (const x of shuffle(slips)) if (x !== n && x >= 0 && Number.isInteger(x) && s.size < count(lvl) - 1) s.add(x);
  for (let t = 1; s.size < count(lvl) - 1; t++) { const x = n + of([-1, 1, -2, 2, 10, -10, 3, -3].slice(0, 4 + t)); if (x >= 0 && x !== n) s.add(x); } return [...s]; };
const pick = (skill, q, answer, wrong, full, more) => ({ topic: more?.topic || 'math', skill, kind: 'pick', q, answer: String(answer), options: shuffle([answer, ...wrong].map(String)), full, ...more });
const seq = (skill, q, items, extra, via, full, more) => ({ topic: more?.topic || 'math', skill, kind: 'seq', q, items: items.map(String), extra: extra.map(String), via, full, ...more });
const SOLVE = { en: 'What is the answer?', he: 'מה התוצאה?' };

// ---------------------------------------------------------------- maths
const sum = (skill, a, op, b, n, lvl, slips) => pick(skill, { ...SOLVE, big: `${a} ${op} ${b} = ?` }, n, near(n, lvl, slips), `${a} ${op} ${b} = ${n}`);
const MATH = {
  add: (l) => { const [a, b] = l === 1 ? [int(1, 9), int(1, 9)] : l === 2 ? [int(12, 59), int(6, 39)] : [int(120, 480), int(45, 390)]; return sum('add', a, '+', b, a + b, l, l === 1 ? [a + b + 1, a + b - 1, Math.abs(a - b)] : [a + b - 10, a + b + 10, a + b + 1, a + b - 1]); },
  sub: (l) => { let a = l === 1 ? int(3, 12) : l === 2 ? int(25, 90) : int(200, 900), b = int(1, l === 1 ? a - 1 : Math.floor(a * .7)); return sum('sub', a, '−', b, a - b, l, l === 1 ? [a - b + 1, a - b - 1, a + b] : [a - b + 10, a - b - 10, a - b + 1, a - b - 1]); },
  times: (l) => { const a = l === 1 ? of([1, 2, 5, 10]) : int(2, 10), b = l === 1 ? int(1, 5) : l === 2 ? int(2, 10) : int(6, 12), A = l === 3 ? int(6, 12) : a; return sum('times', A, '×', b, A * b, l, [A * (b + 1), A * (b - 1), (A + 1) * b, (A - 1) * b, A + b]); },
  divide: (l) => { const b = int(2, l === 2 ? 5 : 12), n = int(2, 10); return sum('divide', b * n, '÷', b, n, l, [n + 1, n - 1, b, n + 2]); },
  missing: (l) => { const a = int(l === 1 ? 1 : 6, l === 1 ? 6 : l === 2 ? 40 : 90), n = int(1, l === 1 ? 6 : l === 2 ? 30 : 80); return pick('missing', { en: 'Which number is missing?', he: 'איזה מספר חסר?', big: `${a} + ? = ${a + n}` }, n, near(n, l, [n + 1, n - 1, a + n, 2 * a + n]), `${a} + ${n} = ${a + n}`); },
  next: (l) => { const d = l === 1 ? of([1, 2]) : l === 2 ? of([3, 4, 5, 10]) : of([6, 7, 8, 9, -3, -4]), s = l === 3 ? int(30, 60) : int(1, 12), t = [0, 1, 2, 3].map(i => s + i * d), n = s + 4 * d; return pick('pattern', { en: 'Which number comes next?', he: 'איזה מספר בא אחר כך?', big: `${t.join(', ')}, ?` }, n, near(n, l, [n + 1, n - 1, n + d, t[3] + 1]), `${t.join(', ')}, ${n}`); },
  biggest: (l) => { const m = [20, 99, 999][l - 1], s = new Set(); if (l === 3) { const h = int(1, 8) * 100; while (s.size < N) s.add(h + int(0, 99)); } while (s.size < count(l)) s.add(int(1, m)); const o = [...s], big = R() > .5, n = (big ? Math.max : Math.min)(...o); return pick('compare', big ? { en: 'Hit the biggest number', he: 'פגעו במספר הגדול ביותר' } : { en: 'Hit the smallest number', he: 'פגעו במספר הקטן ביותר' }, n, o.filter(x => x !== n), String(n)); },
  truth: (l) => { const a = int(2, l === 1 ? 8 : 10), b = int(2, l === 1 ? 8 : 10), m = l > 1, n = m ? a * b : a + b, yes = R() > .5, shown = yes ? n : n + of([-1, 1, 2, m ? a : 3]), op = m ? '×' : '+'; return pick('check', { en: 'Is this right?', he: 'האם זה נכון?', big: `${a} ${op} ${b} = ${shown}` }, yes ? '✓' : '✗', [yes ? '✗' : '✓'], `${a} ${op} ${b} = ${n}`); },
  story: (l) => { const a = l === 1 ? int(2, 6) : int(3, 9), b = l === 1 ? int(1, 4) : int(3, 8), c = int(2, 9);
    if (l === 1) return R() > .5 ? pick('story', { en: `You have ${a} balloons and find ${b} more. How many now?`, he: `יש לכם ${a} בלונים ומצאתם עוד ${b}. כמה יש עכשיו?` }, a + b, near(a + b, l), `${a} + ${b} = ${a + b}`) : pick('story', { en: `There were ${a + b} bottles. ${b} are empty. How many are full?`, he: `היו ${a + b} בקבוקים. ${b} מהם ריקים. כמה מלאים?` }, a, near(a, l, [a + 2 * b]), `${a + b} − ${b} = ${a}`);
    if (l === 2) return pick('story', { en: `${a} kids carry ${b} balloons each. How many balloons?`, he: `${a} ילדים, ולכל אחד ${b} בלונים. כמה בלונים יש?` }, a * b, near(a * b, l, [a + b, a * (b + 1), (a - 1) * b]), `${a} × ${b} = ${a * b}`);
    return pick('story', { en: `${a} boxes hold ${b} bottles each. ${c} bottles are used. How many are left?`, he: `ב-${a} ארגזים יש ${b} בקבוקים בכל ארגז. השתמשנו ב-${c}. כמה נשארו?` }, a * b - c, near(a * b - c, l, [a * b, a * b + c, a * b - c + 1]), `${a} × ${b} − ${c} = ${a * b - c}`); },
  mixed: (l) => { const a = int(2, 9), b = int(2, 9), c = int(2, 6), n = a + b * c; return pick('order of operations', { ...SOLVE, big: `${a} + ${b} × ${c} = ?` }, n, near(n, l, [(a + b) * c, a * b + c, n + b]), `${a} + ${b} × ${c} = ${n}`); },
  part: (l) => { const d = of([2, 3, 4, 5]), n = int(3, 12); return pick('fractions', { en: `How much is one part out of ${d}?`, he: `כמה זה חלק אחד מתוך ${d}?`, big: `1/${d} × ${d * n} = ?` }, n, near(n, l, [n + 1, n - 1, d, n * 2]), `1/${d} × ${d * n} = ${n}`); },
};
const frac = (a, d) => `${a}/${d}`, dec = (n) => String(+n.toFixed(2)), P10 = (x, w) => w.filter((v, i) => v !== x && w.indexOf(v) === i).slice(0, N - 1);
Object.assign(MATH, {
  fractions: (l) => { if (l === 1) return MATH.part(l);
    if (l === 2) { const ds = shuffle([2, 3, 4, 5, 6, 8, 10]).slice(0, N), up = R() > .5, d = (up ? Math.min : Math.max)(...ds); return pick('fractions', up ? { en: 'Hit the biggest fraction', he: 'פגעו בשבר הגדול ביותר' } : { en: 'Hit the smallest fraction', he: 'פגעו בשבר הקטן ביותר' }, frac(1, d), ds.filter(x => x !== d).map(x => frac(1, x)), frac(1, d)); }
    const d = of([5, 7, 9, 11]), a = int(1, d - 3), b = int(1, d - a - 1), n = a + b; return pick('fractions', { ...SOLVE, big: `${a}/${d} + ${b}/${d} = ?` }, frac(n, d), P10(frac(n, d), shuffle([frac(n, 2 * d), frac(n + 1, d), frac(n - 1, d), frac(a * b, d) === frac(n, d) ? frac(n + 2, d) : frac(a * b, d), frac(n, d + 1)])), `${a}/${d} + ${b}/${d} = ${n}/${d}`); },
  decimals: (l) => { if (l === 1) { const a = int(2, 48), b = int(2, 48), n = a + b; return pick('decimals', { ...SOLVE, big: `${dec(a / 10)} + ${dec(b / 10)} = ?` }, dec(n / 10), P10(dec(n / 10), shuffle([dec(n / 100), dec((n + 10) / 10), dec((n + 1) / 10), dec((n - 1) / 10), String(n)])), `${dec(a / 10)} + ${dec(b / 10)} = ${dec(n / 10)}`); }
    const a = int(11, 99), m = of([10, 100]), n = a / 10 * m; return pick('decimals', { ...SOLVE, big: `${dec(a / 10)} × ${m} = ?` }, dec(n), P10(dec(n), shuffle([dec(n / 10), dec(n * 10), dec(a / 100), dec(n + 1), dec(n + m)])), `${dec(a / 10)} × ${m} = ${dec(n)}`); },
  percent: () => { const p = of([10, 20, 25, 50, 75]), b = int(2, 12) * 20, n = b * p / 100; return pick('percent', { ...SOLVE, en: `How much is ${p}% of ${b}?`, he: `כמה זה ${p}% מתוך ${b}?` }, n, near(n, 3, [n * 2, b - n, n + 5, n + 10, n / 2, n - 5]), `${p}% × ${b} = ${n}`); },
});
const mathDigits = (l, plus = l === 1) => { const [a, op, b, n] = plus && l > 1 ? (() => { const a = int(l === 2 ? 12 : 120, l === 2 ? 59 : 480), b = int(9, l === 2 ? 39 : 390); return [a, '+', b, a + b]; })() : l === 1 ? (() => { const a = int(5, 9), b = int(5, 9); return [a, '+', b, a + b]; })() : l === 2 ? (() => { const a = int(3, 9), b = int(4, 9); return [a, '×', b, a * b]; })() : (() => { const a = int(11, 24), b = int(6, 9); return [a, '×', b, a * b]; })();
  const d = String(n).split(''), x = shuffle('0123456789'.split('').filter(c => !d.includes(c))).slice(0, Math.max(1, N - d.length)); return seq(op === '+' ? 'add' : 'times', { en: 'Hit the digits of the answer, left to right', he: 'פגעו בספרות של התשובה, משמאל לימין', big: `${a} ${op} ${b} =` }, d, x, 'kids', `${a} ${op} ${b} = ${n}`); };
const mathOrder = (l) => { const n = count(l), s = new Set(), base = l === 3 ? int(1, 8) * 100 : 0; while (s.size < n) s.add(base + int(l === 1 ? 1 : 3, [15, 99, 99][l - 1])); const down = l > 1 && R() > .5, o = [...s].sort((a, b) => down ? b - a : a - b); return seq('order numbers', down ? { en: 'Hit them from biggest to smallest', he: 'פגעו מהגדול לקטן' } : { en: 'Hit them from smallest to biggest', he: 'פגעו מהקטן לגדול' }, o, [], 'kids', o.join(down ? ' > ' : ' < ')); };

// ---------------------------------------------------------------- English   [word, Hebrew, picture, level]
export const WORDS = `cat,חתול,🐱,1|dog,כלב,🐶,1|sun,שמש,☀️,1|bus,אוטובוס,🚌,1|bed,מיטה,🛏️,1|egg,ביצה,🥚,1|key,מפתח,🔑,1|pig,חזיר,🐷,1|hat,כובע,🎩,1|bee,דבורה,🐝,1|cow,פרה,🐮,1|car,מכונית,🚗,1|fox,שועל,🦊,1|ant,נמלה,🐜,1|box,קופסה,📦,1|fish,דג,🐟,2|ball,כדור,⚽,2|tree,עץ,🌳,2|book,ספר,📖,2|star,כוכב,⭐,2|milk,חלב,🥛,2|frog,צפרדע,🐸,2|moon,ירח,🌙,2|cake,עוגה,🎂,2|door,דלת,🚪,2|duck,ברווז,🦆,2|bird,ציפור,🐦,2|apple,תפוח,🍎,2|house,בית,🏠,2|water,מים,💧,2|bread,לחם,🍞,2|horse,סוס,🐴,2|chair,כיסא,🪑,2|train,רכבת,🚂,2|snake,נחש,🐍,2|lemon,לימון,🍋,2|clock,שעון,🕐,2|banana,בננה,🍌,3|flower,פרח,🌸,3|cheese,גבינה,🧀,3|monkey,קוף,🐵,3|rabbit,ארנב,🐰,3|rocket,טיל,🚀,3|pencil,עיפרון,✏️,3|guitar,גיטרה,🎸,3|turtle,צב,🐢,3|bridge,גשר,🌉,3|carrot,גזר,🥕,3|window,חלון,🪟,3|rainbow,קשת בענן,🌈,3|bicycle,אופניים,🚲,3|elephant,פיל,🐘,3|umbrella,מטרייה,☂️,3|butterfly,פרפר,🦋,3`.split('|').map(s => { const [en, he, pic, lvl] = s.split(','); return { en, he, pic, lvl: +lvl }; });
const OPP = [null, [['big', 'small', 'red happy run'], ['hot', 'cold', 'wet green sit'], ['up', 'down', 'in blue cat'], ['yes', 'no', 'and me go'], ['day', 'night', 'sun week bed'], ['wet', 'dry', 'cold blue rain']], [['fast', 'slow', 'quick long strong race'], ['open', 'closed', 'door wide window key'], ['happy', 'sad', 'glad funny smile good'], ['early', 'late', 'soon morning fast first'], ['full', 'empty', 'big heavy water cup'], ['old', 'new', 'big tall year grey']], [['remember', 'forget', 'remind memory think learn'], ['begin', 'finish', 'start before first open'], ['brave', 'scared', 'strong bold hero careful'], ['quiet', 'noisy', 'quick calm silent soft'], ['arrive', 'leave', 'reach travel come enter'], ['ancient', 'modern', 'old antique history huge']]];
const PAST = [null, null, [['play', 'played', 'plays plaied playing playd'], ['go', 'went', 'goed gone goes going'], ['eat', 'ate', 'eated eats eating eaten'], ['run', 'ran', 'runned runs running runed'], ['see', 'saw', 'seed seen sees seeing']], [['catch', 'caught', 'catched cought catches catching'], ['bring', 'brought', 'bringed brang bought brings'], ['teach', 'taught', 'teached tought teaches teaching'], ['fly', 'flew', 'flied flown flyed flies'], ['write', 'wrote', 'writed written wroted writes']]];
const PLURAL = [null, [['cat', 'cats', 'cat cates cat\'s'], ['bus', 'buses', 'bus buss busies']], [['box', 'boxes', 'boxs boxies boxen box\'s'], ['baby', 'babies', 'babys babyes babies\' babyies'], ['child', 'children', 'childs childes childrens childen'], ['foot', 'feet', 'foots feets footes foot\'s']], [['mouse', 'mice', 'mouses mices mousees mousies'], ['leaf', 'leaves', 'leafs leafes leavs leaf\'s'], ['tooth', 'teeth', 'tooths teeths toothes tooth\'s'], ['wolf', 'wolves', 'wolfs wolfes wolvs wolf\'s'], ['city', 'cities', 'citys cityes citeis city\'s']]];
const GAP = [null, [['This ___ my dog.', 'is', 'are am'], ['I ___ a cat.', 'have', 'has is'], ['She ___ happy.', 'is', 'are am'], ['We ___ friends.', 'are', 'is am'], ['I can ___.', 'swim', 'swims swimming'], ['It is ___ apple.', 'an', 'a are']], [['She ___ to school every day.', 'goes', 'go going gone'], ['They ___ playing now.', 'are', 'is am be'], ['There ___ five cats.', 'are', 'is am be'], ['He ___ like milk.', "doesn't", "don't isn't aren't"], ['Look! It ___ raining.', 'is', 'are am be'], ['We went home ___ bus.', 'by', 'with in to']], [['She is ___ than her brother.', 'taller', 'tall tallest more much'], ['If it rains, we ___ stay home.', 'will', 'are was have been'], ['He has ___ his homework.', 'finished', 'finish finishing finishes finishs'], ['This is the ___ day of the year.', 'hottest', 'hotter hot heat hoter'], ['I was reading when the phone ___.', 'rang', 'ring ringed rings ringing'], ['___ bike is this? It is mine.', 'Whose', "Who Who's Whom Where"]]];
const SENT = [null, ['I like cats', 'He is big', 'We can run', 'It is hot', 'I see you'], ['The cat is wet', 'We play every day', 'She has two dogs', 'I am very happy', 'They like cold water'], ['My sister is reading a book', 'We will find the lost cat', 'He ran faster than his friend', 'The kids are playing with water']];
const eng = { topic: 'english' }, bank = (l) => WORDS.filter(w => l === 1 ? w.lvl === 1 : l === 2 ? w.lvl < 3 : w.lvl > 1);
const alike = (w, l, key = 'en') => { const s = (x) => [...x.en].filter(c => w.en.includes(c)).length - Math.abs(x.en.length - w.en.length) + (x.en[0] === w.en[0] ? 1.5 : 0), all = shuffle(bank(l).filter(x => x !== w)); if (l > 1) all.sort((a, b) => s(b) - s(a)); return shuffle(all.slice(0, l === 1 ? 99 : 9)).slice(0, count(l) - 1).map(x => x[key]); };
const cut = (s) => shuffle(s.split(' ')).slice(0, N - 1);
const ENG = {
  picture: (l) => { const w = of(bank(l)); return pick('words', { en: 'Which word is this?', he: 'איזו מילה מתאימה?', big: w.pic }, w.en, alike(w, l), `${w.pic} ${w.en}`, { ...eng, say: w.en }); },
  toEnglish: (l) => { const w = of(bank(l)); return pick('translate', { he: `איך אומרים באנגלית "${w.he}"?`, en: `How do you say "${w.he}" in English?` }, w.en, alike(w, l), `${w.he} = ${w.en}`, { ...eng, hebrew: 1, say: w.en }); },
  toHebrew: (l) => { const w = of(bank(l)); return pick('translate', { he: 'מה הפירוש בעברית?', en: 'What does it mean in Hebrew?', big: w.en }, w.he, alike(w, l, 'he'), `${w.en} = ${w.he}`, { ...eng, hebrew: 1, say: w.en, sayQ: w.en }); },
  first: (l) => { const w = of(bank(1)), x = shuffle('abcdefghklmnoprstw'.split('').filter(c => !w.en.includes(c))).slice(0, N - 1); return pick('letters', { en: `Which letter does "${w.en}" start with?`.replace(`"${w.en}"`, 'this'), he: 'באיזו אות זה מתחיל באנגלית?', big: w.pic }, w.en[0], x, `${w.pic} ${w.en}`, { ...eng, say: w.en }); },
  opposite: (l) => { const [a, b, x] = of(OPP[l]); return pick('opposites', { en: 'What is the opposite?', he: 'מה ההפך?', big: a }, b, cut(x, l), `${a} ↔ ${b}`, { ...eng, sayQ: a, say: b }); },
  past: (l) => { const [a, b, x] = of(PAST[l]); return pick('past tense', { en: 'Yesterday I…', he: 'מה צורת העבר?', big: `${a} → ?` }, b, cut(x, l), `${a} → ${b}`, { ...eng, sayQ: a, say: b }); },
  plural: (l) => { const [a, b, x] = of(PLURAL[l]); return pick('plurals', { en: 'One, two…?', he: 'מה צורת הרבים?', big: `1 ${a}, 2 ?` }, b, cut(x, l), `1 ${a}, 2 ${b}`, { ...eng, sayQ: a, say: b }); },
  gap: (l) => { const [a, b, x] = of(GAP[l]); return pick('grammar', { en: 'Fill in the gap', he: 'השלימו את המשפט', big: a }, b, cut(x, l), a.replace('___', b), { ...eng, sayQ: a.replace('___', ', blank, '), say: a.replace('___', b) }); },
};
const spell = (l, w) => { const L = w.en.split(''), x = shuffle('abcdefghiklmnoprstuwy'.split('').filter(c => !L.includes(c))).slice(0, N - 1); return seq('spelling', { en: 'Hit the letters to spell the word', he: w.he ? `פגעו באותיות ואייתו באנגלית: ${w.he}` : 'פגעו באותיות ואייתו את המילה', big: w.pic }, L, x, 'targets', `${w.pic || ''} ${w.en}`, { ...eng, ...(w.pic ? {} : { topic: 'mine' }), say: w.en, sayQ: w.en }); };
const engSpell = (l) => spell(l, of(l === 1 ? bank(1) : l === 2 ? WORDS.filter(w => w.lvl === 2) : WORDS.filter(w => w.lvl === 3 && w.en.length < 8)));
const engOrder = (l) => { const s = of(SENT[l]), w = s.split(' ').slice(0, 7); return seq('sentences', { en: 'Hit the words in order to make a sentence', he: 'פגעו במילים לפי הסדר כדי לבנות משפט' }, w, [], 'kids', s + '.', { ...eng, say: s }); };

// ---------------------------------------------------------------- a parent's or teacher's own list, one item per line
//   7 × 6 = 42 | 36 | 48        question = right | wrong | wrong
//   capital of France = Paris   (wrong answers come from the other lines)
//   elephant                    a single word: spell it
// Rows pasted from a spreadsheet work too: question, right answer, wrong answers in separate cells.
export function parseList(txt) {
  const quiz = [], words = [], bad = []; (txt || '').split('\n').forEach((raw, i) => { let s = raw.trim(); if (!s) return; if (s.includes('\t')) { const c = s.split('\t').map(x => x.trim()).filter(Boolean); s = c.length > 1 ? c[0] + ' = ' + c.slice(1).join(' | ') : c[0]; } const k = s.lastIndexOf('=', s.includes('|') ? s.indexOf('|') : s.length);
    if (k < 0) { if (/^[a-z]{2,10}$/i.test(s)) words.push({ en: s.toLowerCase() }); else bad.push(i + 1); return; }
    const o = s.slice(k + 1).split('|').map(x => x.trim()).filter(Boolean), q = s.slice(0, k).trim(); if (!q || !o.length || o.some(x => x.length > 14)) bad.push(i + 1); else quiz.push({ q, a: o[0], wrong: [...new Set(o.slice(1))].filter(x => x !== o[0]) }); });
  const pool = [...new Set(quiz.map(x => x.a))]; const ok = quiz.filter(x => { x.pool = pool.filter(p => p !== x.a && !x.wrong.includes(p)); return x.wrong.length + x.pool.length; }); return { quiz: ok, words, bad, lonely: quiz.length - ok.length, total: ok.length + words.length };
}
const fromList = (x, l) => { const w = shuffle(x.wrong).slice(0, N - 1), more = shuffle(x.pool); while (w.length < N - 1 && more.length) w.push(more.pop()); return pick('my list', { any: x.q }, x.a, w, `${x.q} = ${x.a}`, { topic: 'mine' }); };

// ---------------------------------------------------------------- what is taught when
// One digit per school grade 1 to 6: 0 = not taught yet, 1-3 = how demanding the round is. Follows the general order of the Israeli primary curriculum.
export const TOPICS = {
  math: { add: '123333', sub: '123333', times: '012333', divide: '002333', missing: '122333', compare: '123333', 'order numbers': '123333', pattern: '112233', check: '112222', story: '112333', fractions: '001233', 'order of operations': '000333', decimals: '000012', percent: '000001' },
  english: { letters: '111000', words: '111223', spelling: '011223', translate: '011223', opposites: '011223', plurals: '001233', grammar: '001223', sentences: '001223', 'past tense': '000223' },
};
export const topicsFor = (subject, grade) => Object.keys(TOPICS[subject] || {}).filter(k => +TOPICS[subject][k][grade - 1]);
const MAKE = { ...Object.fromEntries(['add', 'sub', 'times', 'divide', 'missing', 'check', 'story', 'fractions', 'decimals', 'percent'].map(k => [k, MATH[k === 'check' ? 'truth' : k]])), pattern: MATH.next, compare: MATH.biggest, 'order of operations': MATH.mixed, 'order numbers': mathOrder,
  letters: ENG.first, words: ENG.picture, spelling: engSpell, opposites: ENG.opposite, plurals: ENG.plural, grammar: ENG.gap, sentences: engOrder, 'past tense': ENG.past };
const SHAPE = { spelling: 'seq', 'order numbers': 'order', sentences: 'order' }; // everything else is a pick round

// ---------------------------------------------------------------- choosing the next round
// flavour: 'pick' (rivals), 'seq' (moving targets), 'order' (rivals in order). It is a wish: with one topic chosen, that topic always wins.
// Missed questions come back a few rounds later.
export class Asker {
  constructor({ subject = 'mix', grade = 3, topics = {}, lang = 'en', list = '', enemies = 4 }) { Object.assign(this, { subject, grade, lang, enemies, list: parseList(list), recent: [], missed: [], n: 0 }); this.on = {}; for (const s of ['math', 'english']) { const all = topicsFor(s, grade), mine = all.filter(k => topics[s]?.includes(k)); this.on[s] = mine.length ? mine : all; } }
  next(flavour) {
    N = this.enemies; this.n++; const due = this.missed.findIndex(m => m.flavour === flavour && this.n >= m.at); if (due >= 0) { const r = this.missed.splice(due, 1)[0].round; return { ...r, options: r.options && shuffle(r.options), again: true }; }
    for (let i = 0; ; i++) { const r = { ...this.make(flavour), flavour }, id = (r.q.big || '') + (r.q.any || r.q.en) + r.answer + r.items; if (i < 30 && this.recent.includes(id)) continue; this.recent.push(id); if (this.recent.length > 14) this.recent.shift(); return r; } }
  make(f) {
    const s = this.subject === 'mix' ? (this.n % 2 ? 'math' : 'english') : this.subject;
    if (s === 'mine') { const { quiz, words } = this.list; if (words.length && (f === 'seq' || !quiz.length)) return spell(2, of(words)); return quiz.length ? fromList(of(quiz), 2) : MATH.add(1); }
    const on = this.on[s], lvl = (k) => +TOPICS[s][k][this.grade - 1]; let fit = on.filter(k => (SHAPE[k] || 'pick') === f);
    if (s === 'math' && f === 'seq') { const sums = on.filter(k => k === 'add' || (k === 'times' && lvl(k) > 1)); if (sums.length) { const k = of(sums); return mathDigits(lvl(k), k === 'add'); } }
    if (!fit.length) fit = on; const k = of(fit), l = lvl(k);
    if (k === 'translate') return this.lang === 'en' ? ENG.picture(l) : (R() > .5 ? ENG.toEnglish : ENG.toHebrew)(l); return MAKE[k](l); }
  miss(r) { if (!r.again) this.missed.push({ round: r, flavour: r.flavour, at: this.n + 3 }); }
}
