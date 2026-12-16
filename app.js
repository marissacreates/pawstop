const $=id=>document.getElementById(id);let user=null,map=null,layer=null,userMarker=null;const center=[34.090,-118.370];let reports=[];try{reports=JSON.parse(localStorage.getItem('pawstop-reports')||'[]')}catch(e){};
if(window.L){map=L.map('map').setView(center,13);L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'}).addTo(map);layer=L.layerGroup().addTo(map);map.on('click',e=>{$('lat').value=e.latlng.lat.toFixed(6);$('lng').value=e.latlng.lng.toFixed(6);$('reportstatus').textContent='Coordinates selected on map.'})}else{$('map').textContent='Map unavailable. Check your internet connection.'}
function distance(a,b){const r=Math.PI/180,d=(b.lat-a.lat)*r,l=(b.lng-a.lng)*r;const h=Math.sin(d/2)**2+Math.cos(a.lat*r)*Math.cos(b.lat*r)*Math.sin(l/2)**2;return 3958.76*2*Math.asin(Math.sqrt(Math.min(1,h)))}
function visible(){let f=$('filter').value;return stations.filter(s=>f==='all'||(f==='both'?s.bags&&s.bin:s[f])).sort((a,b)=>user?distance(user,a)-distance(user,b):0)}
function detail(s){let div=document.createElement('div');let p=document.createElement('p');p.textContent=s.name+(s.demo?' (fictional)':'')+' — '+[s.bags?'Bags':'',s.bin?'Bin':''].filter(Boolean).join(' + ')+(user?' · '+distance(user,s).toFixed(2)+' mi straight-line':'');div.append(p);if(s.binStatus){let n=document.createElement('p');n.textContent='Waste bin: '+s.binStatus+'; '+(s.bagStatus||'bag stock unconfirmed.');div.append(n)}if(s.photo){let a=document.createElement('a');a.href=s.photo;a.textContent='View station photo';a.addEventListener('click',e=>{e.preventDefault();openPhoto(s,a)});let img=document.createElement('img');img.src=s.photo;img.alt='Photo of '+s.name;img.loading='lazy';img.style.cssText='display:block;width:100%;max-width:220px;max-height:200px;object-fit:contain;border-radius:8px;margin:8px 0';a.textContent='';a.append(img);a.setAttribute('aria-label','View full station photo');div.append(a,document.createElement('br'))}if(!s.demo){const dest=encodeURIComponent(s.lat+','+s.lng);const links=[['Google Maps','https://www.google.com/maps/dir/?api=1&destination='+dest+'&travelmode=walking'],['Apple Maps','https://maps.apple.com/?daddr='+dest+'&dirflg=w']];let actions=document.createElement('div');actions.style.cssText='display:flex;flex-wrap:wrap;gap:8px';for(const [label,url] of links){let a=document.createElement('a');a.className='action';a.textContent=label;a.href=url;if(label==='Google Maps'&&(/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1))){a.href='comgooglemaps://?daddr='+dest+'&directionsmode=walking';actions.append(a)}else{actions.append(a)}}let heading=document.createElement('p');heading.textContent='Walking directions';div.append(heading,actions)}return div}
function closeStation(){ $('station-panel').hidden=true; $('station-content').replaceChildren(); }
function openStation(s){const d=detail(s);d.className='map-station-detail';$('station-content').replaceChildren(d);$('station-panel').hidden=false;}
$('station-close').onclick=closeStation;
const photoViewer=$('photo-viewer');let photoTrigger=null;
function openPhoto(s,trigger){photoTrigger=trigger;$('viewer-image').src=s.photo;$('viewer-image').alt='Photo of '+s.name;photoViewer.showModal();document.body.classList.add('photo-open');$('photo-close').focus({preventScroll:true});}
$('photo-close').onclick=()=>photoViewer.close();
photoViewer.addEventListener('click',e=>{if(e.target===photoViewer)photoViewer.close()});
photoViewer.addEventListener('close',()=>{document.body.classList.remove('photo-open');$('viewer-image').removeAttribute('src');if(photoTrigger&&photoTrigger.isConnected)photoTrigger.focus({preventScroll:true});photoTrigger=null;});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!photoViewer.open&&!e.defaultPrevented)closeStation()});
const markers=new Map();
function highlight(s,on){const marker=markers.get(s);if(!marker)return;marker.setZIndexOffset(on?1000:0);marker.getElement()?.classList.toggle("is-highlighted",on);}
function stationCard(s){const card=detail(s);card.className="station-card";let hovered=false,focused=false;const sync=()=>highlight(s,hovered||focused);card.addEventListener("pointerenter",e=>{if(e.pointerType==="mouse"||e.pointerType==="pen"){hovered=true;sync()}});card.addEventListener("pointerleave",()=>{hovered=false;sync()});card.addEventListener("focusin",()=>{focused=true;sync()});card.addEventListener("focusout",e=>{if(!card.contains(e.relatedTarget)){focused=false;sync()}});return card;}
function render(){closeStation();markers.clear();let rows=visible();$('list').replaceChildren(...rows.map(stationCard));if(layer){layer.clearLayers();rows.forEach(s=>markers.set(s,L.marker([s.lat,s.lng],{icon:L.divIcon({className:'hydrant-pin',html:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 40" width="32" height="40" aria-hidden="true" style="display:block;filter:drop-shadow(0 1px 2px #5558)"><path d="M16 39C12 33 1 23 1 16a15 15 0 0 1 30 0c0 7-11 17-15 23Z" fill="#205c40" stroke="white" stroke-width="1.5"/><g fill="white"><rect x="14" y="5" width="4" height="3" rx="1"/><path d="M10 13a6 6 0 0 1 12 0Z"/><rect x="8" y="13" width="16" height="3" rx="1.5"/><rect x="11" y="16" width="10" height="12" rx="1"/><rect x="6" y="18" width="6" height="6" rx="1.5"/><rect x="20" y="18" width="6" height="6" rx="1.5"/><rect x="9" y="27" width="14" height="3" rx="1"/></g><circle cx="16" cy="21" r="2.5" fill="#205c40"/></svg>',iconSize:[32,40],iconAnchor:[16,39]})}).on('click',()=>openStation(s)).addTo(layer)))}let h=document.createElement('h2');h.textContent='Nearest station';$('nearest').replaceChildren(h,user&&rows.length?detail(rows[0]):document.createTextNode(user?'No matching stations.':'Tap “Use my location” to find your nearest station.'));if(!rows.length)$('list').textContent='No matching stations.'}
$('filter').onchange=render;$('reset').onclick=()=>{$('filter').value='all';render();if(map)map.fitBounds(stations.map(s=>[s.lat,s.lng]),{padding:[25,25]})};$('locate').onclick=()=>{if(!window.isSecureContext){showLocationError('Location access requires a secure connection. Open ScoopSpot using its HTTPS website.');return}if(!navigator.geolocation){showLocationError('Location access is unavailable in this browser. Try opening ScoopSpot in Safari or Chrome.');return}$('status').textContent='Finding your location…';navigator.geolocation.getCurrentPosition(p=>{user={lat:p.coords.latitude,lng:p.coords.longitude};$('status').textContent='Location found. Distances are straight-line estimates.';if(map){if(userMarker)userMarker.remove();userMarker=L.circleMarker([user.lat,user.lng],{radius:8,color:'white',fillColor:'#2879db',fillOpacity:1}).addTo(map);map.setView([user.lat,user.lng],15)}render()},e=>showLocationError(locationErrorMessage(e.code)),{enableHighAccuracy:true,timeout:15000})};
$('report').onsubmit=e=>{e.preventDefault();if(!$('bags').checked&&!$('bin').checked){$('reportstatus').textContent='Select at least one station type.';return}let s={name:$('name').value.trim(),lat:Number($('lat').value),lng:Number($('lng').value),bags:$('bags').checked,bin:$('bin').checked,submittedAt:new Date().toISOString(),verified:false};try{localStorage.setItem('pawstop-reports',JSON.stringify([...reports,s]));reports.push(s);$('reportstatus').textContent='Report saved locally. Export it to share with the map maintainer.';$('report').reset()}catch(e){$('reportstatus').textContent='Could not save report on this device.'}};$('export').onclick=()=>{let url=URL.createObjectURL(new Blob([JSON.stringify(reports,null,2)],{type:'application/json'}));let a=document.createElement('a');a.href=url;a.download='pawstop-reports.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};render();if(map)map.fitBounds(stations.map(s=>[s.lat,s.lng]),{padding:[25,25]});

function locationErrorMessage(code){switch(code){case 1:return 'Location access is turned off. Allow location access in your device or browser settings and try again.';case 2:return 'We could not determine your location. Try moving outdoors or checking your device location settings.';case 3:return 'Finding your location took too long. Please try again.';default:return 'We could not access your location. Please try again.';}}
function showLocationError(message){$('status').textContent=message+' You can still browse all stations without sharing your location.';}

// Check for releases on startup and when returning to the app.
if ('serviceWorker' in navigator) {
  const sw = navigator.serviceWorker;
  const notice = $('update-notice');
  let waiting = null, updating = false, lastDismissed = null;
  function offer(worker) {
    if (!worker || !sw.controller || worker === lastDismissed) return;
    waiting = worker; notice.hidden = false;
  }
  $('update-later').onclick = () => { lastDismissed = waiting; notice.hidden = true; };
  $('update-now').onclick = () => {
    if (!waiting || updating) return;
    updating = true; $('update-now').disabled = true;
    $('update-now').textContent = 'Updating…';
    waiting.postMessage({type:'SKIP_WAITING'});
    setTimeout(() => { if (updating) { updating = false; $('update-now').disabled = false; $('update-now').textContent = 'Update now'; } }, 12000);
  };
  sw.addEventListener('controllerchange', () => { if (updating) location.reload(); });
  sw.register('sw.js', {updateViaCache:'none'}).then(reg => {
    offer(reg.waiting);
    reg.addEventListener('updatefound', () => {
      const worker = reg.installing;
      if (worker) worker.addEventListener('statechange', () => { if (worker.state === 'installed') offer(reg.waiting || worker); });
    });
    const check = () => { offer(reg.waiting); reg.update().catch(()=>{}); };
    check();
    document.addEventListener('visibilitychange', () => { if (!document.hidden) check(); });
    setInterval(() => { if (!document.hidden) check(); }, 60000);
  }).catch(()=>{});
}
