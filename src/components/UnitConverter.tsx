import { createSignal, createMemo, For } from 'solid-js'

interface Unit { label: string; toBase: (v: number) => number; fromBase: (v: number) => number }
interface Category { name: string; units: Unit[] }

const CATEGORIES: Category[] = [
  {
    name: 'Length', units: [
      { label: 'Meter (m)',       toBase: v => v,         fromBase: v => v },
      { label: 'Kilometer (km)',  toBase: v => v*1e3,     fromBase: v => v/1e3 },
      { label: 'Centimeter (cm)', toBase: v => v/1e2,     fromBase: v => v*1e2 },
      { label: 'Millimeter (mm)', toBase: v => v/1e3,     fromBase: v => v*1e3 },
      { label: 'Mile (mi)',       toBase: v => v*1609.34, fromBase: v => v/1609.34 },
      { label: 'Yard (yd)',       toBase: v => v*0.9144,  fromBase: v => v/0.9144 },
      { label: 'Foot (ft)',       toBase: v => v*0.3048,  fromBase: v => v/0.3048 },
      { label: 'Inch (in)',       toBase: v => v*0.0254,  fromBase: v => v/0.0254 },
      { label: 'Nanometer (nm)',  toBase: v => v/1e9,     fromBase: v => v*1e9 },
    ],
  },
  {
    name: 'Mass', units: [
      { label: 'Kilogram (kg)',  toBase: v => v,           fromBase: v => v },
      { label: 'Gram (g)',       toBase: v => v/1e3,       fromBase: v => v*1e3 },
      { label: 'Milligram (mg)', toBase: v => v/1e6,       fromBase: v => v*1e6 },
      { label: 'Tonne (t)',      toBase: v => v*1e3,       fromBase: v => v/1e3 },
      { label: 'Pound (lb)',     toBase: v => v*0.453592,  fromBase: v => v/0.453592 },
      { label: 'Ounce (oz)',     toBase: v => v*0.0283495, fromBase: v => v/0.0283495 },
      { label: 'Stone (st)',     toBase: v => v*6.35029,   fromBase: v => v/6.35029 },
    ],
  },
  {
    name: 'Temperature', units: [
      { label: 'Celsius (°C)',    toBase: v => v,               fromBase: v => v },
      { label: 'Fahrenheit (°F)', toBase: v => (v-32)*5/9,      fromBase: v => v*9/5+32 },
      { label: 'Kelvin (K)',      toBase: v => v-273.15,        fromBase: v => v+273.15 },
      { label: 'Rankine (°R)',    toBase: v => (v-491.67)*5/9,  fromBase: v => v*9/5+491.67 },
    ],
  },
  {
    name: 'Energy', units: [
      { label: 'Joule (J)',        toBase: v => v,           fromBase: v => v },
      { label: 'Kilojoule (kJ)',   toBase: v => v*1e3,       fromBase: v => v/1e3 },
      { label: 'Calorie (cal)',    toBase: v => v*4.184,     fromBase: v => v/4.184 },
      { label: 'kcal',             toBase: v => v*4184,      fromBase: v => v/4184 },
      { label: 'Watt-hour (Wh)',   toBase: v => v*3600,      fromBase: v => v/3600 },
      { label: 'kWh',              toBase: v => v*3.6e6,     fromBase: v => v/3.6e6 },
      { label: 'eV',               toBase: v => v*1.602e-19, fromBase: v => v/1.602e-19 },
      { label: 'BTU',              toBase: v => v*1055.06,   fromBase: v => v/1055.06 },
    ],
  },
  {
    name: 'Pressure', units: [
      { label: 'Pascal (Pa)',  toBase: v => v,        fromBase: v => v },
      { label: 'kPa',          toBase: v => v*1e3,    fromBase: v => v/1e3 },
      { label: 'MPa',          toBase: v => v*1e6,    fromBase: v => v/1e6 },
      { label: 'Bar',          toBase: v => v*1e5,    fromBase: v => v/1e5 },
      { label: 'atm',          toBase: v => v*101325, fromBase: v => v/101325 },
      { label: 'PSI',          toBase: v => v*6894.76,fromBase: v => v/6894.76 },
      { label: 'mmHg (Torr)',  toBase: v => v*133.322,fromBase: v => v/133.322 },
    ],
  },
  {
    name: 'Force', units: [
      { label: 'Newton (N)',        toBase: v => v,         fromBase: v => v },
      { label: 'Kilonewton (kN)',   toBase: v => v*1e3,     fromBase: v => v/1e3 },
      { label: 'Dyne',              toBase: v => v*1e-5,    fromBase: v => v*1e5 },
      { label: 'Pound-force (lbf)', toBase: v => v*4.44822, fromBase: v => v/4.44822 },
      { label: 'kgf',               toBase: v => v*9.80665, fromBase: v => v/9.80665 },
    ],
  },
  {
    name: 'Volume', units: [
      { label: 'Liter (L)',        toBase: v => v,           fromBase: v => v },
      { label: 'Milliliter (mL)',  toBase: v => v/1e3,       fromBase: v => v*1e3 },
      { label: 'Cubic meter (m³)', toBase: v => v*1e3,       fromBase: v => v/1e3 },
      { label: 'Cubic cm (cm³)',   toBase: v => v/1e3,       fromBase: v => v*1e3 },
      { label: 'US Gallon',        toBase: v => v*3.78541,   fromBase: v => v/3.78541 },
      { label: 'US Fluid Oz',      toBase: v => v*0.0295735, fromBase: v => v/0.0295735 },
      { label: 'UK Pint',          toBase: v => v*0.568261,  fromBase: v => v/0.568261 },
    ],
  },
  {
    name: 'Time', units: [
      { label: 'Second (s)',  toBase: v => v,          fromBase: v => v },
      { label: 'Millisecond', toBase: v => v/1e3,      fromBase: v => v*1e3 },
      { label: 'Microsecond', toBase: v => v/1e6,      fromBase: v => v*1e6 },
      { label: 'Minute',      toBase: v => v*60,       fromBase: v => v/60 },
      { label: 'Hour',        toBase: v => v*3600,     fromBase: v => v/3600 },
      { label: 'Day',         toBase: v => v*86400,    fromBase: v => v/86400 },
      { label: 'Week',        toBase: v => v*604800,   fromBase: v => v/604800 },
      { label: 'Year',        toBase: v => v*31536000, fromBase: v => v/31536000 },
    ],
  },
]

export default function UnitConverter() {
  const [catIdx, setCatIdx] = createSignal(0)
  const [fromIdx, setFromIdx] = createSignal(0)
  const [toIdx, setToIdx] = createSignal(1)
  const [input, setInput] = createSignal('1')

  const category = createMemo(() => CATEGORIES[catIdx()])
  const result = createMemo(() => {
    const val = parseFloat(input())
    if (isNaN(val)) return '—'
    const cat = category()
    const base = cat.units[fromIdx()].toBase(val)
    const out = cat.units[toIdx()].fromBase(base)
    if (!isFinite(out)) return '—'
    return +out.toPrecision(10) + ''
  })

  function swapUnits() {
    const tmp = fromIdx()
    setFromIdx(toIdx())
    setToIdx(tmp)
  }

  const selClass = "w-full bg-surface rounded-lg border border-white/10 px-3 py-2.5 text-sm text-white focus:outline-none focus:border-accent/50 transition-colors"

  return (
    <div class="panel p-4">
      <h2 class="text-sm font-medium text-gray-400 uppercase tracking-widest mb-4">Unit Converter</h2>

      {/* Category selector */}
      <div class="mb-4">
        <label class="text-xs text-gray-500 mb-1.5 block">Category</label>
        <div class="flex flex-wrap gap-2">
          <For each={CATEGORIES}>
            {(cat, i) => (
              <button
                onClick={() => { setCatIdx(i()); setFromIdx(0); setToIdx(1) }}
                class={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${catIdx() === i() ? 'bg-accent/20 text-accent border border-accent/30' : 'bg-surface text-gray-500 border border-white/10 hover:text-gray-300'}`}
              >
                {cat.name}
              </button>
            )}
          </For>
        </div>
      </div>

      {/* From */}
      <div class="mb-3">
        <label class="text-xs text-gray-500 mb-1.5 block">From</label>
        <select class={selClass} value={fromIdx()} onChange={e => setFromIdx(+(e.target as HTMLSelectElement).value)}>
          <For each={category().units}>
            {(u, i) => <option value={i()}>{u.label}</option>}
          </For>
        </select>
      </div>

      {/* Input */}
      <div class="mb-3">
        <input
          type="number"
          value={input()}
          onInput={e => setInput((e.target as HTMLInputElement).value)}
          class="w-full bg-surface rounded-lg border border-white/10 px-3 py-2.5 text-sm text-white focus:outline-none focus:border-accent/50 transition-colors"
          placeholder="Enter value"
        />
      </div>

      {/* Swap button */}
      <div class="flex justify-center mb-3">
        <button
          onClick={swapUnits}
          class="w-10 h-10 rounded-full bg-surface-100 hover:bg-surface-200 border border-white/10 text-accent flex items-center justify-center transition-all hover:rotate-180 duration-300"
        >
          ⇅
        </button>
      </div>

      {/* To */}
      <div class="mb-4">
        <label class="text-xs text-gray-500 mb-1.5 block">To</label>
        <select class={selClass} value={toIdx()} onChange={e => setToIdx(+(e.target as HTMLSelectElement).value)}>
          <For each={category().units}>
            {(u, i) => <option value={i()}>{u.label}</option>}
          </For>
        </select>
      </div>

      {/* Result */}
      <div class="bg-surface rounded-xl p-4 border border-accent/20">
        <div class="text-xs text-gray-500 mb-1">{input()} {category().units[fromIdx()]?.label} =</div>
        <div class="text-2xl font-light text-accent">{result()}</div>
        <div class="text-sm text-gray-400 mt-0.5">{category().units[toIdx()]?.label}</div>
      </div>
    </div>
  )
}
