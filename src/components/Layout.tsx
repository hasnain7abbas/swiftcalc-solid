import { createSignal, Show } from 'solid-js'
import Calculator from './Calculator'
import Plotter from './Plotter'
import UnitConverter from './UnitConverter'

type Tab = 'calc' | 'plot' | 'unit'

export default function Layout() {
  const [tab, setTab] = createSignal<Tab>('calc')

  return (
    <div class="min-h-screen bg-surface flex flex-col items-center py-8 px-4">
      {/* Header */}
      <div class="mb-6 text-center">
        <div class="flex items-center gap-3 justify-center mb-1">
          <span class="text-3xl">🧮</span>
          <h1 class="text-2xl font-bold text-white tracking-tight">
            Swift<span class="text-accent">Calc</span>
            <span class="text-gray-500 text-lg font-normal ml-1">· Solid</span>
          </h1>
        </div>
        <p class="text-gray-500 text-xs tracking-widest uppercase">STEM Calculator Suite</p>
      </div>

      {/* Tabs */}
      <div class="flex gap-2 mb-6 p-1 bg-surface-50 rounded-2xl border border-white/5">
        {([
          { id: 'calc', label: '🧮 Calculator' },
          { id: 'plot', label: '📈 Plotter' },
          { id: 'unit', label: '🔄 Converter' },
        ] as { id: Tab; label: string }[]).map(t => (
          <button
            class={`tab-btn ${tab() === t.id ? 'tab-active' : 'tab-inactive'}`}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Panel */}
      <div class="w-full max-w-md">
        <Show when={tab() === 'calc'}><Calculator /></Show>
        <Show when={tab() === 'plot'}><Plotter /></Show>
        <Show when={tab() === 'unit'}><UnitConverter /></Show>
      </div>
    </div>
  )
}
