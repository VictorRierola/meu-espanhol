// Estilos só desta seção: tudo começa por .ex- para não tocar no resto do app.
export const CSS = `
.ex-intro { display: grid; gap: 1.6rem; }
.ex-paths { display: grid; gap: .6rem; }
.ex-paths a { display: grid; gap: .1rem; padding: .85rem 1.1rem; border-radius: 12px; background: var(--wash); min-height: 2.75rem; }
.ex-paths a:hover { box-shadow: inset 0 0 0 2px var(--cobalt); }
@media (min-width: 640px) { .ex-paths a { grid-template-columns: 1fr 1.2fr; column-gap: 1.5rem; align-items: center; } }
.ex-levels { display: grid; grid-template-columns: repeat(3, 1fr); gap: .5rem; }
@media (min-width: 640px) { .ex-levels { grid-template-columns: repeat(6, 1fr); } }
.ex-levels a { display: grid; place-items: center; min-height: 4rem; border-radius: 12px; background: var(--surface); border: 2px solid var(--line); font-weight: 700; font-size: 1.35rem; }
.ex-levels a:hover { border-color: var(--cobalt); }
.ex-scroll { overflow-x: auto; }
.ex-table { width: 100%; border-collapse: collapse; }
.ex-table th, .ex-table td { text-align: left; vertical-align: top; padding: .55rem .9rem .55rem 0; border-bottom: 1px solid var(--line); }
.ex-table thead th { color: var(--soft); font-weight: 600; }
.ex-table tbody th { font-weight: 600; }
.ex-table .num { font-variant-numeric: tabular-nums; white-space: nowrap; }
@media (max-width: 639px) {
  .ex-stack thead { display: none; }
  .ex-stack tr { display: block; padding: .6rem 0; border-bottom: 1px solid var(--line); }
  .ex-stack th, .ex-stack td { display: block; border: 0; padding: .05rem 0; }
  .ex-stack td[data-l]::before { content: attr(data-l) ": "; color: var(--soft); }
}
.ex-src { color: var(--soft); margin-top: .7rem; }
.ex-src a { color: var(--cobalt); text-decoration: underline; text-underline-offset: .2em; }
.ex-acc { border-bottom: 1px solid var(--line); }
.ex-acc > summary { display: flex; align-items: center; gap: .6rem; min-height: 3rem; padding: .6rem 0; cursor: pointer; list-style: none; font-weight: 600; }
.ex-acc > summary::-webkit-details-marker { display: none; }
.ex-acc > summary::before { content: ""; flex: none; width: .5rem; height: .5rem; margin: 0 .25rem; border: solid var(--cobalt); border-width: 0 2px 2px 0; transform: rotate(-45deg); transition: transform .15s; }
.ex-acc[open] > summary::before { transform: rotate(45deg); }
.ex-acc > summary .tag { margin-left: auto; }
.ex-acc > div { padding: 0 0 1.2rem 1.6rem; }
@media (max-width: 639px) { .ex-acc > div { padding-left: 0; } }
.ex-dl { display: grid; gap: .15rem 1.2rem; }
.ex-dl dt { color: var(--soft); } .ex-dl dd { margin-bottom: .5rem; }
@media (min-width: 640px) { .ex-dl { grid-template-columns: 11rem 1fr; } }
.ex-block { border: 0; padding: 0; margin: 0 0 2.2rem; min-width: 0; }
.ex-block > legend, .ex-q { font-size: 1.2rem; font-weight: 600; line-height: 1.35; padding: 0; margin-bottom: .7rem; }
.ex-block .opt { cursor: pointer; }
.ex-block .opt input { flex: none; width: 1.15rem; height: 1.15rem; accent-color: var(--cobalt); }
.ex-block .opt:has(:focus-visible) { outline: 3px solid var(--cobalt); outline-offset: 2px; }
.ex-opts { display: grid; gap: .5rem; }
.ex-tf { grid-template-columns: 1fr 1fr; max-width: 26rem; }
.ex-text { font: 400 1.3rem/2.3 var(--es); max-width: 62ch; }
.ex-in { font: 500 1.2rem/1.2 var(--es); color: var(--ink); background: var(--surface); border: 2px solid var(--line); border-radius: 9px; min-height: 2.4rem; padding: .15rem .5rem; max-width: 100%; vertical-align: middle; }
.ex-in:focus { outline: none; border-color: var(--cobalt); }
.ex-in.right { border-color: var(--ok); background: var(--ok-wash); opacity: 1; } .ex-in.wrong { border-color: var(--no); background: var(--no-wash); opacity: 1; }
.ex-in:disabled { color: var(--ink); }
.ex-match { display: grid; gap: .4rem; padding: .8rem 0; border-bottom: 1px solid var(--line); }
@media (min-width: 760px) { .ex-match { grid-template-columns: 1fr 1fr; gap: 1.2rem; align-items: center; } }
.ex-match .ex-in { width: 100%; min-height: 2.9rem; }
.ex-order { display: grid; gap: .5rem; }
.ex-order li { display: flex; align-items: center; gap: .3rem; padding: .35rem .35rem .35rem .9rem; border-radius: 12px; background: var(--surface); border: 2px solid var(--line); }
.ex-order li.right { border-color: var(--ok); background: var(--ok-wash); } .ex-order li.wrong { border-color: var(--no); background: var(--no-wash); }
.ex-order p { flex: 1; }
.ex-order .say:disabled { color: var(--soft); opacity: .45; }
.ex-why { display: grid; gap: .45rem; margin-top: .9rem; padding-left: 1rem; box-shadow: inset 3px 0 var(--line); }
.ex-why b { font-weight: 700; } .ex-why .ok { color: var(--ok); } .ex-why .no { color: var(--no); }
.ex-end { position: relative; }
.ex-clock { font-variant-numeric: tabular-nums; font-weight: 700; font-size: 1.6rem; line-height: 1; }
.ex-bar { position: sticky; top: 0; z-index: 6; display: flex; align-items: center; justify-content: space-between; gap: 1rem; flex-wrap: wrap; background: var(--page); border-bottom: 1px solid var(--line); padding: .6rem 0; margin-bottom: 1.6rem; }
.ex-area { min-height: 16rem; font: 400 1.25rem/1.6 var(--es); resize: vertical; display: block; }
.ex-data { display: grid; gap: .5rem; }
.ex-data div { display: grid; grid-template-columns: minmax(0, 8.5rem) 1fr 3rem; align-items: center; gap: .7rem; }
.ex-data i { display: block; height: .85rem; border-radius: 0 4px 4px 0; background: var(--cobalt); }
.ex-scene { width: 100%; max-width: 34rem; height: auto; border-radius: 14px; border: 1px solid var(--line); display: block; }
.ex-verbs { columns: 9.5rem; column-gap: 1.2rem; }
.ex-verbs li { break-inside: avoid; }
.ex-verbs a { display: flex; align-items: center; justify-content: space-between; gap: .5rem; min-height: 2.75rem; border-bottom: 1px solid var(--line); font-weight: 600; }
.ex-verbs a:hover { color: var(--cobalt); }
.ex-tense { display: grid; gap: 1.6rem 2.2rem; }
@media (min-width: 640px) { .ex-tense { grid-template-columns: 1fr 1fr; } }
.ex-tense table { width: 100%; border-collapse: collapse; } .ex-tense th { text-align: left; font-weight: 400; color: var(--soft); width: 45%; padding: .2rem .5rem .2rem 0; } .ex-tense td { padding: .2rem 0; } .ex-tense tr { border-top: 1px solid var(--line); }
.ex-today { margin-top: 1.25rem; display: grid; gap: 1rem; }
@media (min-width: 900px) { .ex-today { grid-template-columns: 1fr 1.25fr; align-items: center; gap: 2rem; } }
.ex-today ul { display: grid; grid-template-columns: 1fr 1fr; gap: .5rem; }
.ex-today li a { display: flex; align-items: center; justify-content: center; min-height: 2.9rem; padding: .4rem .6rem; border-radius: 10px; background: var(--wash); color: var(--cobalt-deep); font-weight: 700; }
.ex-today li a:hover { box-shadow: inset 0 0 0 2px var(--cobalt); }
.ex-door { margin-top: 3rem; padding-top: 1.4rem; border-top: 1px solid var(--line); }
.ex-rate { display: flex; flex-wrap: wrap; gap: .4rem; }
.ex-rate label { display: inline-flex; align-items: center; gap: .45rem; min-height: 2.75rem; padding: .3rem .8rem; border-radius: 10px; border: 2px solid var(--line); background: var(--surface); cursor: pointer; }
.ex-rate label:has(:checked) { border-color: var(--cobalt); background: var(--wash); }
.ex-rate label:has(:focus-visible) { outline: 3px solid var(--cobalt); outline-offset: 2px; }
.ex-rate input { accent-color: var(--cobalt); }
`;
