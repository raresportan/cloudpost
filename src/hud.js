// Painted enamel miniatures. All lettering remains live at any display scale.
const horn='<path fill="#ad541c" d="M5 19h8l3 11H9z"/><path fill="#ffc352" d="M3 13h8L24 5v22l-13-8H3z"/><path fill="#fff1a3" stroke="none" d="M5 14h6l12-7v5L11 16H5z"/><ellipse cx="24" cy="16" rx="4" ry="11" fill="#ffce65"/><ellipse cx="24" cy="16" rx="2.1" ry="8" fill="#8d431f"/><path d="M10 13v6M13 12v8"/>'
const artwork={
 vista:'<path fill="#e24f2e" d="M16 8V1l9 2-9 2"/><path fill="#ffebae" d="M10 13h12v16H10z"/><path fill="#d74423" d="M8 14l8-10 8 10z"/><path fill="#fffad8" d="M3 18h8v11H3zM21 18h8v11h-8z"/><path fill="#cc3c1b" d="M1 18l6-9 6 9zM19 18l6-9 6 9z"/><path fill="#344b56" d="M14 29v-5a2 2 0 0 1 4 0v5zM15 16h2v3h-2zM6 20h2v3H6zM24 20h2v3h-2z"/><path d="M1 29h30" stroke-width="2.4"/>',
 journal:'<g transform="rotate(-10 16 16)"><path fill="#94321c" d="M5 6q0-3 4-3h18v25H8q-3 0-3-3z"/><path fill="#ffedb9" d="M8 23h18v4H8q-4-2 0-4z"/><path fill="#c44724" d="M9 3h18v20H9z"/><path stroke="#ffcd60" d="M12 6h12v14H12zM6 8h3m-3 9h3"/><path fill="#ffdb75" d="M18 7l1.5 4.5L23 13l-3.5 1-1.5 5-1.5-5-3.5-1 3.5-1.5z"/><path fill="#1e7577" d="M14 25h5v6l-2.5-2-2.5 2z"/></g>',
 sound:horn,
 mute:horn+'<path stroke="#461d0e" stroke-width="6" d="M4 28L28 4"/><path stroke="#ff7151" stroke-width="3" d="M4 28L28 4"/>',
 help:'<path stroke="#fff1b1" stroke-width="4" d="M9 10C10 1 26 3 23 12C21 17 16 15 16 21"/><circle fill="#ffde82" cx="16" cy="27" r="2.8"/>',
 mail:'<path fill="#f3bd68" d="M2 6h28v20H2z"/><path fill="#ffedbb" d="M2 26l14-12 14 12z"/><path fill="#fffbe1" d="M2 6l14 12L30 6z"/><circle fill="#b33219" cx="16" cy="17" r="3"/>',
 home:'<path fill="#ffefbf" d="M5 13h22v16H5z"/><path fill="#cb4321" d="M1 15L16 2l15 13-4 2-11-9-11 9z"/><path fill="#804125" d="M13 29v-8a3 3 0 0 1 6 0v8z"/><path stroke="#45748a" stroke-width="3" d="M9 18v4m14-4v4"/>',
 flag:'<path fill="#ffdf72" d="M5 29V4h3v25z"/><circle fill="#ffed9f" cx="6.5" cy="4" r="2.5"/><path fill="#fff3cd" d="M8 5q6-4 11 0t11 0l-3 7 3 7q-6 4-11 0T8 19z"/><path fill="#e3572c" stroke="none" d="M15 6l1.6 4.2L21 12l-4.4 1.5L15 17l-1.4-4L10 11l3.6-1z"/>',
 hint:'<path fill="#ffd457" d="M11 23C11 18 5 17 6 11a10 10 0 1 1 20 0c1 6-5 8-5 12z"/><path fill="#906345" d="M11 23h10v4l-3 3h-4l-3-3z"/><path stroke="#fffad0" stroke-width="3" d="M10 11q0-5 5-6"/><path d="M16 23v-6l-3-4m3 4 3-4"/>'
}
function hudArt(k){
 return '<svg class="mini" aria-hidden="true" viewBox="0 0 32 32"><g stroke="#4c2413" stroke-width="1.45" stroke-linejoin="round" stroke-linecap="round">'+artwork[k]+'</g></svg>'
}
