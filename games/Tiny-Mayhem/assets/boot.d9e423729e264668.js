'use strict';
function boot(){
 restore();init18();setupWorld();lightBake11();initSecrets();initHouse();initCrew();installShelf18();if(typeof initRex13==="function")initRex13();if(typeof setupBelow12==="function")setupBelow12();if(typeof initWing12==="function")initWing12();if(typeof initTasks12==="function")initTasks12();
 if(story13){
  if(typeof initMystery13==='function')initMystery13();
  if(typeof initGarage13==='function')initGarage13();
  if(typeof initJourney13==='function')initJourney13()
 }
 if(typeof initUI13==='function')initUI13();
 if(typeof initSpeed13==='function'&&race13)initSpeed13();
 if(tour31){visit31=makeVisit31();visit31.begin()}else resumePoint13();updateGear();updateAudio();
 if(!waiting18)step(.001);cameraStep(0,true);uiStep();if(underMode)deepFrame8(dt);else{scenery(dt);houseDraw(time,dt)}contact();renderer.render(scene,camera);
 $('loading').hidden=true;$('hud').hidden=false;gameReady13=true;
 window.snapshot13=save;save();host13?.ready(ticket13);
 playing13=!host13;window.go13=()=>{playing13=true;if(parent!==window&&parent.tmMenu?.unlocked())audioInit();lastFrame=performance.now();canvas.focus({preventScroll:true})};
 lastFrame=performance.now();requestAnimationFrame(frame)
}
// Paint the title art before generating the rooms. Let play start as soon as the house is ready.
if(host13)$('poster').src=parent.document.getElementById('cover').currentSrc||parent.document.getElementById('cover').src;else $('poster').src='cover-landscape.c92f6609279aaa29.webp';const titleArt=$('poster');$('loading').firstElementChild.src=titleArt.src;
function startHouse(){requestAnimationFrame(()=>requestAnimationFrame(boot))}
if(titleArt.decode)titleArt.decode().then(startHouse,startHouse);else startHouse()


window.tinyScriptsReady=true;
