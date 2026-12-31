
window.onerror=function(m,url,line,_,e){if(parent!==window&&parent.TM13&&document.getElementById('loading')?.hidden===false){parent.TM13.fail(String(m));return}let el=document.getElementById('err');el.hidden=false;el.textContent='Tiny Mayhem needs a browser with WebGL. Try opening this page in Chrome, Edge, Firefox or Safari. '+m+' ('+line+')'}

window.addEventListener('error',e=>{
 if(e.target?.tagName==='SCRIPT'||e.target?.rel==='stylesheet'){
   if(window!==parent && parent.TM13)parent.TM13.fail('A game file did not load. Check your connection and reload the page.');
 }
}, true);
