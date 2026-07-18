'use strict';
/* ====== Datos de demostración (ilustrativos; incluye ejemplos de la base Access) ====== */
const TEMPORADA = 2026;
const CLUBES = {
  'APYC':   {color:'#75AADB'},
  'TSV':    {color:'#A99E81'},
  'Náutico Rada Tilly': {color:'#3E7C4F'},
  'Km 3 Atletismo': {color:'#8B2F25'},
  'Sarmiento Corre': {color:'#A5761E'},
  'CD Escalante': {color:'#14181D'}
};
const ATLETAS = [
  {dni:'43.753.665', ap:'Molina', no:'Nicolás', nac:2004, rama:'M', club:'APYC',
   apto:{e:'ok', vence:'15/03/2027'},
   marcas:[{p:'100 m', pb:'11.30', sb:'11.42', t:'Gesta de Malvinas'},{p:'200 m', pb:'23.05', sb:'23.31', t:'Apertura AASCh'}],
   clubes:[['2019–2022','TSV'],['2022–hoy','APYC']]},
  {dni:'43.678.673', ap:'Díaz', no:'Elías', nac:2004, rama:'M', club:'TSV',
   apto:{e:'warn', vence:'02/08/2026'},
   marcas:[{p:'100 m', pb:'12.30', sb:'12.44', t:'Gesta de Malvinas'},{p:'Jabalina', pb:'41.20 m', sb:'39.75 m', t:'Provincial Chubut'},{p:'110 c/v', pb:'16.1', sb:'16.4', t:'Gesta de Malvinas'}],
   clubes:[['2018–hoy','TSV']]},
  {dni:'44.102.398', ap:'Miranda', no:'Morena', nac:2005, rama:'F', club:'APYC',
   apto:{e:'ok', vence:'30/11/2026'},
   marcas:[{p:'3000 m', pb:'10:44.6', sb:'10:52.1', t:'Gesta de Malvinas'},{p:'1500 m', pb:'4:58.3', sb:'5:03.9', t:'Apertura AASCh'}],
   clubes:[['2020–hoy','APYC']]},
  {dni:'46.881.204', ap:'Huenchual', no:'Ailén', nac:2008, rama:'F', club:'Km 3 Atletismo',
   apto:{e:'ok', vence:'22/04/2027'},
   marcas:[{p:'800 m', pb:'2:19.8', sb:'2:21.0', t:'Provincial Chubut'}], clubes:[['2022–hoy','Km 3 Atletismo']]},
  {dni:'47.310.552', ap:'Cárdenas', no:'Tomás', nac:2009, rama:'M', club:'Náutico Rada Tilly',
   apto:{e:'bad', vence:'10/02/2026'},
   marcas:[{p:'Salto en largo', pb:'5.88 m', sb:'—', t:'Copa Ciudad'}], clubes:[['2023–hoy','Náutico Rada Tilly']]},
  {dni:'45.223.871', ap:'Painemil', no:'Lucía', nac:2007, rama:'F', club:'TSV',
   apto:{e:'ok', vence:'01/09/2026'},
   marcas:[{p:'400 m', pb:'59.84', sb:'60.12', t:'Apertura AASCh'}], clubes:[['2021–hoy','TSV']]},
  {dni:'48.055.416', ap:'Barría', no:'Julieta', nac:2011, rama:'F', club:'Sarmiento Corre',
   apto:{e:'ok', vence:'14/05/2027'},
   marcas:[{p:'80 m', pb:'11.02', sb:'11.02', t:'Miniatletismo AASCh'}], clubes:[['2024–hoy','Sarmiento Corre']]},
  {dni:'42.914.007', ap:'Sáez', no:'Federico', nac:2001, rama:'M', club:'CD Escalante',
   apto:{e:'warn', vence:'19/08/2026'},
   marcas:[{p:'Maratón', pb:'2:41:15', sb:'2:44:02', t:'Maratón Comodoro'},{p:'10.000 m', pb:'33:28.7', sb:'33:55.2', t:'Provincial Chubut'}],
   clubes:[['2016–2020','APYC'],['2020–hoy','CD Escalante']]},
  {dni:'40.377.120', ap:'Vera', no:'Constanza', nac:1998, rama:'F', club:'Náutico Rada Tilly',
   apto:{e:'ok', vence:'27/10/2026'},
   marcas:[{p:'Lanzamiento de bala', pb:'12.46 m', sb:'12.10 m', t:'Apertura AASCh'}], clubes:[['2014–hoy','Náutico Rada Tilly']]},
  {dni:'49.201.334', ap:'Millalonco', no:'Bruno', nac:2012, rama:'M', club:'Km 3 Atletismo',
   apto:{e:'ok', vence:'08/06/2027'},
   marcas:[{p:'150 m', pb:'19.85', sb:'19.85', t:'Miniatletismo AASCh'}], clubes:[['2025–hoy','Km 3 Atletismo']]},
  {dni:'38.645.902', ap:'Oyarzo', no:'Marcela', nac:1989, rama:'F', club:'Sarmiento Corre',
   apto:{e:'bad', vence:'30/12/2025'},
   marcas:[{p:'Media maratón', pb:'1:24:50', sb:'—', t:'21K del Golfo'}], clubes:[['2010–hoy','Sarmiento Corre']]},
  {dni:'44.980.163', ap:'Leiva', no:'Gastón', nac:2006, rama:'M', club:'APYC',
   apto:{e:'ok', vence:'12/03/2027'},
   marcas:[{p:'Salto en alto', pb:'1.92 m', sb:'1.88 m', t:'Gesta de Malvinas'},{p:'110 c/v', pb:'15.6', sb:'15.9', t:'Provincial Chubut'}],
   clubes:[['2020–hoy','APYC']]}
];

/* categoría automática por año de nacimiento y temporada */
function categoria(nac){
  const edad = TEMPORADA - nac;
  if (edad < 14) return 'U14';
  if (edad < 16) return 'U16';
  if (edad < 18) return 'U18';
  if (edad < 20) return 'U20';
  if (edad < 23) return 'U23';
  if (edad < 35) return 'Mayores';
  return 'Master';
}
const APTO_TXT = {ok:'Vigente', warn:'Por vencer', bad:'Vencido'};

/* ====== Sidebar: los 15 módulos del catálogo ====== */
/* menú unificado, ordenado por función; cada módulo conserva su número de catálogo */
const MODS = [
  [1,'Atletas'],[2,'Clubes'],[3,'Pases'],[4,'Credencial digital'],
  'sep',
  [5,'Calendario'],[6,'Inscripciones y pagos'],[7,'Programas y planillas'],[8,'Jueces y oficiales'],
  'sep',
  [9,'Resultados'],[10,'Resultados en vivo'],[11,'Ranking'],[12,'Récords AASCh'],[13,'Estadísticas y reportes'],
  'sep',
  [14,'Noticias y avisos'],[15,'Archivo histórico']
];
const nav = document.getElementById('nav');
nav.innerHTML = MODS.map(m => m === 'sep' ? '<div class="nsep"></div>' : navItem(m)).join('');
function navItem([n, nom]){
  const on = n === 1 ? ' on' : '';
  return `<button class="nitem${on}" onclick="modClick(${n},'${nom}')" title="Módulo ${n} · ${nom}"><span class="nn">${n}</span><span class="nl">${nom}</span></button>`;
}
function toggleSide(){
  const side = document.getElementById('side');
  side.classList.toggle('mini');
  const btn = document.getElementById('side-toggle');
  const mini = side.classList.contains('mini');
  btn.textContent = mini ? '»' : '«';
  btn.title = mini ? 'Expandir menú' : 'Colapsar menú';
  btn.setAttribute('aria-label', btn.title);
}
function modClick(n, nom){
  if (n === 1) return;
  toast(`Esta maqueta muestra el módulo Atletas. «${nom}» forma parte del catálogo SIGA.`);
}

/* ====== KPIs ====== */
function kpis(){
  const total = ATLETAS.length;
  const ok = ATLETAS.filter(a => a.apto.e === 'ok').length;
  const warn = ATLETAS.filter(a => a.apto.e === 'warn').length;
  const clubes = new Set(ATLETAS.map(a => a.club)).size;
  document.getElementById('kpis').innerHTML = `
    <div class="kpi"><div class="kl">Atletas activos</div><div class="kv">${total}</div><div class="kd">Temporada ${TEMPORADA}</div></div>
    <div class="kpi"><div class="kl">Aptos vigentes</div><div class="kv">${ok}</div><div class="kd">de ${total} atletas</div></div>
    <div class="kpi warn"><div class="kl">Aptos por vencer</div><div class="kv">${warn}</div><div class="kd">próximos 60 días</div></div>
    <div class="kpi"><div class="kl">Clubes</div><div class="kv">${clubes}</div><div class="kd">con atletas activos</div></div>`;
}

/* ====== Filtros y tabla ====== */
const $q = document.getElementById('q'),
      $club = document.getElementById('f-club'),
      $cat = document.getElementById('f-cat'),
      $rama = document.getElementById('f-rama'),
      $apto = document.getElementById('f-apto');

$club.innerHTML = '<option value="">Club: todos</option>' +
  Object.keys(CLUBES).map(c => `<option>${c}</option>`).join('');
$cat.innerHTML = '<option value="">Categoría: todas</option>' +
  [...new Set(ATLETAS.map(a => categoria(a.nac)))].map(c => `<option>${c}</option>`).join('');

[$q,$club,$cat,$rama,$apto].forEach(el => el.addEventListener('input', render));

function filtrados(){
  const q = $q.value.trim().toLowerCase();
  return ATLETAS.filter(a => {
    const nom = (a.ap + ' ' + a.no + ' ' + a.no + ' ' + a.ap).toLowerCase();
    if (q && !nom.includes(q) && !a.dni.replace(/\./g,'').includes(q.replace(/\./g,''))) return false;
    if ($club.value && a.club !== $club.value) return false;
    if ($cat.value && categoria(a.nac) !== $cat.value) return false;
    if ($rama.value && a.rama !== $rama.value) return false;
    if ($apto.value && a.apto.e !== $apto.value) return false;
    return true;
  });
}
function iniciales(a){ return (a.no[0] + a.ap[0]).toUpperCase(); }

function render(){
  const list = filtrados();
  const tb = document.getElementById('rows');
  tb.innerHTML = list.map(a => `
    <tr onclick="abrirFicha('${a.dni}')" tabindex="0" onkeydown="if(event.key==='Enter')abrirFicha('${a.dni}')">
      <td><div class="atl"><div class="av">${iniciales(a)}</div>
        <div><div class="an">${a.ap}, ${a.no}</div><div class="ad">DNI ${a.dni} · ${a.nac}</div></div></div></td>
      <td><span class="club-chip"><span class="dot" style="background:${CLUBES[a.club].color}"></span>${a.club}</span></td>
      <td><span class="cat-badge">${categoria(a.nac)}</span><span class="cat-auto">auto · temporada ${TEMPORADA}</span></td>
      <td class="hide-m">${a.rama === 'F' ? 'Femenina' : 'Masculina'}</td>
      <td><span class="estado ${a.apto.e}">${APTO_TXT[a.apto.e]}</span><span class="cat-auto">hasta ${a.apto.vence}</span></td>
      <td class="hide-m"><span class="pb">${a.marcas[0].pb}<small>${a.marcas[0].p}</small></span></td>
      <td><button class="ver" onclick="event.stopPropagation();abrirFicha('${a.dni}')">Ver ficha</button></td>
    </tr>`).join('');
  document.getElementById('empty').style.display = list.length ? 'none' : 'block';
  document.getElementById('count').textContent =
    list.length === ATLETAS.length ? `${list.length} atletas` : `${list.length} de ${ATLETAS.length} atletas`;
}

/* ====== Ficha ====== */
function abrirFicha(dni){
  const a = ATLETAS.find(x => x.dni === dni);
  if (!a) return;
  document.getElementById('fx-av').textContent = iniciales(a);
  document.getElementById('fx-nombre').textContent = `${a.ap}, ${a.no}`;
  document.getElementById('fx-sub').textContent = `${a.club} · ${categoria(a.nac)} · ${a.rama === 'F' ? 'Femenina' : 'Masculina'}`;
  document.getElementById('fx-datos').innerHTML = `
    <div class="fitem"><div class="fl">DNI</div><div class="fv">${a.dni}</div></div>
    <div class="fitem"><div class="fl">Nacimiento</div><div class="fv">${a.nac}</div></div>
    <div class="fitem"><div class="fl">Club actual</div><div class="fv">${a.club}</div></div>
    <div class="fitem"><div class="fl">Categoría ${TEMPORADA}</div><div class="fv">${categoria(a.nac)} <span style="font-weight:600;font-size:10.5px;color:var(--gris)">(automática)</span></div></div>`;
  document.getElementById('fx-apto').innerHTML = `
    <div><div class="av2">Apto físico ${APTO_TXT[a.apto.e].toLowerCase()}</div><div class="ad2">Vencimiento: ${a.apto.vence}</div></div>
    <span class="estado ${a.apto.e}">${APTO_TXT[a.apto.e]}</span>`;
  document.getElementById('fx-marcas').innerHTML = a.marcas.map(m =>
    `<tr><td class="b">${m.p}</td><td class="b">${m.pb}</td><td>${m.sb}</td><td>${m.t}</td></tr>`).join('');
  document.getElementById('fx-clubes').innerHTML = a.clubes.map(([per, cl]) =>
    `<div style="padding:4px 0;border-bottom:1.5px solid var(--celeste-linea);"><b>${per}</b> · ${cl}</div>`).join('') +
    '<div style="font-size:11px;color:var(--gris);padding-top:6px;">Los cambios de club se gestionan en el módulo 3 · Pases.</div>';
  document.getElementById('ficha').classList.add('show');
  document.getElementById('overlay').classList.add('show');
}
function cerrarFicha(){
  document.getElementById('ficha').classList.remove('show');
  document.getElementById('overlay').classList.remove('show');
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') cerrarFicha(); });

/* ====== Acciones demo ====== */
function exportar(){
  const n = filtrados().length;
  toast(`Demo: exportaría ${n} atleta${n === 1 ? '' : 's'} (según los filtros activos) a Excel.`);
}
let toastTimer;
function toast(msg){
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 3400);
}

kpis();
render();
