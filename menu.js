/* ---- À MODIFIER ICI : ingrédients, en [français, néerlandais] ----
   Pour retirer un ingrédient du menu, enlève son nom dans MENUS. */
const INGREDIENTS = {
  steak:['Steak haché','Hamburger'], bacon:['Bacon grillé','Bacon'], lard:['Lard grillé','Spek'], jambon:['Jambon','Ham'], serrano:['Jambon serrano','Serranoham'], saumon:['Saumon','Zalm'], oeuf:['Œuf','Ei'],
  cheddar:['Cheddar','Cheddar'], raclette:['Raclette','Raclette'], herve:['Fromage de Herve','Hervekaas'], emmental:['Emmental râpé','Gemalen emmental'], frais:['Fromage ail et fines herbes','Kruidenkaas met look'], parmesan:['Parmesan','Parmezaan'], chevre:['Chèvre','Geitenkaas'],
  salade:['Salade','Sla'], tomate:['Tomate','Tomaat'], oignon:['Oignon rouge','Rode ui'], confit:['Oignons cuits','Gebakken uien'], cornichon:['Cornichons','Augurken'], frits:['Oignons frits','Crispy uitjes'],
  jalapeno:['Jalapeños (ça pique)','Jalapeños (pikant)'], champignon:['Champignons','Champignons'], roquette:['Roquette','Rucola'], ciboulette:['Ciboulette','Bieslook'], noix:['Noix','Walnoten'], miel:['Miel','Honing'],
  ketchup:['Ketchup','Ketchup'], mayo:['Mayonnaise','Mayonaise'], dijon:['Moutarde de Dijon','Dijonmosterd'], douce:['Moutarde douce','Zachte mosterd'], andalouse:['Andalouse','Andalouse'],
  jammie:['Jammie (sucrée, oignons frits)','Jammie (zoet, met crispy uitjes)'],
  poivre:['Sauce au poivre','Pepersaus'], truffe:['Spicy mayo truffe','Spicy truffelmayo'], samourai:['Samouraï','Samurai'], algerienne:['Algérienne','Algérienne'],
  citron:['Citron','Citroen'],
  tartiner:['Nutella','Nutella'], chocolat:['Sauce au chocolat','Chocolade\u00ADsaus'], erable:['Sirop d’érable','Ahornsiroop'], confiture:['Confiture','Confituur'],
  canne:['Sucre de canne','Kinnekes\u00ADsuiker'], impalpable:['Sucre impalpable','Bloemsuiker'], speculoos:['Pâte de spéculoos','Speculoos\u00ADpasta'], chantilly:['Chantilly','Slagroom'], glace:['Boule de glace vanille','Bolletje vanille-ijs']
};
/* Niveau de piquant, de 1 à 3 piments */
const PIQUANT = {dijon:1, truffe:2, samourai:2, algerienne:3};
/* Heure d'ouverture des commandes, par plat (heure de Bruxelles). Pour ouvrir tout de suite, vide les accolades : {} */
const OUVERTURE = {burger:'17:30'};
const MENUS = {
  burger:{onglet:'#burgers', titre:['Ton burger','Je burger'], groupes:[
      [['Viande','Vlees'],['steak','bacon','jambon']], [['Fromage','Kaas'],['cheddar','raclette','herve']],
      [['Garniture','Extra’s'],['salade','tomate','oignon','confit','cornichon','jalapeno','frits']],
      [['Sauce','Saus'],['ketchup','mayo','dijon','douce','andalouse','jammie','poivre','truffe','samourai','algerienne']]]},
  crepe:{onglet:'#crepes', titre:['Ta crêpe salée','Je gezouten pannenkoek'], groupes:[
      [['Base','Basis'],['jambon','serrano','lard','saumon','oeuf']], [['Fromage','Kaas'],['emmental','raclette','chevre','frais','parmesan']],
      [['Garniture','Extra’s'],['champignon','tomate','roquette','oignon','confit','frits','ciboulette','noix','miel','citron']]]},
  sucree:{onglet:'#sucrees', titre:['Ta crêpe sucrée','Je zoete pannenkoek'], groupes:[
      [['Nappage','Sauzen en smeersels'],['tartiner','speculoos','chocolat','erable','confiture']],
      [['Et par-dessus','Afwerking'],['canne','impalpable','noix','chantilly','glace']]]}
};
/* ---- Fin de la partie à modifier ---- */

/* Icônes des ingrédients, dans un carré de 64 */
const pot = (c,l='#10362d') => `<path d="M14 22h36v30q0 6-6 6H20q-6 0-6-6z" fill="${c}"/><path d="M19 30v20" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".45"/><rect x="11" y="9" width="42" height="13" rx="4" fill="${l}"/>`;
const flacon = c => `<path d="M29 3h6l2 12H27z" fill="#10362d"/><path d="M25 15h14q9 5 9 15v24q0 7-7 7H23q-7 0-7-7V30q0-10 9-15z" fill="${c}" stroke="#10362d" stroke-opacity=".25" stroke-width="1.5"/><rect x="16" y="34" width="32" height="15" fill="#fff" opacity=".85"/><circle cx="32" cy="41.5" r="4.5" fill="${c}" stroke="#10362d" stroke-opacity=".3"/>`;
const tranches = (bord,gras) => [18,32,46].map(y=>`<path d="M7 ${y}q8-11 17 0t17 0 16 0" fill="none" stroke="${bord}" stroke-width="11" stroke-linecap="round"/><path d="M8 ${y+1}q8-11 17 0t17 0 14 0" fill="none" stroke="${gras}" stroke-width="3.5" stroke-linecap="round"/>`).join('');
const agrume = (p,c) => `<circle cx="32" cy="32" r="27" fill="${p}"/><circle cx="32" cy="32" r="22" fill="#fff6d8"/>${[0,60,120,180,240,300].map(a=>`<path d="M32 30 23 15q9-6 18 0z" fill="${c}" transform="rotate(${a} 32 32)"/>`).join('')}`;
const ICONES = {
  steak:'<ellipse cx="32" cy="36" rx="28" ry="22" fill="#4a2513"/><ellipse cx="32" cy="31" rx="28" ry="22" fill="#7a432a"/><path d="M14 24l28 24M22 15l28 24M9 36l14 13M36 11l20 17" stroke="#4a2513" stroke-width="4" stroke-linecap="round"/>',
  bacon:tranches('#b8402f','#f4b9a0'), lard:tranches('#d9705c','#ffe3d3'),
  jambon:'<path d="M32 5q24 2 26 24 0 28-28 29Q5 55 6 32 8 7 32 5z" fill="#fff" stroke="#e39a9a" stroke-width="1.5"/><path d="M32 11q18 2 20 18 0 22-22 23-18-3-18-20 2-19 20-21z" fill="#f39a9c"/><path d="M22 28q6-8 14-6M28 42q8 0 13-7" fill="none" stroke="#fbd0cc" stroke-width="4" stroke-linecap="round"/>',
  serrano:'<path d="M5 20q14-15 28-6t26-3q5 17-6 24 6 11-4 20-16 7-26-3Q7 55 9 40 0 30 5 20z" fill="#a52b36"/><path d="M12 25q12-9 22-1t20-4M16 42q10-8 18-1t16-2" fill="none" stroke="#f3bdb2" stroke-width="5" stroke-linecap="round"/>',
  saumon:'<path d="M5 41Q12 14 42 9q14-1 17 10 2 24-22 34-26 6-32-12z" fill="#f47f52"/><path d="M17 27q5 12 1 23M28 18q8 14 3 34M40 12q9 13 4 34" fill="none" stroke="#ffd0b5" stroke-width="4" stroke-linecap="round"/>',
  oeuf:'<path d="M14 16Q28 1 42 10q18 4 17 22-2 24-22 25-14 6-24-7-13-16 1-34z" fill="#fff" stroke="#c9d3ce" stroke-width="2"/><circle cx="33" cy="32" r="13" fill="#f6a21b"/><circle cx="28" cy="27" r="4" fill="#ffd88a"/>',
  cheddar:'<path d="M32 6 60 32 32 58 4 32z" fill="#f6a21b"/><path d="M32 6 60 32 32 52 4 32z" fill="#ffbe45"/>',
  raclette:'<path d="M6 30 46 10q12 6 12 20z" fill="#fbe9ae"/><path d="M6 30h52v12q0 4-4 4h-4v8q0 4-4 4t-4-4v-8H30v4q0 4-4 4t-4-4v-4H10q-4 0-4-4z" fill="#f3cf63"/><path d="M46 10q12 6 12 20v3h-5q0-13-11-21z" fill="#b9762f"/>',
  herve:'<path d="M6 24 32 10l26 14-26 14z" fill="#f0a052"/><path d="M6 24v18l26 14V38z" fill="#dd7f2e"/><path d="M58 24v18L32 56V38z" fill="#fff0c4"/>',
  emmental:'<path d="M4 34 44 10q14 4 16 24z" fill="#ffe58f"/><path d="M4 34h56v20H4z" fill="#f9cb46"/><circle cx="18" cy="45" r="5" fill="#dca52b"/><circle cx="38" cy="42" r="4" fill="#dca52b"/><circle cx="50" cy="49" r="4" fill="#dca52b"/><ellipse cx="42" cy="24" rx="5" ry="4" fill="#e9bf4a"/>',
  frais:'<path d="M12 30q-2-12 11-13 2-12 15-8 13 0 12 13 6 3 4 10z" fill="#fff" stroke="#c9d3ce" stroke-width="2"/><path d="M22 25q8-8 17-2" fill="none" stroke="#c9d3ce" stroke-width="3" stroke-linecap="round"/><path d="M6 31h52q0 25-20 26H26Q6 56 6 31z" fill="#3c8fb0"/>',
  parmesan:'<path d="M5 38 40 8q16 8 19 30z" fill="#fff0bd"/><path d="M5 38h54v16H5z" fill="#eed27c"/><path d="M40 8q16 8 19 30v16h-5V38Q51 20 38 10z" fill="#b98532"/><path d="M18 46h3M30 43h3M40 48h3M34 28h3M25 32h3" stroke="#c9a548" stroke-width="3" stroke-linecap="round"/>',
  chevre:'<path d="M22 12h22q14 4 14 20T44 52H22z" fill="#ece5d5"/><ellipse cx="22" cy="32" rx="16" ry="20" fill="#d9cfb8"/><ellipse cx="22" cy="32" rx="12.5" ry="16.5" fill="#fffdf6"/>',
  salade:'<path d="M32 60Q20 56 15 48 5 46 8 36 2 28 10 22q0-11 11-11Q28 1 36 7q10-2 13 7 10 4 6 14 5 9-4 15-4 13-19 17z" fill="#6fb844"/><path d="M32 58V18M32 30l-10-8M32 30l10-8M32 44l-12-8M32 44l12-8" fill="none" stroke="#d5efb4" stroke-width="3.5" stroke-linecap="round"/>',
  tomate:'<circle cx="32" cy="32" r="27" fill="#d8321f"/><circle cx="32" cy="32" r="21.5" fill="#f2705a"/>'+[0,90,180,270].map(a=>`<path d="M25 24q7-11 14 0 0 5-7 5t-7-5z" fill="#c62a1a" transform="rotate(${a} 32 32)"/><circle cx="32" cy="21" r="1.8" fill="#ffe2a0" transform="rotate(${a} 32 32)"/>`).join(''),
  oignon:'<circle cx="32" cy="32" r="27" fill="#8e3b7c"/><circle cx="32" cy="32" r="22.5" fill="#f7e6f2"/><circle cx="32" cy="32" r="16.5" fill="none" stroke="#b56aa4" stroke-width="3"/><circle cx="32" cy="32" r="9" fill="none" stroke="#b56aa4" stroke-width="3"/><circle cx="32" cy="32" r="3" fill="#b56aa4"/>',
  confit:'<ellipse cx="32" cy="45" rx="28" ry="13" fill="#c98a3a"/><path d="M8 42q10-16 24-5t24-3M10 50q12-12 23-2t21-3M15 33q8-14 19-5t17-3M24 23q7-9 17-2" fill="none" stroke="#9a5a1c" stroke-width="7.5" stroke-linecap="round"/><path d="M8 42q10-16 24-5t24-3M10 50q12-12 23-2t21-3M15 33q8-14 19-5t17-3M24 23q7-9 17-2" fill="none" stroke="#efc277" stroke-width="4.5" stroke-linecap="round"/>',
  cornichon:'<path d="M9 44Q7 30 24 20 42 6 53 11q9 8-3 24Q36 52 22 55 11 55 9 44z" fill="#7d9a2e"/><path d="M19 43l1 1M28 31l1 1M31 43l1 1M41 22l1 1M42 33l1 1" stroke="#c6d877" stroke-width="5" stroke-linecap="round"/>',
  jalapeno:'<path d="M42 17q11 4 9 16-5 20-34 27-8 1-9-3 20-8 20-27 2-14 14-13z" fill="#36933a"/><path d="M44 31q-3 11-14 18" fill="none" stroke="#a9dd8a" stroke-width="3.5" stroke-linecap="round"/><path d="M36 18q5-6 14-1 2-7 7-10" fill="none" stroke="#1d5a24" stroke-width="5" stroke-linecap="round"/>',
  frits:[[16,44,15],[32,48,-10],[48,44,25],[22,33,-25],[40,34,12],[31,22,-35],[30,40,40]].map(([x,y,a],i)=>`<rect x="-11" y="-5" width="22" height="10" rx="4" fill="${i%2?'#d08a2c':'#eab04f'}" stroke="#a5651a" stroke-width="2" transform="translate(${x} ${y}) rotate(${a})"/>`).join(''),
  champignon:'<path d="M24 32h16l3 21q0 5-5 5H26q-5 0-5-5z" fill="#f5e7d2" stroke="#8d6743" stroke-width="2"/><path d="M5 34Q7 7 32 7t27 27q0 4-5 4H10q-5 0-5-4z" fill="#b98a5e"/><ellipse cx="22" cy="20" rx="6" ry="4" fill="#dcb68d"/><ellipse cx="42" cy="25" rx="4" ry="3" fill="#dcb68d"/>',
  roquette:'<path d="M32 61V34M32 40Q20 44 16 36q-10-2-4-10-4-8 6-8 2-13 14-14 12 1 14 14 10 0 6 8 6 8-4 10-4 8-16 4z" fill="#3f9a3c" stroke="#2b6f2a" stroke-width="3" stroke-linecap="round"/><path d="M32 36V14M32 26l-8-5M32 26l8-5" stroke="#b9e6a0" stroke-width="2.5" stroke-linecap="round"/>',
  ciboulette:'<path d="M28 58Q22 30 10 10M30 58Q28 30 24 5M32 58q2-28 4-54M34 58q4-26 16-48M36 58q6-18 20-34" fill="none" stroke="#3f8f38" stroke-width="4" stroke-linecap="round"/><rect x="23" y="42" width="18" height="6" rx="3" fill="#f4bb3a"/>',
  noix:'<path d="M31 8Q17 1 11 14 2 22 8 33q-2 14 10 18 7 9 13 3zM33 8q14-7 20 6 9 8 3 19 2 14-10 18-7 9-13 3z" fill="#c8935a" stroke="#7c4f24" stroke-width="2.5"/><path d="M22 18q-6 5 1 9t-2 11M42 18q6 5-1 9t2 11" fill="none" stroke="#7c4f24" stroke-width="3" stroke-linecap="round"/>',
  miel:pot('#f0a81f','#8a4f16')+'<path d="M32 29l9 5v10l-9 5-9-5V34z" fill="#ffd97a"/>',
  ketchup:flacon('#d0201d'), mayo:flacon('#fff0b8'), dijon:pot('#d9a520','#10362d')+'<rect x="19" y="32" width="26" height="16" rx="3" fill="#fff"/><path d="M24 40h16" stroke="#bd1b2c" stroke-width="5" stroke-linecap="round"/>', douce:flacon('#f7cf3c'), andalouse:flacon('#f3a06f'), jammie:flacon('#a8552f'), poivre:flacon('#7d6650'), truffe:flacon('#cdb58c'), samourai:flacon('#ef6a2f'), algerienne:flacon('#d98a1f'),
  citron:agrume('#f2cb1f','#ffe45c'),
  tartiner:pot('#5b2d17','#fff" stroke="#10362d" stroke-width="2')+'<rect x="20" y="33" width="24" height="15" rx="3" fill="#fff"/><path d="M25 40.5h14" stroke="#bd1b2c" stroke-width="5" stroke-linecap="round"/>',
  chocolat:flacon('#4a2010'),
  erable:flacon('#b5561a')+'<path d="M32 35l2 3 3-1-1 4 3 1-4 3v3h-6v-3l-4-3 3-1-1-4 3 1z" fill="#bd1b2c"/>',
  confiture:pot('#c0213f','#fff" stroke="#bd1b2c" stroke-width="2')+'<path d="M32 49q-9-7-9-12 0-4 9-4t9 4q0 5-9 12z" fill="#ff9aa9"/>',
  canne:'<path d="M4 50Q20 44 27 18q5-9 10 0 7 26 23 32 2 6-5 6H9q-7 0-5-6z" fill="#b9752f" stroke="#7f4a17" stroke-width="2"/><path d="M28 28l1 1M36 34l1 1M25 40l1 1M33 46l1 1M44 44l1 1M17 49l1 1M50 51l1 1" stroke="#e3ab66" stroke-width="4" stroke-linecap="round"/>',
  impalpable:'<path d="M4 50Q20 44 27 18q5-9 10 0 7 26 23 32 2 6-5 6H9q-7 0-5-6z" fill="#ffffff" stroke="#a9bab3" stroke-width="2"/><path d="M28 28l1 1M36 34l1 1M25 40l1 1M33 46l1 1M44 44l1 1M17 49l1 1M50 51l1 1" stroke="#d5dfda" stroke-width="4" stroke-linecap="round"/>',
  speculoos:pot('#b8692b','#10362d')+'<rect x="19" y="29" width="26" height="22" rx="3" fill="#f0c98f" stroke="#8a4a18" stroke-width="2"/><path d="M32 33v14M25 36l14 8M39 36l-14 8" stroke="#8a4a18" stroke-width="2.5" stroke-linecap="round"/>',
  chantilly:'<path d="M12 56q-10-10 2-17-5-12 8-15-1-10 10-19 1 8 7 11 9 4 5 12 12 4 7 14 10 7 1 14z" fill="#fff" stroke="#a9bab3" stroke-width="2.5"/><path d="M17 41q14 8 32 0M23 26q9 6 19 1" fill="none" stroke="#c5d1cc" stroke-width="3" stroke-linecap="round"/>',
  glace:'<path d="M17 32h30L32 62z" fill="#d99a4a"/><path d="M23 34l14 16M41 34 27 50" stroke="#a5681f" stroke-width="2.5"/><path d="M12 32q-5-2-2-8Q12 4 32 4t22 20q3 6-2 8-5 6-10 0-5 6-10 0-5 6-10 0-5 6-10 0z" fill="#fff0bd" stroke="#dcc277" stroke-width="2"/>'
};
const piments = k => PIQUANT[k] ? `<span class="piments" role="img" aria-label="${tr(['Piquant','Pikant'])} ${PIQUANT[k]}/3">${'<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M42 17q11 4 9 16-5 20-34 27-8 1-9-3 20-8 20-27 2-14 14-13z" fill="#d0201d"/><path d="M36 18q5-6 14-1 2-7 7-10" fill="none" stroke="#1d5a24" stroke-width="6" stroke-linecap="round"/></svg>'.repeat(PIQUANT[k])}</span>` : '';
const icone = k => `<svg viewBox="0 0 64 64" aria-hidden="true">${ICONES[k]}</svg>`;

/* Le burger vu de côté. Ordre d'empilage, du bas vers le haut : [hauteur, dessin à la position y] */
const rep = (n,f) => Array.from({length:n},(_,i)=>f(i)).join('');
const coulis = c => [9, y=>`<path fill="${c}" d="M24 ${y}h152q6 0 6 5t-6 5h-18q-2 9-7 9t-7-9h-50q-2 6-6 6t-6-6H60q-2 11-7 11t-7-11H24q-6 0-6-5t6-5z"/>`];
const fromage = c => [9, y=>`<path fill="${c}" d="M16 ${y}h168v8l-26 2-20 15-22-15H76l-16 11-18-11-26-2z"/>`];
const COUCHES = {
  mayo:coulis('#fff3cf'), dijon:coulis('#d9a520'), douce:coulis('#f7cf3c'), truffe:coulis('#cdb58c'), salade:[11, y=>`<path fill="#63a83f" d="M10 ${y+2}q90-6 180 0 4 7-5 9-9 7-18 0-9 7-18 0-9 7-18 0-9 7-18 0-9 7-18 0-9 7-18 0-9 7-18 0-9 7-18 0-9 7-18 0-9 0-13-9z"/>`],
  jammie:coulis('#a8552f'),
  steak:[25, y=>`<rect x="14" y="${y}" width="172" height="25" rx="12" fill="#6b3a22"/><path d="M36 ${y+8}h14M78 ${y+15}h18M120 ${y+8}h12M150 ${y+16}h12" stroke="#4a2513" stroke-width="4" stroke-linecap="round"/>`],
  cheddar:fromage('#f6a21b'), raclette:fromage('#f7dc86'), herve:fromage('#e58a3c'), frais:coulis('#ffffff'),
  jambon:[8, y=>`<path d="M14 ${y+1}q22-4 43 2t43 0 43 0 43-2v6q-22 5-43 0t-43 0-43 0-43 0z" fill="#f2a0a0" stroke="#d97f84"/>`],
  bacon:[11, y=>`<path d="M14 ${y+5}q14-9 28 0t28 0 28 0 28 0 28 0 30 0" fill="none" stroke="#b8402f" stroke-width="10" stroke-linecap="round"/><path d="M16 ${y+5}q14-9 28 0t28 0 28 0 28 0 28 0 26 0" fill="none" stroke="#f4b9a0" stroke-width="3"/>`],
  tomate:[13, y=>`<rect x="20" y="${y}" width="76" height="13" rx="6" fill="#dd3b2c"/><rect x="104" y="${y}" width="76" height="13" rx="6" fill="#dd3b2c"/>`],
  confit:[9, y=>rep(9,i=>`<path d="M${20+i*18} ${y+5}q8-9 16 0" fill="none" stroke="${i%2?'#c98a3a':'#e9b765'}" stroke-width="6" stroke-linecap="round"/>`)],
  oignon:[8, y=>rep(4,i=>`<rect x="${22+i*40}" y="${y}" width="36" height="7" rx="3.5" fill="#ecd3e6" stroke="#9a4a86" stroke-width="2"/>`)],
  cornichon:[10, y=>rep(4,i=>`<rect x="${25+i*39}" y="${y}" width="32" height="10" rx="5" fill="#93a83a" stroke="#5f7420" stroke-width="2"/>`)],
  jalapeno:[9, y=>rep(5,i=>`<rect x="${22+i*32}" y="${y}" width="24" height="9" rx="4.5" fill="#3f9a3a" stroke="#1f6626" stroke-width="2"/><circle cx="${34+i*32}" cy="${y+4.5}" r="1.8" fill="#f2f0c0"/>`)],
  frits:[11, y=>rep(13,i=>`<rect x="${20+i*12.3}" y="${y+(i%3)*2}" width="14" height="7" rx="3" fill="${i%2?'#c9812a':'#e2a548'}" transform="rotate(${i%2?22:-18} ${27+i*12.3} ${y+5})"/>`)],
  andalouse:coulis('#f3a06f'), poivre:coulis('#7d6650'), samourai:coulis('#ef6a2f'), algerienne:coulis('#d98a1f'), ketchup:coulis('#c9201d')
};
function dessineBurger(avec, neuf){
  const cles = Object.keys(COUCHES).filter(k=>avec.includes(k));
  const h = Math.max(150, 54 + 27 + cles.reduce((s,k)=>s+COUCHES[k][0]+1,0));
  let y = h - 27, s = `<rect x="18" y="${y}" width="164" height="25" rx="11" fill="#d98f3d"/>`;
  for (const k of cles){ y -= COUCHES[k][0]+1; s += `<g${k===neuf?' class="tombe"':''}>${COUCHES[k][1](y)}</g>`; }
  s += `<g${neuf?' class="saute"':''}><path fill="#e5a04a" d="M16 ${y}v-8C16 ${y-38} 52 ${y-52} 100 ${y-52}s84 14 84 44v8q0 1-4 1H20q-4 0-4-1z"/>`
    + [[62,-34],[88,-42],[116,-40],[142,-31],[102,-26]].map(([a,b])=>`<ellipse cx="${a}" cy="${y+b}" rx="5" ry="3" fill="#fff0cd"/>`).join('') + '</g>';
  return `<svg viewBox="0 0 200 ${h}" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${s}</svg>`;
}

/* La crêpe vue de dessus */
const pose = (pts,f) => pts.map(([x,y,a=0])=>`<g transform="translate(${x} ${y}) rotate(${a})">${f}</g>`).join('');
const nappe = c => `<path fill="${c}" d="M58 66q20-12 42-6 24-8 42 6 10 18 2 36 6 22-6 38-20 10-40 4-22 8-38-4-12-18-4-36-6-20 2-38z"/>`;
const filet = (c,l=6) => `<path d="M62 78q10-12 18 2t18 0 18 0 20-2M62 102q10-12 18 2t18 0 18 0 22-2M64 126q10-12 18 2t18 0 18 0 18-2" fill="none" stroke="${c}" stroke-width="${l}" stroke-linecap="round"/>`;
const SUR_CREPE = {
  tartiner:nappe('#5b2d17')+'<path d="M76 84q24-14 46 0M72 104q28-14 56 0M78 124q22-12 44 0" fill="none" stroke="#7c4527" stroke-width="5" stroke-linecap="round"/>',
  confiture:nappe('#b51f3a')+pose([[80,84],[118,92],[96,118],[126,124]],'<circle r="5" fill="#dd4c63"/>'),
  chevre:pose([[80,82],[122,86],[84,126],[124,124]],'<circle r="16" fill="#e9e1cf"/><circle r="13" fill="#fffdf5"/>'),
  champignon:pose([[76,80,-15],[106,74,10],[132,92,30],[74,112,-35],[104,106,0],[126,126,20],[90,134,-10]],'<path d="M-13 1q0-13 13-13T13 1q0 3-4 3H4v8h-8V4h-5q-4 0-4-3z" fill="#d8b892" stroke="#8d6743" stroke-width="2"/>'),
  confit:pose([[76,78],[112,74,30],[132,100,80],[78,112,-20],[106,116,15],[88,136,40],[126,134,-30]],'<path d="M-10 0q5-9 10 0t10 0" fill="none" stroke="#9a5a1c" stroke-width="7" stroke-linecap="round"/><path d="M-10 0q5-9 10 0t10 0" fill="none" stroke="#efc277" stroke-width="4" stroke-linecap="round"/>'),
  raclette:nappe('#f7dc86'),
  emmental:nappe('#ffd766')+pose([[72,80,20],[104,72,-30],[130,92,40],[74,116,-20],[112,128,15],[132,122,70],[96,100,-50]],'<rect x="-9" y="-2" width="18" height="4" rx="2" fill="#fff0b8"/>'),
  jambon:pose([[76,82,-15],[124,86,20],[82,124,25],[126,126,-20]],'<path d="M-20-8q20-12 40 0 4 10-2 18-18 8-36 0-6-8-2-18z" fill="#f2a0a0"/><path d="M-12 0q12-6 24 0" fill="none" stroke="#fbd0cc" stroke-width="3"/>'),
  serrano:pose([[80,84,-25],[122,92,15],[96,124,-5]],'<path d="M-24-4q10-10 24-4t24-2q4 10-4 14-14 8-26 2-14 2-18-10z" fill="#a8323a"/><path d="M-16 0q10-5 18 0t16-1" fill="none" stroke="#efb0a6" stroke-width="3"/>'),
  saumon:pose([[78,80,10],[116,76,-25],[134,106,30],[74,112,-10],[104,112,40],[118,138,5],[84,140,-30]],'<rect x="-10" y="-9" width="20" height="18" rx="4" fill="#f58a5e"/><path d="M-7-3q7 4 14 0M-7 4q7 4 14 0" fill="none" stroke="#ffc9ad" stroke-width="2"/>'),
  lard:pose([[80,86,-20],[122,92,25],[92,128,10]],'<path d="M-22 0q11-9 22 0t22 0" fill="none" stroke="#b8402f" stroke-width="11" stroke-linecap="round"/><path d="M-21 0q11-9 22 0t21 0" fill="none" stroke="#f4b9a0" stroke-width="3"/>'),
  oeuf:'<path d="M78 82q24-16 42 0 16 16 4 34-20 18-42 6-18-20-4-40z" fill="#fff"/><circle cx="101" cy="101" r="12" fill="#f6a21b"/><circle cx="97" cy="97" r="3.5" fill="#ffd27a"/>',
  tomate:pose([[70,98],[132,78],[110,140]],'<circle r="12" fill="#dd3b2c"/><circle r="8" fill="#f0705c"/><path d="M0-8V8M-8 0H8" stroke="#dd3b2c" stroke-width="3"/>'),
  frais:pose([[92,92],[124,112],[84,122],[112,84]],'<path d="M-11 2q-2-10 8-10 12-2 13 8-2 9-11 8-9 1-10-6z" fill="#fff"/><path d="M-5 0q4-5 9-1" fill="none" stroke="#d9dfe4" stroke-width="2"/>'),
  roquette:pose([[92,78,20],[120,112,-50],[76,120,70],[100,138,-15]],'<path d="M-14 0q4-7 9-3 3-7 9-2 8-2 10 5-2 7-10 5-6 5-9-2-5 4-9-3z" fill="#3f8f3a"/>'),
  parmesan:pose([[98,96,15],[126,128,-35],[76,100,50],[112,72,-10],[90,138,5]],'<path d="M-11-3 10-5 12 3-8 5z" fill="#fff3c9" stroke="#e0c476"/>'),
  oignon:pose([[88,74],[134,128],[70,126]],'<circle r="9" fill="none" stroke="#9a4a86" stroke-width="3"/><circle r="5" fill="none" stroke="#d9a3cd" stroke-width="2"/>'),
  frits:pose([[72,76,20],[92,102,-30],[118,80,50],[134,100,-15],[106,126,25],[80,136,-50],[126,138,10],[100,84,-10]],'<rect x="-8" y="-3.5" width="16" height="7" rx="3" fill="#b8701d"/><rect x="-6" y="-2.5" width="11" height="3" rx="1.5" fill="#e2a548"/>'),
  ciboulette:pose([[80,94,30],[108,98,-40],[128,84,60],[94,134,-20],[122,126,20],[70,108,80],[104,72,10]],'<rect x="-7" y="-1.7" width="14" height="3.4" rx="1.7" fill="#3f8a34"/>'),
  noix:pose([[88,70,10],[134,104,40],[102,104,-20],[68,104,70],[102,138,0]],'<path d="M-9 0q0-9 9-7 9-2 9 7t-9 7q-9 2-9-7zM0-6V6" fill="#c08a4e" stroke="#7c4f24" stroke-width="2"/>'),
  miel:filet('#e9a11b',4), chocolat:filet('#3f1d0e',7), erable:filet('#b5561a',5),
  canne:pose([[72,76],[90,70],[112,78],[130,74],[78,96],[100,92],[122,98],[136,110],[70,118],[92,114],[112,120],[84,134],[104,138],[126,134]],'<rect x="-3" y="-3" width="6.5" height="6.5" rx="1.5" fill="#a8621f" transform="rotate(25)"/>'),
  impalpable:pose([[78,82],[106,76],[130,92],[90,104],[118,108],[74,122],[102,132],[128,128]],'<circle r="14" fill="#fff" opacity=".55"/><circle r="7" fill="#fff" opacity=".8"/>'),
  speculoos:'<g transform="translate(100 102) scale(.74) translate(-100 -102)">'+nappe('#c98443')+'</g>'+pose([[80,92,20],[90,82,-30],[116,90,45],[126,98,10],[92,118,60],[112,114,-15],[84,126,30],[120,126,-40],[104,130,15]],'<path d="M-6-4 5-5 7 3-3 5z" fill="#e0a868" stroke="#8a4a18"/>'),
  chantilly:'<path d="M78 120q-10-14 6-20-2-14 12-14 4-12 10 0 14 0 10 14 16 6 6 20-22 12-44 0z" fill="#fff" stroke="#d9dfe4" stroke-width="2"/><path d="M84 112q16 8 32 0M90 99q10 5 20 0" fill="none" stroke="#d9dfe4" stroke-width="2.5" stroke-linecap="round"/>',
  glace:'<circle cx="122" cy="120" r="21" fill="#fff1c2" stroke="#e8cf86" stroke-width="2"/><path d="M110 112q6-8 14-8" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>',
  citron:pose([[136,136,-20]],'<circle r="16" fill="#f4cf2e"/><circle r="12.5" fill="#fff6c4"/><path d="M0-11V11M-9.5-5.5 9.5 5.5M-9.5 5.5 9.5-5.5" stroke="#f4cf2e" stroke-width="3"/>')
};
const NAPPES = ['raclette','emmental','tartiner','speculoos','confiture']; // toujours sous le reste
function dessineCrepe(avec, neuf){
  return `<svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="98" fill="#d99f4c"/><circle cx="100" cy="100" r="92" fill="#f5d08a"/>`
    + pose([[60,24],[132,20],[20,78],[22,132],[180,88],[172,140],[66,178],[134,180]],'<ellipse rx="7" ry="5" fill="#d9a050" opacity=".6"/>')
    + '<g transform="translate(100 102) scale(1.45) translate(-101 -106)">'
    + [...NAPPES, ...Object.keys(SUR_CREPE).filter(k=>!NAPPES.includes(k))].filter(k=>avec.includes(k)).map(k=>`<g${k===neuf?' class="tombe"':''}>${SUR_CREPE[k]}</g>`).join('')
    + '</g></svg>';
}
const DESSIN = {burger:dessineBurger, crepe:dessineCrepe, sucree:dessineCrepe};

let langue = 0; // 0 = français, 1 = néerlandais
const tr = t => t[langue];
const $ = id => document.getElementById(id);
const memoire = {
  lis(k){ try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
  ecris(k,v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};

/* Base des commandes. Cette clé est publique : elle ne permet que les actions prévues dans la base (envoyer, suivre, annuler), le reste demande le code du chef */
const BASE = 'https://zopzlmxgjpotlpqltoii.supabase.co/rest/v1/rpc/';
const CLE_PUBLIQUE = 'sb_publishable_HPnh094HCycOOBOvSlI65g_963AwRGR';
async function appelle(action, donnees){
  const r = await fetch(BASE+action, {method:'POST', headers:{apikey:CLE_PUBLIQUE,'Content-Type':'application/json'}, body:JSON.stringify(donnees), signal:AbortSignal.timeout(10000)});
  const t = await r.text(), d = t ? JSON.parse(t) : null;
  if (!r.ok) throw Object.assign(new Error(d && d.message || r.status), {code:d && d.code});
  return d;
}

/* Petit carillon. Les téléphones n'autorisent le son qu'après un premier toucher de l'écran */
let audio;
function prepareSon(){ try { audio = audio || new (window.AudioContext || window.webkitAudioContext)(); if (audio.state!=='running') audio.resume(); } catch {} }
addEventListener('pointerdown', prepareSon);
function sonne(notes){
  if (!audio) return;
  notes.forEach((f,i)=>{
    const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + i*.18;
    o.frequency.value = f; g.gain.setValueAtTime(.0001,t); g.gain.exponentialRampToValueAtTime(.4,t+.02); g.gain.exponentialRampToValueAtTime(.0001,t+.6);
    o.connect(g).connect(audio.destination); o.start(t); o.stop(t+.65);
  });
}
