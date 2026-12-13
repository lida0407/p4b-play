// Tadek's fitting sketch. The sweater is cut from separate shoulder, hem,
// waist and sleeve measurements. Faces, ears, legs and shoes keep their shape.
function tailorSketch(id,size=0,tone=0){
  const [,shoulders,waist,coat,fur,kind]=FRAMES[id],ink='#402638';
  const shoulder=shoulders+tone*5+size,belly=waist+size*10,hip=waist+4+size*5;
  const sleeve=7+tone*2,hand=Math.max(hip+6,shoulder+7,belly+4),knee=10+size*2;
  const mirrored=draw=>draw+'<g transform="scale(-1 1)">'+draw+'</g>';
  const ears={
    cat:'M7 39 24 24Q28 21 24 49Z',
    fox:'M8 40Q29 11 27 25L24 48Z',
    rabbit:'M4 35Q2 -3 13 3Q24 7 15 38Z',
    deer:'M15 42Q37 20 34 31Q31 44 20 48Z',
    spaniel:'M15 41Q31 22 33 60Q29 76 18 58Z',
    owl:'M11 38 26 29 24 50Z',
    squirrel:'M9 40 14 26 16 31 22 24Q26 26 22 48Z'
  };
  const ear=ears[kind]?' <path d="'+ears[kind]+'"/>':'<circle cx="19" cy="38" r="9"/><circle cx="19" cy="38" r="5" fill="#70404a" stroke="none"/>';
  const detail={
    otter:mirrored('<path d="M14 58l12 -1m-12 4 11 2m-13 0 8 4" stroke-width="1.25" fill="none"/>'),
    beaver:'<path d="M-5 65h10v6H-5zm5 0v6" fill="#fff3cd" stroke-width="1.2"/>',
    deer:mirrored('<path d="M19 48l1 -2m-5-3 1 -2" stroke="#ffe0a6" stroke-width="2.7"/>'),
    squirrel:'<path d="M-19 38Q-17 28 -4 31L4 29 -1 36Q-12 35 -19 38Z" fill="#94452d"/>'
  };
  const face=kind==='owl'?'<ellipse cx="11" cy="52" rx="13" ry="15" fill="#fff3cd"/>':
    '<ellipse cx="6" cy="61" rx="11" ry="8" fill="#ffe5c0" stroke="none"/>';
  const leg=`<path fill="#45405b" d="M0 113 H${hip-2} Q${hip-1} 127 ${knee+7} 152 H${knee-6} L0 125"/>
    <path d="M${knee-7} 147h14l4 4q6 2 4 9H${knee-7}Z" fill="${coat}"/>
    <path d="M${knee-6} 157h20m-16-6h6" stroke="#fff1d2" fill="none"/>`;
  const arm=`<ellipse cx="${hand}" cy="114" rx="7" ry="8" fill="${fur}"/>
    <path fill="${coat}" d="M15 73 Q${shoulder+sleeve} 70 ${hand+sleeve} 108 L${hand-sleeve+1} 112 L12 89Z"/>
    <path fill="#ffd47f" d="M${hand-sleeve} 105l${2*sleeve} -3 1 7 -${2*sleeve} 3Z"/>`;
  const seam=side=>`Q${side*shoulder} 73 ${side*shoulder} 84 C${side*shoulder} 93 ${side*(belly+size*4)} 103 ${side*hip} 118`;
  const sweater=`<path fill="${coat}" d="M0 69 L11 69 ${seam(1)} Q0 125 -${hip} 118
    C-${belly+size*4} 103 -${shoulder} 93 -${shoulder} 84 Q-${shoulder} 73 -11 69Z"/>
    <path d="M-${hip} 113Q0 120 ${hip} 113" stroke="#ffdb8d" stroke-width="3" fill="none"/>
    <path fill="#ffd47f" d="M0 86 3 94 11 97 3 100 0 108 -3 100 -11 97 -3 94Z"/>
    <path fill="#f3a05d" d="M-13 67Q0 73 13 67L14 76Q0 83 -14 76Z"/>`;
  const outline=kind==='fox'?'M-24 47Q-18 25 0 32Q18 25 24 47L31 57L23 58Q0 86 -23 58L-31 57Z':
    'M-25 51Q-25 30 0 31Q25 30 25 51Q28 70 0 72Q-28 70 -25 51Z';
  const eyes=`<ellipse cx="11" cy="51" rx="3.1" ry="4.3" fill="${ink}" stroke="none"/><circle cx="12" cy="49" r="1.25" fill="#fffbee" stroke="none"/>
    <ellipse cx="18" cy="57" rx="4" ry="2" fill="#e58a79" stroke="none"/>`;
  return `<svg class="tailorSketch" aria-hidden="true" viewBox="-65 0 130 168" stroke="${ink}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <ellipse cy="159" rx="40" ry="5" fill="#602f4430" stroke="none"/>
    ${mirrored(leg)}${mirrored(arm)}${sweater}
    <g fill="${fur}">${mirrored(ear)}<path d="${outline}"/></g>
    ${['cat','deer','owl'].includes(kind)?mirrored('<path fill="none" stroke="#603a4266" stroke-width="3" d="M6 34L4 39M15 36L12 40"/>'):''}
    ${mirrored(face+eyes)}
    ${kind==='owl'?'<path fill="#eba554" d="M-4 57H4L0 63Z"/>':
      '<path fill="'+ink+'" d="M-3 58Q0 56 3 58L0 61Z"/><path fill="none" d="M0 61V63Q3 67 6 63M0 63Q-3 67 -6 63"/>'}
    ${detail[kind]||''}
    ${id==='leon'||id==='zofia'?mirrored('<path fill="none" d="M0 50h3m16 0h6"/><circle fill="none" cx="11" cy="51" r="8"/>'):''}
    ${id==='maja'||id==='ola'?'<path fill="#ec7d77" d="m16 39 -8 -5 -1 9 9-2 7 3 2-10Z"/><circle cx="16" cy="40" r="3" fill="#ffdb79"/>':''}
    </svg>`;
}
