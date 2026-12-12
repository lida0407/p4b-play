// Each base64 chunk is inert HTML text until the first request. Release the
// DOM node when the browser takes ownership of that part of the media bank.
function mediaIndex(rows){
  const index=Object.create(null),chunks=[];
  for(const [key,i,start,len] of rows){
    Object.defineProperty(index,key,{enumerable:true,get(){
      if(chunks[i]===undefined){
        const source=document.getElementById('media-'+i);
        chunks[i]=source.textContent;
        source.remove();
      }
      return chunks[i].slice(start,start+len);
    }});
  }
  return index;
}
