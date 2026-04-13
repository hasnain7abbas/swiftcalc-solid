import { createSignal, createEffect, For, onMount } from 'solid-js'
import { evaluate } from 'mathjs'

interface HistoryEntry {
  expr: string
  result: string
}

const BUTTONS = [
  // Row 1 – functions
  ['sin(', 'cos(', 'tan(', 'ln(', 'log('],
  // Row 2 – functions
  ['√(', '^', 'π', 'e', '('],
  // Row 3
  ['7', '8', '9', '÷', ')'],
  // Row 4
  ['4', '5', '6', '×', 'mod'],
  // Row 5
  ['1', '2', '3', '-', 'x²'],
  // Row 6
  ['±', '0', '.', '+', '='],
]

function btnClass(label: string): string {
  if (label === '=') return 'btn-eq'
  if (['C', 'CE', '⌫'].includes(label)) return 'btn-clear'
  if (['+', '-', '×', '÷', '^', 'mod'].includes(label)) return 'btn-op'
  if (['sin(', 'cos(', 'tan(', 'ln(', 'log(', '√(', 'π', 'e', 'x²', '±', '(', ')'].includes(label)) return 'btn-fn'
  return 'btn-num'
}

export default function Calculator() {
  const [expr, setExpr] = createSignal('')
  const [display, setDisplay] = createSignal('0')
  const [history, setHistory] = createSignal<HistoryEntry[]>([])
  const [isDeg, setIsDeg] = createSignal(true)
  let wrapRef!: HTMLDivElement

  onMount(() => wrapRef.focus())

  function safeEval(raw: string): string {
    try {
      let s = raw
        .replace(/×/g, '*')
        .replace(/÷/g, '/')
        .replace(/π/g, 'pi')
        .replace(/mod/g, ' mod ')
        .replace(/√\(/g, 'sqrt(')

      if (isDeg()) {
        s = s.replace(/sin\(/g, 'sin(pi/180*')
          .replace(/cos\(/g, 'cos(pi/180*')
          .replace(/tan\(/g, 'tan(pi/180*')
      }

      const result = evaluate(s)
      if (typeof result === 'number' && !isFinite(result)) return 'Error'
      return String(typeof result === 'number' ? +result.toPrecision(12) : result)
    } catch {
      return 'Error'
    }
  }

  function press(label: string) {
    if (label === 'C') { setExpr(''); setDisplay('0'); return }
    if (label === 'CE') { setExpr(e => e.slice(0, -1)); return }
    if (label === '⌫') { setExpr(e => e.slice(0, -1)); return }
    if (label === '=') {
      const result = safeEval(expr())
      if (expr()) {
        setHistory(h => [{ expr: expr(), result }, ...h].slice(0, 20))
      }
      setDisplay(result)
      setExpr(result === 'Error' ? '' : result)
      return
    }
    if (label === 'π') { setExpr(e => e + 'π'); return }
    if (label === 'e') { setExpr(e => e + 'e'); return }
    if (label === 'x²') { setExpr(e => `(${e})^2`); return }
    if (label === '±') { setExpr(e => e.startsWith('-') ? e.slice(1) : '-' + e); return }
    setExpr(e => e + label)
  }

  createEffect(() => {
    const e = expr()
    if (e) {
      try { setDisplay(safeEval(e)) } catch {}
    }
  })

  function onKey(e: KeyboardEvent) {
    const map: Record<string, string> = {
      Enter: '=', Backspace: '⌫', Escape: 'C',
      '+': '+', '-': '-', '*': '×', '/': '÷',
      '(': '(', ')': ')', '.': '.',
    }
    if (map[e.key]) { e.preventDefault(); press(map[e.key]); return }
    if (/^[0-9]$/.test(e.key)) { press(e.key); return }
  }

  return (
    <div
      ref={wrapRef}
      tabIndex={0}
      onKeyDown={onKey}
      class="panel p-4 outline-none"
    >
      {/* DEG/RAD toggle */}
      <div class="flex justify-end mb-2">
        <button
          onClick={() => setIsDeg(d => !d)}
          class="text-xs px-3 py-1 rounded-lg border border-white/10 text-gray-400 hover:text-accent hover:border-accent/30 transition-colors"
        >
          {isDeg() ? 'DEG' : 'RAD'}
        </button>
      </div>

      {/* Display */}
      <div class="bg-surface rounded-xl p-4 mb-3 min-h-[80px] flex flex-col justify-end overflow-hidden">
        <div class="text-gray-500 text-sm truncate min-h-[1.25rem]">{expr() || ''}</div>
        <div class="text-white text-3xl font-light truncate">{display()}</div>
      </div>

      {/* History */}
      {history().length > 0 && (
        <div class="bg-surface rounded-xl p-3 mb-3 max-h-28 overflow-y-auto">
          <For each={history()}>
            {entry => (
              <div
                class="flex justify-between text-xs py-0.5 cursor-pointer hover:text-accent transition-colors"
                onClick={() => { setExpr(entry.result); setDisplay(entry.result) }}
              >
                <span class="text-gray-500 truncate mr-2">{entry.expr}</span>
                <span class="text-gray-300 shrink-0">= {entry.result}</span>
              </div>
            )}
          </For>
        </div>
      )}

      {/* Clear / Backspace row */}
      <div class="grid grid-cols-3 gap-2 mb-2">
        <button class="btn-clear col-span-2 h-12 rounded-lg text-sm" onClick={() => press('C')}>Clear</button>
        <button class="btn-clear h-12 rounded-lg text-xl" onClick={() => press('⌫')}>⌫</button>
      </div>

      {/* Button grid */}
      {BUTTONS.map(row => (
        <div class="grid grid-cols-5 gap-2 mb-2">
          {row.map(label => (
            <button class={`${btnClass(label)} rounded-lg`} onClick={() => press(label)}>
              {label}
            </button>
          ))}
        </div>
      ))}
    </div>
  )
}
