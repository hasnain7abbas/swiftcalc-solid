import { createSignal, For, onMount } from 'solid-js'
import functionPlot from 'function-plot'

const COLORS = ['#00d4ff', '#ff6b35', '#00e676', '#ff4081', '#ffd600', '#e040fb']

export default function Plotter() {
  const [equations, setEquations] = createSignal(['sin(x)', 'x^2/10'])
  const [errors, setErrors] = createSignal<string[]>([])
  let containerRef!: HTMLDivElement

  function plot() {
    const errs: string[] = equations().map(() => '')
    const data = equations()
      .map((fn, i) => {
        try {
          return { fn, color: COLORS[i % COLORS.length], graphType: 'polyline' as const }
        } catch (e: any) {
          errs[i] = e.message
          return null
        }
      })
      .filter(Boolean) as any[]

    setErrors(errs)
    if (!data.length) return

    try {
      functionPlot({
        target: containerRef,
        width: containerRef.clientWidth,
        height: 320,
        grid: true,
        data,
        tip: { xLine: true, yLine: true },
      })
    } catch (e: any) {
      console.error(e)
    }
  }

  onMount(() => {
    // slight delay to let DOM settle
    setTimeout(plot, 50)
  })

  return (
    <div class="panel p-4">
      <h2 class="text-sm font-medium text-gray-400 uppercase tracking-widest mb-3">Function Plotter</h2>

      {/* Equations */}
      <div class="space-y-2 mb-3">
        <For each={equations()}>
          {(eq, i) => (
            <div class="flex items-center gap-2">
              <div
                class="w-3 h-3 rounded-full shrink-0"
                style={{ background: COLORS[i() % COLORS.length] }}
              />
              <div class="flex-1 relative">
                <span class="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm">f{i() > 0 ? String.fromCharCode(103 + i() - 1) : ''}(x) =</span>
                <input
                  type="text"
                  value={eq}
                  onInput={e => {
                    const arr = [...equations()]
                    arr[i()] = (e.target as HTMLInputElement).value
                    setEquations(arr)
                  }}
                  class="w-full bg-surface rounded-lg border border-white/10 pl-20 pr-3 py-2.5 text-sm text-white focus:outline-none focus:border-accent/50 transition-colors"
                  placeholder="e.g. sin(x)"
                />
              </div>
              {equations().length > 1 && (
                <button
                  onClick={() => setEquations(eqs => eqs.filter((_, j) => j !== i()))}
                  class="text-gray-600 hover:text-warn transition-colors text-lg leading-none"
                >×</button>
              )}
              {errors()[i()] && <span class="text-warn text-xs">{errors()[i()]}</span>}
            </div>
          )}
        </For>
      </div>

      {/* Controls */}
      <div class="flex gap-2 mb-4">
        <button
          onClick={() => setEquations(eqs => [...eqs, ''])}
          disabled={equations().length >= 6}
          class="flex-1 py-2 rounded-lg border border-white/10 text-gray-400 hover:text-white hover:border-white/20 text-sm transition-colors disabled:opacity-30"
        >
          + Add equation
        </button>
        <button
          onClick={plot}
          class="flex-1 py-2 rounded-lg bg-accent/20 hover:bg-accent/30 text-accent border border-accent/30 text-sm font-medium transition-colors"
        >
          ▶ Plot
        </button>
      </div>

      {/* Plot area */}
      <div
        ref={containerRef}
        class="w-full rounded-xl overflow-hidden bg-surface"
        style={{ 'min-height': '320px' }}
      />
    </div>
  )
}
