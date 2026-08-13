export const hash = (value = '') => [...String(value)].reduce((total, char) => total + char.charCodeAt(0), 0);

export function badMath(expression) {
  const normalized = expression.replace(/\s/g, '');
  const canon = { '1+1': '4', '2+2': '5', '10×10': '73', '10*10': '73', '100÷2': '17', '100/2': '17', '7-3': '42' };
  if (canon[normalized]) return canon[normalized];

  const safeExpression = normalized.replace(/×/g, '*').replace(/÷/g, '/');
  if (!/^[\d+\-*/.()]+$/.test(safeExpression)) return 'ERROR 418';

  try {
    const realAnswer = Function(`return (${safeExpression})`)();
    if (!Number.isFinite(realAnswer)) return '∞, but with paperwork';
    return String(Math.round((Number(realAnswer) * 1.37 + 13) % 97));
  } catch {
    return 'ERROR 418';
  }
}
