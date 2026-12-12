function digital(value){return Math.floor(value/60)+':'+String(value%60).padStart(2,'0')}
function watchFace(value){
 const hand=(ang,len,wide,color)=>'<path d="M0 0V-'+len+'" transform="rotate('+ang+')" stroke-linecap="round" stroke-width="'+wide+'" stroke="'+color+'"/>';
 return '<svg aria-hidden="true" viewBox="-50 -50 100 100"><circle r="47" fill="#fffcf1" stroke="#154d42" stroke-width="5"/>'+
 Array.from({length:12},(_,i)=>'<path d="M0 -37V-42" stroke="#775634" stroke-width="3" transform="rotate('+30*i+')"/>').join('')+
 hand(value/2,23,6,'#163a36')+hand(value*6,33,4,'#c24a1b')+'<circle r="4" fill="#153f37"/></svg>'+digital(value)
}
