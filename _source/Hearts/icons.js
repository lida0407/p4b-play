const shapes={
  storefront:'<path d="M4 10v11h16V10M2 9l2-6h16l2 6a2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 1-5 0ZM7 9l1-6m4 6V3m5 6-1-6M9 21v-6h6v6"/>',
  speak:'<rect x="8" y="2" width="8" height="13" rx="4"/><path d="M5 10v1a7 7 0 0 0 14 0v-1M12 18v4m-4 0h8"/>',
  pack:'<path d="M9 5V3.5a3 2 0 0 1 6 0V5M4 19V10a8 6 0 0 1 16 0v9q0 3-3 3H7q-3 0-3-3ZM4 12h16M8 16h8v6H8zM10 8h4"/>',
  house:'<path d="M2.5 11 12 3l9.5 8M5 9.5V21h5v-6h4v6h5V9.5"/>',
  cup:'<path d="M3 9h14v4a7 7 0 0 1-14 0zm14 0h1.7a3 3 0 0 1 0 6h-2M3 21h16M8 6q-2-2 0-4m5 4q-2-2 0-4"/>',
  phone:'<rect x="5.5" y="2" width="13" height="20" rx="3"/><path d="M10 5h4m-3 14h2"/>',
  briefcase:'<rect x="2.5" y="6.8" width="19" height="14" rx="2.4"/><path d="M8.2 6.7V4.8c0-1 .6-1.6 1.6-1.6h4.4c1 0 1.6.6 1.6 1.6v1.9M3 11q9 5 18 0m-9 1.5v3"/>',
  sound:'<path d="M3 9h4l5-4v14l-5-4H3zM16 8q4 4 0 8m3-11q7 7 0 14"/>',
  muted:'<path d="M3 9h4l5-4v14l-5-4H3zM16 9l6 6m-6 0 6-6"/>',
  arrow:'<path d="M3 12h17m-7-7 7 7-7 7"/>',
  next:'<path d="m9 5 7 7-7 7"/>',
  back:'<path d="m15 5-7 7 7 7"/>',
  redo:'<path d="M4 10a8.6 8.6 0 1 1 1 7M4 4v6h6"/>',
  close:'<path d="m5 5 14 14m-14 0L19 5"/>',
  heart:'<path d="M12 21C9 18 2 14 2 8.5a5.4 5.4 0 0 1 10-2.8 5.4 5.4 0 0 1 10 2.8C22 14 15 18 12 21Z"/>',
  sparkle:'<path d="M12 0C11 9 9 11 2 12c7 1 9 3 10 12 1-9 3-11 10-12C15 11 13 9 12 0Z" fill="currentColor" stroke="none"/>',
  pin:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/>',
  coat:'<path d="M9.5 6a2.5 2.5 0 1 1 4 2L12 9.5v1L2 17a1.2 1.2 0 0 0 1 2h18a1.2 1.2 0 0 0 1-2l-10-6.5"/>',
  book:'<path d="M12 6q-4-3-10-1v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14"/>',
  people:'<circle cx="9" cy="7" r="4"/><path d="M2 21v-2a7 6 0 0 1 14 0v2M16 3a4 4 0 0 1 0 8m2 3q4 1 4 7"/>',
  gear:'<circle cx="12" cy="12" r="3.3"/><path d="M10 2h4l.7 2.3 2 .9 2.2-1.1 2.7 3.3-1.5 2 .5 2.2 2 1.3-1.2 4-2.6.1-1.5 1.6-.1 2.6-4 1.1-1.4-2-2-.4-2.2 1.4-3.1-2.8 1.1-2.3-.9-2-2.5-.5V9.6l2.5-.6 1-2L4.6 5l3-2.8 2.1 1.4Z" transform="rotate(5 12 12)"/>',
  help:'<path d="M7.5 8a4.6 4.2 0 1 1 7 3.6Q12 13 12 15"/><circle cx="12" cy="19.5" r=".65" fill="currentColor"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18m-13 5h1m4 0h3"/>',
  check:'<path d="m4 12 5 5L20 6"/>',
  lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/>',
  gift:'<rect x="2" y="8" width="20" height="4" rx="1"/><path d="M4 12v9h16v-9M12 8v13M12 8C1 8 5 0 9 4zM12 8C23 8 19 0 15 4z"/>',
  light:'<path d="M9 17c0-3-4-4-4-9a7 7 0 0 1 14 0c0 5-4 6-4 9zm1 4h4"/>',
  sun:'<circle cx="12" cy="12" r="5"/><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4"/>',
  moon:'<path d="M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12z"/>',
  music:'<path d="M9 18V5l12-3v13M9 9l12-3"/><ellipse cx="6" cy="18" rx="3" ry="2.5"/><ellipse cx="18" cy="15" rx="3" ry="2.5"/>',
  camera:'<path d="M3 7h4l2-3h6l2 3h4q1 0 1 2v10q0 1-1 1H3q-1 0-1-1V9q0-2 1-2Z"/><circle cx="12" cy="13" r="4"/>',
  map:'<path d="m2 5 7-2 6 2 7-2v16l-7 2-6-2-7 2zM9 3v16m6-14v16"/>',
  honey:'<rect x="5" y="7" width="14" height="15" rx="4"/><path d="M6 3h12v4H6zm-1 9h14M5 17h14"/>',
  pen:'<path d="m4 20 2-7L17 2l5 5-11 11zM14 5l5 5M6 13l5 5"/>',
  leaf:'<path d="M20 3C11 5 3 3 4 14s18 7 16-11ZM2 22l13-13"/>',
  male:'<circle cx="9.5" cy="14.5" r="7"/><path d="M15 9l6-6m-7 0h7v7"/>',
  female:'<circle cx="12" cy="8" r="6.5"/><path d="M12 15v7m-4-3h8"/>',
  slow:'<path d="M2 17a8 8 0 0 1 16 0H2zm16-4q4-6 5 0-1 4-5 4M6 17l-1 3m9-3 1 3"/>'
};
function icon(k,cl=''){
  return '<svg class="icon '+cl+'" aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+shapes[k]+'</svg>';
}
function signature(){
  return `<div class="signature" aria-label="Hearts in Warsaw"><svg aria-hidden="true" width="66" height="60" viewBox="0 0 66 60"><path fill="#fc888e" stroke="#ffe0ad" stroke-width="2.4" d="M30 54C22 47 1 36 2 20 3 5 21 3 30 16 41-1 60 8 58 23 57 37 39 47 30 54Z"/><g fill="#fff2d6" transform="rotate(-12 30 30)"><ellipse cx="20" cy="29" rx="3" ry="4" transform="rotate(-20 20 29)"/><ellipse cx="26" cy="23" rx="3" ry="4.3"/><ellipse cx="34" cy="23" rx="3" ry="4.3"/><ellipse cx="40" cy="29" rx="3" ry="4" transform="rotate(20 40 29)"/><path d="M22 37Q30 21 38 37C40 45 33 41 30 41S19 45 22 37Z"/></g><path fill="#ffe5ab" d="M55 0Q56 9 64 10 56 10 55 20 54 11 46 10 54 9 55 0M6 38Q7 44 12 45 7 46 6 52 5 46 0 45 5 44 6 38"/></svg><span>Hearts <i>in</i> Warsaw</span></div>`;
}
