// Estilos só desta seção: tudo começa por .rt- para não tocar no resto do app.
export const CSS = `
.rt-home { margin-top: 1.25rem; display: grid; gap: 1.3rem; }
.rt-now { display: grid; gap: 1rem; }
@media (min-width: 760px) { .rt-now { grid-template-columns: 1fr auto; align-items: center; gap: 2rem; } }
.rt-levels { display: grid; grid-template-columns: repeat(3, 1fr); gap: .5rem; }
@media (min-width: 640px) { .rt-levels { grid-template-columns: repeat(6, 1fr); } }
.rt-levels a { display: grid; gap: .15rem; justify-items: center; padding: .6rem .7rem .7rem; border-radius: 12px; border: 2px solid var(--line); background: var(--surface); }
.rt-levels a:hover, .rt-levels a[aria-current] { border-color: var(--cobalt); }
.rt-levels a[aria-current] { background: var(--wash); }
.rt-levels b { font-size: 1.3rem; line-height: 1.2; }
.rt-levels .meter { width: 100%; margin-top: .25rem; }
.rt-steps { display: grid; gap: .1rem 1.6rem; margin-bottom: 1.8rem; }
@media (min-width: 640px) { .rt-steps { grid-auto-flow: column; justify-content: start; } }
.rt-steps li { display: flex; align-items: center; gap: .6rem; min-height: 2.75rem; }
.rt-steps button { min-height: 2.75rem; }
.rt-words { display: grid; gap: 0 2rem; }
@media (min-width: 760px) { .rt-words { grid-template-columns: 1fr 1fr; } }
.rt-words li { display: flex; align-items: flex-start; gap: .3rem; padding: .5rem 0; border-bottom: 1px solid var(--line); }
.rt-words li > span { padding-top: .45rem; min-width: 0; }
.rt-chips { display: flex; flex-wrap: wrap; gap: .5rem; }
.rt-chips a { display: inline-flex; align-items: center; min-height: 2.75rem; padding: .3rem 1rem; border-radius: 10px; background: var(--wash); color: var(--cobalt-deep); font-weight: 700; }
.rt-chips a:hover { box-shadow: inset 0 0 0 2px var(--cobalt); }
.rt-n { flex: none; min-width: 1.6rem; color: var(--soft); font-variant-numeric: tabular-nums; }
`;
