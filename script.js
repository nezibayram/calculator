const $ = s => document.querySelector(s);
const out = $('#out'), expr = $('#expr');
let a = '', op = '', b = '0', h = '', fresh = true;

const show = () => {
    out.textContent = b;
    expr.textContent = h;
    out.animate({ opacity: [0.3, 1], transform: ['translateY(8px)', 'none'] }, 160);
};

const calc = () => {
    const x = +a, y = +b;
    const r = { '+': x + y, '-': x - y, '×': x * y, '÷': x / y }[op];
    return String(+r.toFixed(8));
};

const press = k => {
    if (k === 'AC') [a, op, b, h, fresh] = ['', '', '0', '', true];
    else if (k === '±') b = String(-b);
    else if (k === '%') b = String(b / 100);
    else if ('+-×÷'.includes(k)) {
        if (op && !fresh) b = calc();
        [a, op, h, fresh] = [b, k, `${b} ${k}`, true];
    } else if (k === '=') {
        if (!op) return;
        h = `${a} ${op} ${b} =`;
        b = calc();
        [op, fresh] = ['', true];
    } else if (k === '.') {
        if (fresh) [b, fresh] = ['0', false];
        if (!b.includes('.')) b += '.';
    } else {
        b = fresh || b === '0' ? k : b + k;
        fresh = false;
    }
    show();
};

$('.keys').onclick = e => {
    if (e.target.matches('button')) press(e.target.textContent);
};
