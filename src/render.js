/* ---------- 图形：特工头像、图标、插画 ---------- */
const ICONS={
  play:'<path d="M8 5v14l11-7z" fill="currentColor"/>',eye:'<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
  book:'<path d="M4 5.5C6.5 4 9.5 4 12 6c2.5-2 5.5-2 8-.5V19c-2.5-1.5-5.5-1.5-8 .5-2.5-2-5.5-2-8-.5zM12 6v13.5"/>',gear:'<circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1"/>',
  menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',full:'<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.7 2.2c-.8.5-1.2 1-1.2 1.9M12 17h.01"/>',
  send:'<path d="M4 12l16-8-6 16-3-7z"/>',lock:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  chat:'<path d="M4 5.5h16v10.5H10l-5 4v-4H4z"/>',redo:'<path d="M4.5 12a7.5 7.5 0 1 0 2.3-5.4M4.5 4v5h5"/>',copy:'<rect x="8" y="8" width="11" height="11" rx="2"/><path d="M5 15V6a1 1 0 0 1 1-1h9"/>',
  next:'<path d="M5 12h14M13 6l6 6-6 6"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',home:'<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>',bulb:'<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.3 1 2.1h5c0-.8.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
  hist:'<path d="M3.500 12a8.500 8.500 0 1 0 2.600-6.100L3.500 8.300M3.500 3.500v4.800h4.800M12 7.500V12l3.200 2"/>',chip:'<rect x="6.500" y="6.500" width="11" height="11" rx="2.500"/><path d="M10 3v3.500M14 3v3.500M10 17.500V21M14 17.500V21M3 10h3.500M3 14h3.500M17.500 10H21M17.500 14H21"/>',file:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',dice:'<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M9 9h.01M15 15h.01M15 9h.01M9 15h.01M12 12h.01"/>',chev:'<path d="M9 6l6 6-6 6"/>',share:'<path d="M12 15V4M8 8l4-4 4 4M5 13v6h14v-6"/>',group:'<circle cx="9" cy="8.5" r="3.2"/><path d="M3 19.5c0-3.4 2.7-5.6 6-5.6s6 2.2 6 5.6"/><circle cx="17.2" cy="9.5" r="2.5"/><path d="M17 14c2.4.3 4 2 4 4.6"/>'};
const ic=n=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${ICONS[n]}</svg>`;

/* 每个座位的特工各有长相：帽子、眼镜、发型、胡子、外套。无描边的分层色块，靠明暗做立体感 */
const LOOK={R:[{hat:'beret',hc:'gHat',gl:'cat',hair:'bob',hcol:'#6d3520',lips:1,coat:'gCamel'},{hat:'cap',hc:'gCamel',gl:'round',coat:'gSuit',scarf:1,skin:2,hair:'short',hcol:'#2a2020'},
    {hat:'panama',hc:'gIvory',gl:'bar',hair:'short',hcol:'#1d1a1c',coat:'gIvory'},{hat:'fedora',hc:'gCamel',gl:'mono',stache:1,coat:'gCamel',skin:2}],
  B:[{hat:'fedora',hc:'gHat',gl:'bar',stache:1,coat:'gSuit'},{hat:'bowler',hc:'gHat',gl:'mono',coat:'gSuit',skin:2,scarf:1},
    {hat:'beret',hc:'gIvory',gl:'round',hair:'bob',hcol:'#2a1c1a',lips:1,coat:'gIvory'},{hat:'cap',hc:'gHat',gl:'bar',stubble:1,coat:'gCamel',hair:'short',hcol:'#3a2a20'}]};
function agent(o){
  const H=`url(#${o.hc})`,C=`url(#${o.coat})`,dark=o.hc==='gHat',band=dark?'url(#gGold)':'#262938',sk=o.skin===2?['url(#gSkin2)','#c98f62','#b77c52']:['url(#gSkin)','#e3b089','#c98d68'];
  const hat={
    fedora:`<g transform="rotate(-6 50 24)"><ellipse cx="50" cy="25.5" rx="31.5" ry="6.4" fill="${H}"/><ellipse cx="50" cy="25.5" rx="31.5" ry="6.4" fill="#000" opacity=".34"/><path d="M32 25C31 9 36 3.5 43 5.2Q50 8.6 57 5.2C64 3.5 69 9 68 25Z" fill="${H}"/><path d="M52 6.8Q54.5 6.6 57 5.2C64 3.500 69 9 68 25H52Z" fill="#000" opacity=".2"/><path d="M32 25c-.2-3 0-5.600.5-8.200Q50 12.2 67.500 16.800c.5 2.600.7 5.200.5 8.200Q50 19.400 32 25Z" fill="${band}"/><path d="M36 17C36 10.500 38.500 7.800 42.500 7.400" stroke="#fff" stroke-opacity=".22" stroke-width="2" fill="none" stroke-linecap="round"/></g>`,
    panama:`<g transform="rotate(-4 50 24)"><ellipse cx="50" cy="26" rx="34" ry="6.6" fill="${H}"/><ellipse cx="50" cy="27.400" rx="30" ry="4.200" fill="#000" opacity=".16"/><path d="M32 25C31 9 36 3.5 43 5.2Q50 8.6 57 5.2C64 3.5 69 9 68 25Z" fill="${H}"/><path d="M52 6.8Q54.5 6.6 57 5.2C64 3.5 69 9 68 25H52Z" fill="#000" opacity=".12"/><path d="M32 25c-.2-3 0-5.6.5-8.2Q50 12.2 67.5 16.8c.5 2.6.7 5.2.5 8.2Q50 19.4 32 25Z" fill="${band}"/><path d="M36 17C36 10.5 38.5 7.8 42.5 7.4" stroke="#fff" stroke-opacity=".5" stroke-width="2" fill="none" stroke-linecap="round"/></g>`,
    beret:`<path d="M24.500 27.500C18 8 62-2.500 76.500 13.500C83 22 65 27 48 27C38 27 28 31.500 24.500 27.500Z" fill="${H}"/><path d="M52 4.600C64 3.600 74 9.500 76.500 14.500C79.500 21 68 25.200 56 26.200Z" fill="#000" opacity="${dark?.4:.14}"/><path d="M30 14C36 7.500 46 5 54 5.200" stroke="#fff" stroke-opacity="${dark?.2:.55}" stroke-width="2.200" fill="none" stroke-linecap="round"/><path d="M26 27.200Q49 20.500 72.500 21.500" stroke="${band}" stroke-width="3" fill="none"/><path d="M50 4.400l2.800-6" stroke="${dark?'#2c3042':'#bdb39c'}" stroke-width="3" stroke-linecap="round"/><circle cx="33.500" cy="20.500" r="2.600" fill="url(#gGold)"/><circle cx="33" cy="20" r=".9" fill="#fff" opacity=".8"/>`,
    cap:`<path d="M84.500 26.500Q78.500 32.500 66 28.200L60 22Q74 20.500 84.500 26.500Z" fill="${H}"/><path d="M84.500 26.500Q78.500 32.500 66 28.200L60 22Q74 20.500 84.500 26.500Z" fill="#000" opacity=".4"/><path d="M28.500 27.500C26 6 70.500 3.500 72 22.500Q50 17 28.500 27.500Z" fill="${H}"/><path d="M52 7.200C64 7.600 71.500 13.500 72 22.500Q62 20 52 19.800Z" fill="#000" opacity=".2"/><path d="M50 7Q43.500 15 41.500 22.800M50 7Q58.500 13.500 61.500 20.600" stroke="#000" stroke-opacity=".28" stroke-width="1" fill="none"/><path d="M33 18C34.500 12.500 39 9.200 44.500 8.200" stroke="#fff" stroke-opacity="${dark?.2:.4}" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="50" cy="7" r="2" fill="${band}"/><path d="M29 25.200Q50 17.200 71.800 21.200" stroke="${band}" stroke-width="2.600" fill="none"/>`,
    bowler:`<ellipse cx="50" cy="25.500" rx="27.500" ry="5.400" fill="${H}"/><ellipse cx="50" cy="25.500" rx="27.500" ry="5.400" fill="#000" opacity=".34"/><path d="M33 25C33-1.500 67-1.500 67 25Z" fill="${H}"/><path d="M52 5.200C61 6 67 12.500 67 25H52Z" fill="#000" opacity=".2"/><path d="M33 25c0-3 .1-5.200.6-7.400Q50 13.400 66.400 17.600c.5 2.200.6 4.400.6 7.400Q50 19.800 33 25Z" fill="${band}"/><path d="M37.500 17C38 11 41 7.500 45.500 6.500" stroke="#fff" stroke-opacity=".22" stroke-width="2" fill="none" stroke-linecap="round"/>`}[o.hat]||'';
  const glint='stroke="#fff" stroke-opacity=".7" stroke-width="1.5" stroke-linecap="round"';
  const gl={
    bar:`<path d="M31.200 36.800h17q1.500 0 1.500 1.500v2.700q0 6.200-8.700 6.200t-9.300-6.700z" fill="url(#gLens)"/><path d="M68.800 36.800h-17q-1.500 0-1.500 1.500v2.700q0 6.200 8.700 6.200t9.300-6.700z" fill="url(#gLens)"/><path d="M30.500 36h39v2.500h-39z" fill="#0c0d13"/><path d="M34.500 40.200l5.500-1.500M54.500 40.200l5.500-1.500" ${glint} fill="none"/>`,
    round:`<circle cx="41" cy="41.500" r="7.300" fill="url(#gLens)" stroke="url(#gGold)" stroke-width="1.400"/><circle cx="59" cy="41.500" r="7.300" fill="url(#gLens)" stroke="url(#gGold)" stroke-width="1.400"/><path d="M48.200 40.300q1.800-1.700 3.600 0M33.700 40.500l-2.700-1M66.300 40.500l2.700-1" stroke="#c9a45c" stroke-width="1.400" fill="none" stroke-linecap="round"/><path d="M37 39.500l4-2.300M55 39.500l4-2.300" ${glint} fill="none"/>`,
    cat:`<path d="M28.500 33.200L48.200 37Q48.500 47.200 40.500 47.200Q33 47.200 31.800 38.500Z" fill="url(#gLens)"/><path d="M71.500 33.200L51.800 37Q51.500 47.200 59.500 47.200Q67 47.200 68.200 38.500Z" fill="url(#gLens)"/><path d="M48 38.200h4" stroke="#0c0d13" stroke-width="2"/><circle cx="30.800" cy="34.600" r="1.100" fill="url(#gGold)"/><circle cx="69.200" cy="34.600" r="1.100" fill="url(#gGold)"/><path d="M35.500 40l6 1.200M58.500 41.200l6-1.200" ${glint} fill="none"/>`,
    eyes:`<ellipse cx="41.5" cy="42" rx="2.5" ry="2.9" fill="#17181f"/><ellipse cx="58.5" cy="42" rx="2.500" ry="2.900" fill="#17181f"/><circle cx="42.300" cy="41" r=".8" fill="#fff"/><circle cx="59.300" cy="41" r=".8" fill="#fff"/><path d="M36.500 36q5-2.800 9.500-.4M54 35.600q4.500-2.400 9.500.4" stroke="#17181f" stroke-width="2" fill="none" stroke-linecap="round"/>`,
    lash:`<ellipse cx="41.500" cy="42.300" rx="2.700" ry="3.200" fill="#17181f"/><ellipse cx="58.500" cy="42.300" rx="2.700" ry="3.200" fill="#17181f"/><circle cx="42.400" cy="41.200" r=".9" fill="#fff"/><circle cx="59.400" cy="41.200" r=".9" fill="#fff"/><path d="M36.600 41.600Q38.500 38 42 38.200 44.600 38.400 45.600 40.400M36.800 41.400l-2-1.300M63.400 41.600Q61.500 38 58 38.200 55.400 38.400 54.400 40.400M63.200 41.400l2-1.300" stroke="#17181f" stroke-width="1.500" fill="none" stroke-linecap="round"/><path d="M37 34.800q4.500-2.200 8.500-.5M54.500 34.300q4-1.700 8.500.5" stroke="${o.hcol||'#17181f'}" stroke-width="1.500" fill="none" stroke-linecap="round"/><ellipse cx="37" cy="48.500" rx="3" ry="1.700" fill="#e5735f" opacity=".32"/><ellipse cx="63" cy="48.500" rx="3" ry="1.700" fill="#e5735f" opacity=".32"/>`,
    mono:`<ellipse cx="41.500" cy="41.500" rx="2.300" ry="2.600" fill="#17181f"/><ellipse cx="58.500" cy="41.500" rx="2.300" ry="2.600" fill="#17181f"/><circle cx="42.200" cy="40.700" r=".7" fill="#fff"/><circle cx="59.200" cy="40.700" r=".7" fill="#fff"/><path d="M36.500 35.800q5-2.800 9.500-.4M54 35q4.500-2 9.500 1" stroke="#17181f" stroke-width="1.900" fill="none" stroke-linecap="round"/><circle cx="58.500" cy="41.500" r="7.800" fill="#fff" fill-opacity=".3" stroke="url(#gGold)" stroke-width="1.900"/><path d="M54.500 38.500l3-2" ${glint} fill="none"/><path d="M66.200 43.500Q71.500 55 67.500 69" stroke="#c9a45c" stroke-width="1.100" fill="none"/>`}[o.gl];
  const hairB=o.hair==='bob'?`<path d="M25.500 44C22.500 13 77.500 13 74.500 44L76 63.500Q68 68.500 62 62L62 40H38L38 62Q32 68.500 24 63.500Z" fill="${o.hcol}"/><path d="M62 40h12.500l1.500 23.500Q68 68.500 62 62Z" fill="#000" opacity=".22"/>`
    :o.hair==='long'?`<path d="M26 42C22 10 78 10 74 42C74.500 58 80 70 81 84Q72 90 62 84L62 40H38L38 84Q28 90 19 84C20 70 25.500 58 26 42Z" fill="${o.hcol}"/><path d="M62 40H74C74.500 58 80 70 81 84Q72 90 62 84Z" fill="#000" opacity=".2"/>`
    :o.hair==='bun'?`<circle cx="50" cy="11" r="8" fill="${o.hcol}"/><path d="M50 3a8 8 0 0 1 0 16q5-8 0-16z" fill="#000" opacity=".2"/><path d="M29.500 42C26 12 74 12 70.500 42L69 50H31Z" fill="${o.hcol}"/><path d="M43.500 14.500Q50 18 56.500 14.500" stroke="url(#gGold)" stroke-width="2.600" fill="none" stroke-linecap="round"/>`
    :o.hair==='pony'?`<path d="M66 18C84 16 92 32 87 50C85 60 88 66 91 71C80 72 74 64 75 52C76 42 73 34 66 32Z" fill="${o.hcol}"/><path d="M74 22C82 30 82 44 79 54C78 62 82 68 91 71C80 72 74 64 75 52C76 42 73 34 66 32Z" fill="#000" opacity=".2"/><path d="M29.500 42C26 12 74 12 70.500 42L69 48H31Z" fill="${o.hcol}"/>`:'';
  const hairF=o.hair==='bob'?`<path d="M31.500 41C31 34 33 29.500 37.500 27.500L37 44Q34.200 51 33.600 58.500 30.800 50 31.500 41Z" fill="${o.hcol}"/><path d="M68.500 41C69 34 67 29.500 62.500 27.500L63 44Q65.800 51 66.400 58.500 69.200 50 68.500 41Z" fill="${o.hcol}"/><path d="M34.200 32.500Q33 40 33.800 49" stroke="#fff" stroke-opacity=".22" stroke-width="1.200" fill="none" stroke-linecap="round"/>`
    :o.hair==='long'||o.hair==='bun'||o.hair==='pony'?`<path d="M31.200 41C29 20 38 12.500 50 12.500C62 12.500 71 20 68.800 41C67.500 34 64.500 30 59.500 26.500C52 32 41 33.500 34.800 32.500C33 35 31.800 38 31.200 41Z" fill="${o.hcol}"/><path d="M59.500 26.500C57 21 57 17 59 14C67 17.500 70.500 26 68.800 41C67.500 34 64.500 30 59.500 26.500Z" fill="#000" opacity=".18"/><path d="M36.500 24Q40 17.500 47 16" stroke="#fff" stroke-opacity=".3" stroke-width="1.800" fill="none" stroke-linecap="round"/>`
    :o.hair==='slick'?`<path d="M30.800 41C28 21 35 9.500 50 9C66 8.500 72.500 21 69.200 41C68 35 66.500 31 63 27.500C55 29.500 46 28 40.500 23.500C38.500 28 34.500 30 33.500 33.500Q32 37 30.800 41Z" fill="${o.hcol}"/><path d="M63 27.500C62 20 60 14.500 55 9.500C68 10.500 72 22 69.200 41C68 35 66.500 31 63 27.500Z" fill="#000" opacity=".2"/><path d="M37 19Q42 13 50 12.800" stroke="#fff" stroke-opacity=".28" stroke-width="2" fill="none" stroke-linecap="round"/>`
    :o.hair==='short'?`<path d="M31.500 41C31.400 34 33 29.500 36.500 27.200L36.200 36.500 33.400 43.500ZM68.500 41C68.600 34 67 29.500 63.500 27.200L63.800 36.500 66.600 43.500Z" fill="${o.hcol}"/>`:'';
  return `${hairB}<path d="M3.500 104C3.500 82.500 21 72.600 39 68.600" stroke="#ffe2a6" stroke-opacity=".75" stroke-width="2.600" fill="none" stroke-linecap="round"/><path d="M96.500 104C96.500 82.500 79 72.600 61 68.600" stroke="#a9c4ff" stroke-opacity=".6" stroke-width="2.600" fill="none" stroke-linecap="round"/>
<path d="M3 104C3 82 21 72 39 68L50 76 61 68C79 72 97 82 97 104Z" fill="${C}"/><path d="M50 76 61 68C79 72 97 82 97 104H50Z" fill="#000" opacity=".2"/><path d="M14 104C14 90 20 80 30 74" stroke="#fff" stroke-opacity=".14" stroke-width="1.600" fill="none" stroke-linecap="round"/>
<path d="M43.500 51h13v11.500q-6.500 5.500-13 0z" fill="${sk[1]}"/><path d="M43.500 55.500q6.500 5 13 0v-4.500h-13z" fill="#000" opacity=".16"/>
${o.scarf?`<path d="M35 63C42 70.500 58 70.500 65 63L67.500 71C58 79.500 42 79.500 32.500 71Z" fill="url(#gIvory)"/><path d="M50 69.500C56 69.500 61.500 67 65 63L67.500 71C63 75.500 56.500 77.800 50 77.800Z" fill="#000" opacity=".12"/><path d="M55 74l8-2.500 2.500 17-9 1.500z" fill="url(#gIvory)"/><path d="M57.200 82.500l8-1.600M56.600 86.500l8.600-1.600" stroke="#c13a2c" stroke-width="1.300" opacity=".75"/>`
    :`<path d="M43 58 50 80 57 58Z" fill="#f7f2e6"/><path d="M50 62.500l-3.200 3.300 1.700 3.300-2.500 9.900 4 5.500 4-5.500-2.500-9.900 1.700-3.300z" fill="url(#gGold)"/><path d="M50 62.500l3.200 3.300-1.700 3.300 2.500 9.900-4 5.500z" fill="#000" opacity=".16"/>`}
<path d="M39 68 44.200 57 50 79 41 89.500 30.500 73.500Z" fill="${C}"/><path d="M39 68 44.200 57 50 79 41 89.500 30.500 73.500Z" fill="#fff" opacity=".1"/><path d="M61 68 55.800 57 50 79 59 89.500 69.500 73.500Z" fill="${C}"/><path d="M61 68 55.800 57 50 79 59 89.500 69.500 73.500Z" fill="#000" opacity=".2"/>
<ellipse cx="31" cy="44.500" rx="2.900" ry="4.700" fill="${sk[1]}"/><ellipse cx="69" cy="44.500" rx="2.900" ry="4.700" fill="${sk[2]}"/>
<path d="M31.500 40C31.500 25 68.500 25 68.500 40C68.500 53.500 60 65 50 65C40 65 31.500 53.500 31.500 40Z" fill="${sk[0]}"/><path d="M53 27.200C62.500 28.500 68.500 33.500 68.500 40C68.500 53.500 60 65 50 65C57.500 60.500 60.500 50.500 59.500 40.500C59 34.500 57 30 53 27.200Z" fill="${sk[1]}" opacity=".6"/>
<ellipse cx="50" cy="29.800" rx="17.800" ry="4.800" fill="#6b3a22" opacity=".34"/><ellipse cx="40.500" cy="38" rx="8.500" ry="11" fill="url(#gKey)"/><circle cx="37" cy="51" r="5.200" fill="url(#gBlush)"/><circle cx="63" cy="51" r="5.200" fill="url(#gBlush)"/><path d="M42 61.500q8 5 16-.5" stroke="#fff" stroke-opacity=".28" stroke-width="1.100" fill="none" stroke-linecap="round"/>
${o.stubble?`<path d="M34.500 49.500C37.500 60 44 65 50 65C56 65 62.500 60 65.500 49.500C60 56 40 56 34.500 49.500Z" fill="#17181f" opacity=".17"/>`:''}
<path d="M50.600 44.500c1.900 3.300 1.600 5.500-1.500 6.200" stroke="${sk[2]}" stroke-width="1.500" fill="none" stroke-linecap="round"/>
${o.stache?'<path d="M38.200 55.400C43 50.500 47.200 51.600 50 54.200C52.800 51.600 57 50.500 61.800 55.400C56.500 57.900 53 57.400 50 55.600C47 57.400 43.500 57.900 38.200 55.400Z" fill="#17181f"/>'
    :o.lips?'<path d="M44.200 56.400q2.900-1.700 5.800-.3 2.900-1.400 5.800.3-2.300 3.700-5.800 3.700t-5.800-3.700z" fill="#c13a2c"/><path d="M44.200 56.400q5.800 1.500 11.600 0" stroke="#84201a" stroke-width=".8" fill="none"/>'
    :'<path d="M44.500 56.200q5.800 3.600 11.500-1" stroke="#8a4a3a" stroke-width="1.900" fill="none" stroke-linecap="round"/>'}
${hairF}${gl}${hat}`;
}
const CLOOK={ying:LOOK.R[0],bao:LOOK.R[1],hu:LOOK.R[2],zhen:LOOK.R[3],tao:LOOK.B[0],ya:LOOK.B[1],ge:LOOK.B[2],she:LOOK.B[3]};
/* 玩家自己的形象：前四个男，后四个女 */
const PL=[{hat:'fedora',hc:'gIvory',gl:'round',coat:'gSuit',hair:'short',hcol:'#2a2020'},{hat:'bowler',hc:'gCamel',gl:'bar',coat:'gCamel'},{gl:'eyes',hair:'slick',hcol:'#2b2024',coat:'gSuit'},{hat:'cap',hc:'gIvory',gl:'mono',coat:'gIvory',skin:2},
  {hat:'panama',hc:'gHat',gl:'cat',hair:'bob',hcol:'#3a2418',lips:1,coat:'gSuit'},{gl:'lash',hair:'long',hcol:'#3b2320',lips:1,coat:'gCamel'},{gl:'round',hair:'bun',hcol:'#241d22',lips:1,coat:'gIvory',scarf:1},{gl:'lash',hair:'pony',hcol:'#7a3f22',lips:1,coat:'gSuit',skin:2}];
const plOf=(s,i)=>PL[s.lk>=0&&s.lk<8?s.lk:i%4];
const lookOf=(T,i)=>{const s=S&&S.seats&&S.seats[T]?S.seats[T][i]:null,c=castOf(s);return c?CLOOK[c.id]:s&&!s.ai?plOf(s,i):LOOK[T][i]||LOOK[T][0]};
const face=(T,look,cls='')=>`<span class="av ${T} ${cls}"><svg viewBox="0 0 100 100" aria-hidden="true">${agent(look)}</svg></span>`;
const avatar=(T,i,cls='')=>face(T,lookOf(T,i),cls);
const seatIdx=(T,who)=>Math.max(0,S.seats[T].findIndex(s=>String(who).replace('（AI）','')===s.n));

const DF='font-family="JM Disp,PingFang SC,sans-serif"';
const HERO=`<svg viewBox="0 0 390 270" preserveAspectRatio="xMidYMax slice" role="img" aria-label="红队特工和蓝队特工隔着一封密信对峙">
<rect width="390" height="270" fill="url(#hNight)"/>
<g stroke="#dcb667" stroke-width="1" opacity=".3">${Array.from({length:25},(_,i)=>{const a=(-84+i*7)*Math.PI/180;return `<path d="M195 300L${(195+Math.sin(a)*420).toFixed(1)} ${(300-Math.cos(a)*420).toFixed(1)}"/>`}).join('')}</g>
<ellipse cx="92" cy="170" rx="150" ry="150" fill="url(#hR)"/><ellipse cx="298" cy="170" rx="150" ry="150" fill="url(#hB)"/>
<rect width="390" height="270" fill="url(#hDots)"/>
<g fill="none" stroke="#f3dfa6"><circle cx="195" cy="52" r="74" stroke-width="1" opacity=".5"/><circle cx="195" cy="52" r="86" stroke-width="5" stroke-dasharray="1.500 9.750" opacity=".55"/><circle cx="195" cy="52" r="98" stroke-width="1" opacity=".35"/></g>
<ellipse cx="195" cy="60" rx="110" ry="70" fill="url(#hSpot)"/>
<g class="br"><g transform="translate(-10 80) scale(1.94)">${agent(LOOK.R[0])}</g></g><g class="br b2"><g transform="translate(206 80) scale(1.94)">${agent(LOOK.B[0])}</g></g>
<rect y="170" width="390" height="100" fill="url(#hFloor)"/>
${[3,1,4].map((n,i)=>`<g transform="translate(${153+i*42} 44) rotate(${[-6,2,-3][i]})"><rect x="-15" y="-18" width="34" height="46" rx="8" fill="#000" opacity=".35"/><rect x="-17" y="-23" width="34" height="46" rx="8" fill="url(#gDial)" stroke="url(#gGold)" stroke-width="1.600"/><rect x="-14" y="-20" width="28" height="19" rx="5" fill="#fff" opacity=".06"/><path d="M-16 0h32" stroke="#000" stroke-opacity=".6" stroke-width="1.400"/><text y="12" text-anchor="middle" ${DF} font-size="33" fill="url(#gGold)">${n}</text></g>`).join('')}
<g class="br b3"><g transform="translate(195 212) rotate(-6)"><rect x="-43" y="-25" width="94" height="62" rx="5" fill="#000" opacity=".4"/><rect x="-47" y="-31" width="94" height="62" rx="5" fill="url(#gPaper)"/><path d="M-47 31L-8 -2M47 31L8 -2" stroke="#b9ad92" stroke-width="1.200"/><path d="M-47 -28Q-47 -31 -43 -31H43Q47 -31 47 -28L4 7Q0 10 -4 7Z" fill="#f4eddc" stroke="#b9ad92" stroke-width="1.200" stroke-linejoin="round"/><circle cy="8" r="12.500" fill="#000" opacity=".25" transform="translate(1.500 2)"/><circle cy="8" r="12.500" fill="url(#gCardR)"/><circle cy="8" r="9.200" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1"/><text y="13" text-anchor="middle" font-size="13" font-weight="900" fill="#fbeedd">密</text></g></g>
</svg>`;
const CUP=`<svg class="cup" viewBox="0 0 120 110" aria-hidden="true"><path d="M31 24H14v6a17 17 0 0 0 20 17M89 24h17v6a17 17 0 0 1-20 17" fill="none" stroke="url(#gGold)" stroke-width="5"/><path d="M30 10h60v30a30 30 0 0 1-60 0z" fill="url(#gGold)"/><path d="M60 10h30v30a30 30 0 0 1-30 30z" fill="#7a5417" opacity=".3"/><path d="M38 18v20a22 22 0 0 0 6 15" stroke="#fff" stroke-width="4.500" fill="none" stroke-linecap="round" opacity=".65"/><path d="M52 70h16l3 15H49z" fill="url(#gGold)"/><path d="M60 70h8l3 15H60z" fill="#7a5417" opacity=".3"/><rect x="33" y="85" width="54" height="15" rx="5" fill="url(#gDial)"/><rect x="33.600" y="85.600" width="52.800" height="13.800" rx="4.400" fill="none" stroke="url(#gGold)" stroke-width="1.200"/></svg>`;

/* 教程插画的小零件 */
const P={
  svg:(bg,inner)=>`<svg viewBox="0 0 320 280" aria-hidden="true"><rect width="320" height="280" fill="${bg}"/><rect width="320" height="280" fill="url(#hDots)"/>${inner}</svg>`,
  card:(x,y,n,w,col='#cf3427',r=0)=>`<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-24" y="-32" width="54" height="72" rx="10" fill="#000" opacity=".22"/><rect x="-27" y="-36" width="54" height="72" rx="10" fill="${col==='#2257d4'?'url(#gCardB)':'url(#gCardR)'}" stroke="#191a20" stroke-opacity=".55" stroke-width="1.200"/><path d="M-27 12h54v14a10 10 0 0 1-10 10h-34a10 10 0 0 1-10-10z" fill="#000" opacity=".2"/><text y="-4" text-anchor="middle" ${DF} font-size="32" fill="#fff">${n}</text><text y="27" text-anchor="middle" font-size="14" font-weight="700" fill="#fff">${w}</text></g>`,
  dial:(x,y,n)=>`<g transform="translate(${x} ${y})"><rect x="-16" y="-20" width="32" height="40" rx="8" fill="url(#gDial)" stroke="url(#gGold)" stroke-width="1.400"/><path d="M-14 0h28" stroke="#000" stroke-opacity=".55" stroke-width="1.4"/><text y="11" text-anchor="middle" ${DF} font-size="29" fill="#ffcf33">${n}</text></g>`,
  slip:(x,y,t,r=0,w=108)=>`<g transform="translate(${x} ${y}) rotate(${r})"><rect x="${-w/2}" y="-14" width="${w}" height="28" rx="8" fill="url(#gPaper)" stroke="#191a20" stroke-opacity=".55" stroke-width="1.200"/><text y="5.5" text-anchor="middle" font-size="15" font-weight="700" fill="#191a20">${t}</text></g>`,
  tok:(x,y,k)=>`<g transform="translate(${x} ${y})">${k?'<rect x="-21" y="-21" width="42" height="42" rx="10" fill="url(#gDial)" stroke="url(#gGold)" stroke-width="1.400"/>':'<circle r="22" fill="url(#gGold)" stroke="#191a20" stroke-opacity=".55" stroke-width="1.200"/><circle r="16" fill="none" stroke="#191a20" stroke-opacity=".5" stroke-width="1.5" stroke-dasharray="3 3"/>'}<text y="6" text-anchor="middle" font-size="17" font-weight="900" fill="${k?'#fff':'#191a20'}">${k?'误':'截'}</text></g>`,
  face:(T,i,x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})">${agent(LOOK[T][i])}</g>`,
  mark:(x,y,ok)=>`<g transform="translate(${x} ${y})"><circle r="13" fill="${ok?'#11804a':'#c22f22'}" stroke="#191a20" stroke-opacity=".55" stroke-width="1.200"/><path d="${ok?'M-6 0l4 5 8-9':'M-5 -5l10 10M5 -5l-10 10'}" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`,
  /* 对话泡：tx 是尾巴的横坐标，d 是尾巴朝下还是朝上 */
  say:(x,y,w,h,tx)=>`<path d="M${x} ${y+10}q0-10 10-10h${w-20}q10 0 10 10v${h-20}q0 10-10 10H${tx+8}l-10 12 1-12H${x+10}q-10 0-10-10z" fill="#fff" stroke="#191a20" stroke-opacity=".5" stroke-width="1.200"/>`,
  arrow:(x,y,r=0,c='#191a20')=>`<path transform="translate(${x} ${y}) rotate(${r})" d="M-12-5H1v-7L14 0 1 12V5h-13z" fill="${c}" stroke="#fff" stroke-width="1.500"/>`,
  at:(x,y,k,inner)=>`<g transform="translate(${x} ${y}) scale(${k})">${inner}</g>`,
  txt:(x,y,t,fill='#191a20',size=15)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="900" fill="${fill}">${t}</text>`};
const W4=['灯塔','熊猫','火车','蜡烛'];
const W5=['外卖','高考','红包','闹钟'];
const TUT=[
  {t:'一眼看懂',pic:P.svg('#efe3c4',
    `<rect x="162" width="158" height="118" fill="#f8efd9"/><rect y="118" width="162" height="112" fill="url(#gCardR)"/><rect x="162" y="118" width="158" height="112" fill="url(#gCardB)"/><rect y="230" width="320" height="50" fill="#171925"/><path d="M162 0v230M0 118h320" stroke="#fff" stroke-width="4"/>`
    +[0,1,2,3].map(i=>P.at(25+i*36,38,.6,P.card(0,0,i+1,W4[i]))).join('')
    +[3,1,4].map((n,i)=>P.at(45+i*34,91,.86,P.dial(0,0,n))).join('')
    +P.slip(246,25,'春运回家',0,112)+P.slip(246,59,'海边站岗',0,112)+P.slip(246,93,'生日许愿',0,112)
    +P.face('R',1,-12,146,.86)+P.say(68,128,84,36,82)+[3,1,4].map((n,i)=>P.at(86+i*24,146,.62,P.dial(0,0,n))).join('')+P.mark(118,202,1)
    +P.face('B',0,243,146,.86)+P.say(168,128,84,36,238)+[3,2,1].map((n,i)=>P.at(186+i*24,146,.62,P.dial(0,0,n))).join('')+P.mark(206,202,0)
    +P.arrow(163,59)+P.arrow(162,119,90)
    +P.at(38,255,.66,P.tok(0,0,0))+P.at(70,255,.66,P.tok(0,0,0))+P.txt(112,261.5,'赢','#e6c47a',18)+P.at(200,255,.66,P.tok(0,0,1))+P.at(232,255,.66,P.tok(0,0,1))+P.txt(274,261.5,'输','#fff',18))},
  {t:'看密码，写三句线索',pic:P.svg('#efe3c4',
    P.card(46,48,1,W4[0])+P.card(122,48,2,W4[1])+P.card(198,48,3,W4[2])+P.card(274,48,4,W4[3])
    +`<g fill="none" stroke="#a3241a" stroke-width="3" stroke-dasharray="2 6" stroke-linecap="round"><path d="M198 92C198 118 66 102 62 126"/><path d="M46 92C46 118 158 104 160 126"/><path d="M274 92C274 112 262 112 258 126"/></g>`
    +[[62,3],[160,1],[258,4]].map(([x,n])=>P.at(x,152,1.2,P.dial(0,0,n))+P.arrow(x,195,90)).join('')
    +P.slip(62,234,'春运回家',-2,94)+P.slip(160,240,'海边站岗',1,94)+P.slip(258,234,'生日许愿',-1,94))},
  {t:'队友猜编号，猜错记「误」',pic:P.svg('#a82e22',`<circle cx="80" cy="190" r="140" fill="#c13a2c"/>`
    +P.at(104,34,.7,P.card(0,0,1,W4[0]))+P.at(148,34,.7,P.card(0,0,2,W4[1]))+P.at(192,34,.7,P.card(0,0,3,W4[2]))+P.at(236,34,.7,P.card(0,0,4,W4[3]))
    +P.face('R',1,-6,120,1.6)+P.say(140,80,166,86,152)+P.slip(200,102,'春运回家',0,96)+P.at(276,102,.9,P.dial(0,0,3))+P.txt(222,150,'火车！3 号','#a3241a',19)
    +P.mark(186,216,1)+P.txt(236,223,'过关','#fff',19)+P.mark(186,254,0)+P.at(236,252,.8,P.tok(0,0,1)))},
  {t:'对手偷听，猜中得「截」',pic:P.svg('#23479a',`<circle cx="160" cy="210" r="150" fill="#2d58b3"/>`
    +P.slip(160,30,'春运回家',-2,120)+`<g fill="none" stroke="#fff" stroke-width="4" opacity=".45" stroke-linecap="round"><path d="M122 58q38 22 76 0M106 72q54 34 108 0"/></g>`
    +P.face('B',0,-10,130,1.5)+P.face('B',1,180,130,1.5)
    +P.say(18,96,72,34,56)+P.txt(54,119,'2 号？','#191a20',17)+P.say(230,96,72,34,262)+P.txt(266,119,'3 号！','#191a20',17)
    +P.arrow(160,150,90,'#dcb667')+P.at(160,196,1.25,P.tok(0,0,0)))},
  {t:'先截两次就赢，先误两次就输',pic:P.svg('#171925',`<rect y="140" width="320" height="140" fill="#2a2d3b"/>`
    +P.at(62,70,1.5,P.tok(0,0,0))+P.at(136,70,1.5,P.tok(0,0,0))+P.arrow(192,70,0,'#dcb667')+P.at(214,18,.95,CUP.replace('<svg class="cup"','<svg width="96" height="100"'))
    +P.at(62,210,1.5,P.tok(0,0,1))+P.at(136,210,1.5,P.tok(0,0,1))+P.arrow(192,210,0,'#fff')+P.at(258,210,2.200,P.mark(0,0,0)))},
  {t:'转个弯，只让队友听懂',pic:P.svg('#efe3c4',`<rect y="140" width="320" height="140" fill="#dfe9d5"/>`
    +P.at(48,72,1.150,P.card(0,0,1,W4[0]))+P.slip(168,50,'发光的塔',0,120)+P.face('B',0,238,30,.86)+P.txt(168,100,'对手也懂了','#a3241a',16)+P.mark(296,118,0)
    +P.at(48,212,1.150,P.card(0,0,1,W4[0]))+P.slip(168,190,'海边站岗',0,120)+P.face('R',1,238,168,.86)+P.txt(168,240,'只有队友懂','#11804a',16)+P.mark(296,256,1))},
  {t:'开个话题，三条一起说',pic:P.svg('#efe3c4',`<rect y="150" width="320" height="130" fill="#dfe9d5"/>`
    +[0,1,2,3].map(i=>P.at(46+i*76,44,.86,P.card(0,0,i+1,W5[i]))).join('')
    +`<g transform="translate(160 108)"><rect x="-86" y="-17" width="172" height="34" rx="17" fill="url(#gGold)" stroke="#a87f35"/></g>`+P.txt(160,115,'一年里有几天？','#3a2a08',19)
    +`<g fill="none" stroke="#a3241a" stroke-width="3" stroke-dasharray="2 6" stroke-linecap="round">${[46,122,274].map((x,i)=>`<path d="M${x} 78V${i===1?90:138}"/>`).join('')}<path d="M122 126V140"/></g>`
    +P.slip(46,164,'偶尔',-2,70)+P.slip(122,166,'就一天',1,74)+P.slip(274,164,'每天',2,70)
    +P.face('R',1,14,196,.8)+P.txt(118,246,'一量就知道','#11804a',16)+P.mark(54,266,1)
    +P.face('B',0,180,196,.8)+P.txt(272,246,'等于没说','#a3241a',16)+P.mark(222,266,0))},
  {t:'和朋友玩：开房间，报号码',pic:P.svg('#171925',`<g transform="translate(160 46)"><rect x="-96" y="-28" width="192" height="56" rx="14" fill="url(#gDial)" stroke="#ffcf33" stroke-width="3"/><text y="15" text-anchor="middle" ${DF} font-size="42" letter-spacing="10" fill="#ffcf33">4827</text></g><g stroke="#dcb667" stroke-width="2.500" stroke-dasharray="3 6" fill="none"><path d="M160 76v28M110 76Q60 84 56 108M210 76q50 8 54 32"/></g>`
     +[[56,'R',0],[160,'B',0],[264,'R',2]].map(([x,T,i])=>`<g transform="translate(${x} 176)"><rect x="-43" y="-66" width="86" height="148" rx="14" fill="#0c0d12" stroke="#fff" stroke-width="3"/><rect x="-36" y="-54" width="72" height="124" rx="7" fill="${T==='R'?'url(#gCardR)':'url(#gCardB)'}"/><g transform="translate(-37 -32) scale(.74)">${agent(LOOK[T][i])}</g></g>`).join(''))}];

/* ---------- 等 AI 时的俏皮话 ----------
   纯属好玩，和 AI 实际在做什么没有关系；只在各自的页面上换，不进对局状态 */
const REELS={
  encrypt:['正在给词语套上假胡子','正在把真话折成纸飞机','正在和输入法吵架','正在偷看隔壁桌的菜单','正在给线索喷隐形墨水','正在翻祖传的歇后语','正在把答案藏进鞋底','正在排练若无其事的表情','正在删掉第八个冷笑话','正在给密码本换封皮','正在请教楼下大爷','正在给废话镀金','正在把重点画成重点','正在用左手写字防追踪','正在往线索里掺水','正在憋一个大的'],
  decode:['正在翻译队友的脑回路','正在倒着读第三遍','正在问自己三个为什么','正在假装早就看懂了','正在回忆队友昨晚吃了什么','正在拿放大镜看标点','正在掰手指头数到四','正在给直觉打电话','正在和左脑开会','正在怀疑队友是卧底','正在把线索泡进热水里','正在扔硬币，但不承认','正在找队友眼神里的答案','正在默念“相信队友”'],
  intercept:['正在把耳朵贴在墙上','正在跟踪一只可疑的鸽子','正在调试窃听器','正在翻对方的垃圾桶','正在假装看报纸','正在给咖啡续第五杯','正在对着地图插大头针','正在破译对方的喷嚏','正在给天花板换灯泡，顺便偷听','正在拼碎纸机里的纸条','正在冲对面练习冷笑','正在把红线绕满整面墙','正在贿赂门口的猫','正在用望远镜看隔壁桌']};
/* 一次一句，隔几秒换一句；重画页面时接着显示同一句 */
let REEL={k:'',q:[],t:'',at:0};
const reelNext=k=>{if(!REEL.q.length)REEL.q=shuffle(REELS[k]).filter(x=>x!==REEL.t);return REEL.q.pop()};
const reel=k=>`<p class="reel" data-reel="${k}" aria-hidden="true"></p>`;
function reelSync(){const el=$('.reel');if(!el)return;const k=el.dataset.reel;
  if(REEL.k!==k)REEL={k,q:[],t:'',at:0};
  if(Date.now()-REEL.at>=2800){REEL.t=reelNext(k);REEL.at=Date.now()}
  const t=REEL.t+'…';if(el.textContent!==t)el.textContent=t}
setInterval(()=>{if(!document.hidden)reelSync()},400);

/* ---------- 渲染 ---------- */
let tutIdx=0,toastT=0;
const toast=m=>{const t=$('#toast');t.textContent=m;clearTimeout(toastT);toastT=setTimeout(()=>{t.textContent=''},2800)};
const tokens=(T,pop)=>[['w','截'],['k','误']].map(([k,ch])=>`<span class="tg ${k}">`+[0,1].map(i=>{const n=S.tok[T][k==='w'?'w':'b'];
  return `<i class="tk ${k}${i<n?' on':''}${pop===k&&i===n-1?' pop':''}">${ch}</i>`}).join('')+'</span>').join('');
/* 房间里的倒计时：页面里只放一个空位，数字单独更新，不重画整页。时间以服务器（或房主）的钟为准 */
let CLK=0,autoK='';
const cdOf=f=>S.mp&&S.cur&&S.cur.due?`<span class="cd" data-f="${f}"></span>`:'';
function cdTick(){const c=S&&S.stage==='play'&&S.mp&&S.cur;if(!c||!c.due)return;
  const n=Math.max(0,Math.ceil((c.due-Date.now()-CLK)/1000)),t={m:`${Math.floor(n/60)}:${String(n%60).padStart(2,'0')}`,s:`（${n}）`};
  document.querySelectorAll('.cd').forEach(e=>{if(e.textContent!==t[e.dataset.f])e.textContent=t[e.dataset.f];e.classList.toggle('hot',n<=15)});
  /* 线索都写好了只是忘了发：最后一秒自动发出去 */
  if(n<=1&&S.step==='encrypt'&&myMove()&&autoK!==stepKey()){const cl=checkClues(loc().draft,S.turn);if(Array.isArray(cl)){autoK=stepKey();act({t:'encrypt',clues:cl})}}}
setInterval(cdTick,250);
/* 队友改了答案，我这边跟着变；自己刚点的以自己为准 */
function pickSync(){const p=todo(),M=p&&S.mp&&me(),k=M&&S.cur.pk&&S.cur.pk[M.T];if(!k)return;const l=loc();if(l.pn===k.n)return;
  l.pn=k.n;if(k.u!==myUid||!l.pick.some(Boolean)){l.pick=k.v.slice();saveLoc()}}
const sendPick=()=>{if(S.mp)act({t:'pick',v:loc().pick.slice()})};
function hudHTML(){
  const c=S.cur,rv=S.stage==='play'&&S.step==='reveal'&&c,T=S.turn,M=me();
  const pop=t=>rv?(t===T&&!c.okDec?'k':t===OPP[T]&&c.okInt?'w':''):'';
  const side=t=>`<button type="button" class="hs ${t}" data-sheet="board-${t}" aria-label="${TN[t]}档案：截获 ${S.tok[t].w} 次，失误 ${S.tok[t].b} 次"><b>${ic('file')}${TN[t]}档案${M&&M.T===t&&S.mp?'<u>你</u>':''}</b><span class="tks">${tokens(t,pop(t))}</span></button>`;
  const mid=S.stage==='play'?`<b>第 ${S.round} 轮</b>${S.mp&&c&&c.due?cdOf('m'):`<span>共 ${S.opts.max} 轮</span>`}`:S.stage==='over'?`<b>终局</b><span>${S.round} 轮</span>`:S.stage==='lobby'?`<b>候场</b><span>${S.seats.R.length*2} 人场</span>`:`<b>备战</b><span>共 ${S.opts.max} 轮</span>`;
  return side('R')+`<div class="hm">${mid}</div>`+side('B');
}
function picker(arr,kind){
  return S.cur.clues.map((c,i)=>`<div class="pk"><i>${ABC[i]}</i><div class="clue">${esc(c)}</div><div class="nums" role="group" aria-label="线索 ${ABC[i]} 是几号密词">${[1,2,3,4].map(n=>`<button type="button" class="nb${arr[i]===n?' on':''}" data-pick="${kind}" data-i="${i}" data-n="${n}" aria-pressed="${arr[i]===n}">${n}</button>`).join('')}</div></div>`).join('');
}
/* 线索表：一轮一行，这轮没轮到的词空着。同一个话题的三条横着读，一眼看得出是一套 */
function histGrid(T,words,code,last){
  const H=S.hist[T],cls=k=>code?` class="${code.includes(k+1)?'hit':'dim'}"`:'';
  let rs=[...new Set(H.flat().map(x=>x.r))].sort((a,b)=>a-b);if(last)rs=rs.filter(r=>r<S.round).slice(-last);
  const body=rs.map(r=>`<div class="hr" role="row"><i>${r}轮</i>${[0,1,2,3].map(k=>{const x=H[k].find(x=>x.r===r);return `<span${cls(k)} role="cell">${x?esc(x.t):''}</span>`}).join('')}</div>`).join('');
  /* 自己的词：四张大卡片，数字在上、词在下，表格在卡片下面对齐；没有历史就只放卡片 */
  if(words)return `<div class="kwrow top ${T}${body?' al':''}" aria-label="${TN[T]}的四个密词">${S.words[T].map((w,k)=>`<div class="kw${code?code.includes(k+1)?' hit':' dim':''}"><small>${k+1}</small>${esc(w)}</div>`).join('')}</div>${body?`<div class="hg ${T}${last?' old':''}" role="table" aria-label="${TN[T]}每一轮的线索">${body}</div>`:''}`;
  return `<div class="hg ${T}${last?' old':''}" role="table" aria-label="${TN[T]}每一轮的线索"><div class="hr hh" role="row"><i></i>${[1,2,3,4].map(k=>`<h4 role="columnheader"><b>${k}</b></h4>`).join('')}</div>${body||'<p>还没有线索</p>'}</div>`;
}
const dials=(c,s)=>`<div class="code" aria-label="${c.join(' ')}">${c.map(n=>`<span class="dial${s?' s':''}">${n}</span>`).join('')}</div>`;
const kwRow=(T,hit,mini)=>`<div class="kwrow ${mini?'mini ':''}${T}" aria-label="${TN[T]}的四个密词">${S.words[T].map((w,i)=>`<div class="kw${hit?hit.includes(i+1)?' hit':' dim':''}"><small>${i+1}</small>${esc(w)}</div>`).join('')}</div>`;
/* 猜的结果：错的那位标红；看得到密词时，数字下面写出是哪个词 */
const guessed=(g,code,T,see)=>`<div class="code" aria-label="${g.join(' ')}">${g.map((n,i)=>`<span class="dw${n===code[i]?'':' no'}"><span class="dial s">${n}</span>${see?`<small>${esc(S.words[T][n-1])}</small>`:''}</span>`).join('')}</div>`;
const slips=(cl,row)=>`<div class="slips${row?' row':''}">${cl.map((x,i)=>`<div class="slip"><i>${ABC[i]}</i><span>${esc(x)}</span></div>`).join('')}</div>`;
const errBox=()=>S.err?`<div class="err" role="alert">${esc(S.err)}</div>`:'';
const dots='<span class="dots"><i></i><i></i><i></i></span>';
/* 房间里：房主不在线时提醒大家 */
function sysNote(){
  if(REMOTE&&net==='wait')return'<div class="err" role="status">连接断开，正在重连…</div>';
  const sub=S.mp&&S.cur&&S.stage==='play'?Object.values(S.cur.sub||{}):[];if(sub.length)return`<div class="err" role="status">${sub.map(esc).join('<br>')}</div>`;
  if(REMOTE||!S.mp||isHost()||!R)return'';
  return Date.now()-R.t0>6000&&online(S.mp.host)===false?'<div class="err" role="status">房主暂时不在线，对局会停在这里，等房主回到页面。</div>':'';
}
function talkHTML(list,pre){
  const M=me();
  return (list||[]).map((m,i)=>{const mine=!!M&&!m.ai&&m.team===M.T&&m.i===M.i,alt=mine||(!!m.alt&&!(M&&M.T===m.team));
    return `<div class="msg ${m.team}${alt?' alt':''}">${avatar(m.team,m.i??seatIdx(m.team,m.who))}<div class="bub"><b>${esc(m.who)}${mine?'（你）':''}</b><p id="${pre}-${i}">${esc(abcText(m.text))||'…'}</p></div></div>`}).join('');
}

const num=c=>(c||[]).join('');
function homeHTML(){
  const ok=sampleState==='ok';
  return `<div class="homev"><div class="hero">${HERO}</div><div class="hbody">
  <h1>截码对决</h1><p>写线索，猜密码，截情报</p>
  <div class="duo2"><button type="button" class="btn pri big" data-act="start" ${ok?'':'disabled'}>${ic('play')}单人开局</button><button type="button" class="btn B big" data-sheet="mp">${ic('group')}多人房间</button></div>
  <div class="trio"><button type="button" class="btn" data-sheet="tutorial">${ic('book')}游戏教程</button><button type="button" class="btn" data-sheet="settings">${ic('gear')}对局设置</button><button type="button" class="btn" data-act="watch" ${ok?'':'disabled'}>${ic('eye')}看 AI 对战</button></div>
  ${S.err?errBox():ok?'':`<p class="note">${sampleState==='wait'?'正在连接…':REMOTE?net==='ok'?'服务器还没有配置 AI 密钥，暂时不能开局。':'连不上服务器。':'这里连不上 AI，没法开局。请在 Claude 里打开这个页面。'}</p>`}
  </div></div>`;
}

/* 候场：房间号、人数、两队座位 */
function lobbyView(M,host){
  const n=S.seats.R.length,code=S.mp.code,hc=['R','B'].reduce((a,T)=>a+S.seats[T].filter(s=>!s.ai).length,0);
  const seat=(T,i)=>{const s=S.seats[T][i],mine=isMe(s),boss=!s.ai&&s.uid===S.mp.host,off=!s.ai&&!mine&&online(s.uid)===false;
    return `<button type="button" class="seat ${T}${mine?' me':''}${s.ai?' ai':''}" data-act="sit" data-t="${T}" data-i="${i}" ${s.ai||host||mine?'':'disabled'}>${avatar(T,i)}<span><b>${esc(s.n)}</b><small>${s.ai?(M?'AI':'点这里坐下'):(mine?'你 · 换形象':'玩家')+(boss?' · 房主':'')+(off?' · 离线':'')}</small></span></button>`};
  const col=T=>`<div class="tcol ${T}"><h3>${TN[T]}</h3>${S.seats[T].map((_,i)=>seat(T,i)).join('')}</div>`;
  return{team:'N',av:M?[M.T,M.i]:['R',0],title:`房间 ${esc(code)}`,sub:`${hc} 位玩家，${n*2-hc} 位 AI`,
    pane:`<div class="rcode"><span>房间号</span><b>${esc(code)}</b><button type="button" class="btn sm" data-act="copy-code">${ic('copy')}复制</button><claude-share hidden><button type="button" class="btn sm pri">${ic('share')}邀请</button></claude-share></div>
      ${host?`<div class="seg" role="group" aria-label="人数">${[4,6,8].map(k=>`<button type="button" class="${n*2===k?'on':''}" data-act="size" data-n="${k}" aria-pressed="${n*2===k}">${k} 人场</button>`).join('')}</div>`:''}
      <div class="tables">${col('R')}${col('B')}</div>
      ${host?modelBtn():M?'':'<p class="hint">点一个 AI 的座位坐下</p>'}${errBox()}${sysNote()}`,
    bar:host?`<button type="button" class="btn nar" data-sheet="settings" aria-label="对局设置">${ic('gear')}</button><button type="button" class="btn pri" data-act="mp-start">${ic('play')}开始游戏</button>`
      :`<button type="button" class="btn nar" data-act="leave">离开</button><button type="button" class="btn" disabled>等房主开始</button>`};
}

/* 单人开局前挑阵容：队友和对手都可以换人 */
let castAt=null;
/* 模型：服务器版才有得选。全桌一个默认，每位特工也能单独指定 */
const mdName=id=>((INFO&&INFO.models.find(x=>x.id===id))||{}).n||'默认';
const seatM=s=>s.m||S.opts.model||(INFO&&INFO.def);
function modelBtn(){if(!REMOTE||!INFO)return'';const a=[...new Set(S.seats.R.concat(S.seats.B).filter(s=>s.ai).map(seatM))];
  return `<button type="button" class="btn sm mdl" data-sheet="models">${ic('chip')}AI 模型：${a.length>1?'混搭':esc(mdName(a[0]))}${ic('chev')}</button>`}
const mdSel=(at,cur,lab)=>`<select data-model="${at}" aria-label="${esc(lab)}">${INFO.models.map(m=>`<option value="${esc(m.id)}" ${m.id===cur?'selected':''} ${m.ok?'':'disabled'}>${esc(m.n)}${m.ok?'':'（没配密钥）'}</option>`).join('')}</select>`;
function pickView(){
  const n=S.seats.R.length,M=me()||{T:'R',i:0};
  const sw=(lab,act,cur)=>`<div class="sw"><span>${lab}</span><div class="seg" role="group" aria-label="${lab}">${['R','B'].map(T=>`<button type="button" class="${cur===T?'on '+T:''}" data-act="${act}" data-t="${T}" aria-pressed="${cur===T}">${TN[T]}</button>`).join('')}</div></div>`;
  const seat=(T,i)=>{const s=S.seats[T][i],c=castOf(s);
    return s.ai?`<button type="button" class="seat pk ${T}" data-act="cast" data-t="${T}" data-i="${i}" aria-label="${esc(s.n)}，${c?c.tag:'AI'}，点击换人">${avatar(T,i)}<span><b>${esc(s.n)}</b><small>${c?esc(c.tag):'AI'} · 换人</small>${c?`<em>${esc(c.d)}</em>`:''}</span></button>`
      :`<button type="button" class="seat me ${T}" data-sheet="me" aria-label="${esc(s.n)}，你，点击换形象">${avatar(T,i)}<span><b>${esc(s.n)}</b><small>你 · 换形象</small></span></button>`};
  const my=S.seats[M.T][M.i],lk=okLook(my.lk);
  const col=T=>`<div class="tcol ${T}"><h3>${TN[T]}<i>${T===M.T?'你的队伍':'对手'}</i></h3>${S.seats[T].map((_,i)=>seat(T,i)).join('')}</div>`;
  return{team:'N',av:[M.T,M.i],title:'挑选阵容',sub:'点一位特工可以换人',
    pane:`<div class="seg" role="group" aria-label="人数">${[4,6,8].map(k=>`<button type="button" class="${n*2===k?'on':''}" data-act="psize" data-n="${k}" aria-pressed="${n*2===k}">${k} 人场</button>`).join('')}</div>
      <div class="mebar"><button type="button" data-sheet="me" aria-label="换形象">${avatar(M.T,M.i)}</button><input id="me-name" value="${my.n==='玩家'?'':esc(my.n)}" maxlength="8" autocomplete="off" enterkeyhint="done" placeholder="名字，默认“玩家”" aria-label="你的名字"><div class="seg" role="group" aria-label="形象">${[['男',0],['女',4]].map(([t,k])=>`<button type="button" class="${(lk>3)===(k>3)?'on':''}" data-act="look" data-n="${k}" aria-pressed="${(lk>3)===(k>3)}">${t}</button>`).join('')}</div></div>
      <div class="sws">${sw('我在','side',M.T)}${sw('先手','first',S.first)}</div>
      <div class="tables vs n${n}">${col('R')}${col('B')}<span class="vsb" aria-hidden="true">VS</span></div>
      ${modelBtn()}${errBox()}`,
    bar:`<button type="button" class="btn nar" data-act="setup" aria-label="回主页">${ic('home')}</button><button type="button" class="btn nar" data-sheet="settings" aria-label="对局设置">${ic('gear')}</button><button type="button" class="btn pri" data-act="go">${ic('play')}发密词</button>`};
}
/* 揭晓时两队各一位 AI 的现场反应，显示在各自的结果卡里 */
const rq=(c,team,def)=>{const m=(c.react||[]).find(x=>x.team===team);return m?`<small class="rqs">${avatar(m.team,m.i)}<q>${esc(m.text)}</q></small>`:def?`<small>${def}</small>`:''};

/* 每个画面：横幅（谁在做什么）+ 内容区 + 底部按钮。同一步，不同座位看到的不一样 */
function view(){
  const M=me(),host=isBoss(),mp=!!S.mp,wait=pend();
  if(S.stage==='lobby')return lobbyView(M,host);
  if(S.stage==='pick')return pickView();
  if(S.stage==='deal'){
    if(!M)return{team:'N',av:['R',0],title:'密词已经发到两队手里',sub:'你在旁观，看不到任何一队的密词',pane:`<div class="think"><p>等房主开始第 1 轮</p>${dots}</div>${sysNote()}`,bar:''};
    const T=M.T,mates=S.seats[T].filter((_,i)=>i!==M.i).map(s=>s.n).join('、');
    return{team:T,av:[T,M.i],title:'你们队的密词',sub:`${TN[S.first]}先手 · 只有你和 ${esc(mates)} 看得到`,
      pane:`<div class="deal ${T}">${S.words[T].map((w,i)=>`<div class="dcard"><span>${i+1}</span><b>${esc(w)}</b></div>`).join('')}<div class="seal">绝密</div></div>${sysNote()}`,
      bar:mp?(host?`<button type="button" class="btn pri" data-act="dealt">${ic('play')}开始第 1 轮</button>`:`<button type="button" class="btn" disabled>等房主开始第 1 轮</button>`)
        :`${S.rr?'':`<button type="button" class="btn" data-act="reroll">${ic('dice')}换一组</button>`}<button type="button" class="btn pri" data-act="dealt">${ic('play')}就用这组</button>`};
  }
  if(S.stage==='over'){const w=S.win,W=w.w,draw=W==='draw';
    const kws=T=>`<div class="kwrow ${T}">${S.words[T].map((x,i)=>`<div class="kw"><small>${i+1}</small>${esc(x)}</div>`).join('')}</div>`;
    return{team:draw?'N':W,av:[draw?'R':W,0],title:'对局结束',sub:`共 ${S.round} 轮`,
      pane:`<div class="fin win"><div class="row">${draw?avatar('R',0)+CUP+avatar('B',0):avatar(W,0)+CUP+avatar(W,1)}</div><h2>${draw?'平局':TN[W]+'获胜'}</h2><p>${esc(w.why)}${M&&!draw&&mp?(M.T===W?'。你们赢了。':'。这局你们输了。'):''}</p></div><p class="lab">红队密词</p>${kws('R')}<p class="lab">蓝队密词</p>${kws('B')}`,
      bar:mp?`<button type="button" class="btn" data-sheet="review">${ic('hist')}复盘</button>${host?`<button type="button" class="btn pri" data-act="again">${ic('redo')}回房间再来一局</button>`:`<button type="button" class="btn" disabled>等房主决定</button>`}`
        :`<button type="button" class="btn nar" data-act="setup">${ic('home')}主页</button><button type="button" class="btn" data-sheet="review">${ic('hist')}复盘</button><button type="button" class="btn pri" data-act="again">${ic('redo')}再来一局</button>`}}
  const T=S.turn,O=OPP[T],c=S.cur,ei=encI(T),e=encOf(T),task=aiTask();
  const st=task?(host&&sampleState==='wait'?'正在连接 AI…':S.err?'出了点问题':(S.st||'')):'';
  const fix=S.err&&host&&task?`<button type="button" class="btn pri" data-act="retry">${ic('redo')}重试</button>${task.guess?`<button type="button" class="btn" data-act="guess">${ic('dice')}让它随便猜</button>`:''}`:'';
  if(S.step==='encrypt'){
    if(M&&M.T===T&&M.i===ei){const d=loc().draft;
      return{you:1,team:T,av:[T,ei],title:'轮到你加密',sub:'给三个密词各写一条线索',
        pane:`${histGrid(T,true,c.code)}
          <div class="coderow${(n=>n>2||(n&&innerHeight<720))(S.log.filter(x=>x.team===T).length)?' slim':''}"><span>本次密码</span>${dials(c.code)}</div>
          <div class="tele">${c.code.map((k,i)=>`<label class="clu"><i class="abc">${ABC[i]}</i><span class="ctag ${T}">${esc(S.words[T][k-1])}</span><input id="clue-${i}" data-clue="${i}" value="${esc(d[i])}" maxlength="20" autocomplete="off" placeholder="线索 ${ABC[i]}"></label>`).join('')}</div>${sysNote()}`,
        bar:`${S.log.some(x=>x.talk.length)?`<button type="button" class="btn nar" data-sheet="board-${T}">${ic('chat')}${TN[O]}讨论</button>`:''}<button type="button" class="btn pri" data-act="encrypt" ${wait?'disabled':''}>${ic('send')}${wait?'已发出，等同步…':'发给队友'}</button>`}}
    const mine=!!M&&M.T===T;
    return{team:T,av:[T,ei],title:`${esc(e.n)} 正在写线索`,sub:e.ai?S.err?esc(st):'':TN[T],
      pane:`${mine?`${histGrid(T,true)}`:S.hist[T].some(h=>h.length)?`<p class="lab">${TN[T]}以往线索</p>${histGrid(T,watching())}`:''}
        <div class="think"><div class="orb">${avatar(T,ei)}</div>${e.ai&&!S.err?reel('encrypt'):e.ai?'':`<p>等 ${esc(e.n)} 写完线索</p>${dots}`}</div>${errBox()}${sysNote()}`,bar:fix};
  }
  if(S.step==='guess'){
    const p=todo();
    if(p){
      const own=p==='decode',g=group(p),pk=loc().pick,full=pk.every(Boolean),sg=talkBusy(p)?null:suggest(p),team=g.hs.length>1;
      return{you:1,team:g.team,av:[g.team,M.i],title:team?(own?'一起解密':`一起拦截${TN[T]}`):(own?'轮到你解密':`拦截${TN[T]}`),
        sub:team?'共用答案，谁都能交':'三条线索各是几号？',
        pane:`${histGrid(T,own)}${picker(pk,own?'pd':'pi')}${(mp?g.ais.length:g.idx.length>1)?chatBar(p,g,M):''}${sysNote()}`,
        bar:`${sg&&sg.code.join()!==pk.join()?`<button type="button" class="btn" data-act="adopt">听 ${esc(sg.who)} 的 ${num(sg.code)}</button>`:''}<button type="button" class="btn pri" data-act="${p}" ${full&&!wait?'':'disabled'}>${ic(own?'check':'lock')}${own?'提交解密':'锁定拦截'}</button>`};
    }
    /* 我这边交完了、我是加密的人、或者在旁观：看两队各自猜到哪一步 */
    const encMe=!!M&&M.T===T&&M.i===ei,showW=watching()||(!!M&&M.T===T),left=parts().filter(x=>!doneOf(x)),one=left.length===1?left[0]:null;
    const GT=one==='decode'?T:O,g=group(one||(canIntercept()?'intercept':'decode')),talk=talkHTML(c.dtalk,'dtalk')+talkHTML(c.talk,'talk'),aiTalk=left.includes('intercept')&&!group('intercept').human;
    const stat=(x,t,v)=>`<span class="${t} ${doneOf(x)?'ok':''}">${TN[t]}${v}<b>${doneOf(x)?ic('check')+'已提交':'正在猜…'}</b></span>`;
    return{team:one?GT:T,av:[g.team,g.i],title:!one?'两队正在猜':one==='decode'?`${TN[T]}正在解密`:`${TN[O]}正在截获`,
      sub:task&&S.err?esc(st):encMe?'你不能提示':myPart()?'你们已提交':M&&!canIntercept()?'第一轮不能拦截':'',
      pane:`<p class="lab">${TN[T]}这次的线索${encMe?`<i>密码 ${num(c.code)}</i>`:''}</p>${slips(c.clues,1)}
        ${canIntercept()?`<div class="two">${stat('decode',T,'解密')}${stat('intercept',O,'拦截')}</div>`:''}
        ${S.hist[T].some(h=>h.length)?`<p class="lab">${TN[T]}以往线索</p>${histGrid(T,showW)}`:''}${talk||aiTalk?`<div class="feed live">${talk||`<div class="think">${reel('intercept')}</div>`}</div>`
          :`<div class="think"><div class="orb">${avatar(g.team,g.i)}</div>${g.human?dots:reel(one||'intercept')}</div>`}${errBox()}${sysNote()}`,
      bar:fix||(host&&task&&!S.err&&aiTalk?(c.hold?`<button type="button" class="btn nar" data-act="hold-wait">${c.hold.pause?'继续倒数':'再看会儿'}</button><button type="button" class="btn pri" data-act="hold-go">看完了，揭晓<span id="hold-n">${!c.hold.pause&&c.hold.left>0?`（${c.hold.left}）`:''}</span></button>`:(c.talk||[]).length?`<button type="button" class="btn" data-act="ff">快进到结论</button>`:''):'')};
  }
  if(S.step==='reveal'){
    const lastB=T!==S.first,over=isOver(),see=canSee(T),g=group('decode'),nd=(c.dtalk||[]).length,nt=(c.talk||[]).length;
    return{team:T,av:[T,ei],title:`${TN[T]}密码揭晓`,sub:g.idx.length>1?`加密 ${tag(e)}`:`加密 ${tag(e)} · 解密 ${tag(g.seat)}`,
      pane:`${see?kwRow(T,c.code):(S.log.length>2?histGrid(T,false,null,2):'')}<div class="rv">${c.clues.map((x,i)=>`<div class="slip"><i>${ABC[i]}</i><span>${esc(x)}</span><span class="dial s">${c.code[i]}</span>${see?`<em>${esc(S.words[T][c.code[i]-1])}</em>`:''}</div>`).join('')}</div>
        <div class="duo"><div class="rc ${c.okDec?'ok':'bad'}"><h3 class="${T}"><i>${TN[T]}</i>解密</h3>${guessed(c.dec,c.code,T,see)}<span class="stamp ${c.okDec?'ok':'bad'}">${ic(c.okDec?'check':'x')}${c.okDec?'成功':'失败'}</span>${rq(c,T,c.okDec?'':'记 1 次失误')}</div>
        <div class="rc ${c.int?(c.okInt?'ok':'bad'):''}"><h3 class="${O}"><i>${TN[O]}</i>拦截</h3>${c.int?`${guessed(c.int,c.code,T,see)}<span class="stamp ${c.okInt?'ok':'bad'}">${ic(c.okInt?'check':'x')}${c.okInt?'成功':'失败'}</span>${rq(c,O,c.okInt?'记 1 次截获':'')}`:`<span class="stamp mid">免拦截</span>${rq(c,O,'')}`}</div></div>
        <div class="links">${nd+nt?`<button type="button" class="btn sm" data-sheet="talk">${ic('chat')}${nd?'听这次的讨论':`听${TN[O]}怎么商量`}</button>`:''}${c.note&&see?`<button type="button" class="btn sm" data-sheet="note">${ic('bulb')}看出题思路</button>`:''}</div>${sysNote()}`,
      bar:mp&&M&&(c.rdy||[]).includes(myUid)?`<button type="button" class="btn" disabled>等其他人（${HUMANS().filter(s=>(c.rdy||[]).includes(s.uid)).length}/${HUMANS().length}）${cdOf('s')}</button>`:M||!mp?`<button type="button" class="btn pri" data-act="next" ${wait?'disabled':''}>${over?'查看结局':lastB?`进入第 ${S.round+1} 轮`:`轮到${TN[O]}传讯`}${cdOf('s')}${ic('next')}</button>`:`<button type="button" class="btn" disabled>等玩家继续${cdOf('s')}</button>`}}
  return{team:'N',av:['R',0],title:'',sub:'',pane:''};
}
let lastKey='',lastHTML='',lastHud='';
function render(){
  pickSync();if(sheet==='chat'&&!todo()){sheet=null;renderSheet()}
  const app=$('#app'),st=$('#stage');let html;
  if(S.stage==='setup'){app.className='home';html=homeHTML()}
  else{const v=view(),h=hudHTML();app.className='play'+(S.stage==='pick'?' pick':'')+(app.style.height?' kb':'');if(h!==lastHud){$('#hud').innerHTML=h;lastHud=h}
    html=`<div class="band ${v.team}${v.you?' you':''}">${avatar(v.av[0],v.av[1])}<div class="bt" aria-live="polite"><h2>${v.title}</h2>${v.sub?`<p>${v.sub}</p>`:''}</div>${S.stage==='play'?'':`<button type="button" class="ib" data-sheet="tutorial" aria-label="游戏教程">${ic('help')}</button>`}${S.stage==='play'?`<button type="button" class="ib cap" data-sheet="review">${ic('hist')}复盘</button>`:''}${fsBtn()}<button type="button" class="ib" data-sheet="menu" aria-label="菜单">${ic('menu')}</button></div><div class="pane">${v.pane}</div>${v.bar?`<div class="bar">${v.bar}</div>`:''}`}
  const key=[S.gid,S.stage,S.step,S.turn,S.round,S.stage==='play'&&(S.step==='guess'?!!todo():!!aiTask())].join(),ae=document.activeElement;
  /* 正在输入框里打字、画面又没换步骤时，先不重画，免得打断输入法 */
  const typing=key===lastKey&&ae&&ae.tagName==='INPUT'&&st.contains(ae);
  if(html!==lastHTML&&!typing){
    const sc=key===lastKey?($('.pane')||{}).scrollTop:0;
    st.innerHTML=html;lastHTML=html;
    if(sc){const p=$('.pane');if(p)p.scrollTop=sc}
  }
  st.classList.toggle('in',key!==lastKey);lastKey=key;
  reelSync();cdTick();chatSync();stick();
}
function stick(){document.querySelectorAll('.hg').forEach(f=>{f.scrollTop=f.scrollHeight});document.querySelectorAll('.feed:not(.static)').forEach(f=>{f.scrollTop=f.scrollHeight})}

/* 商量：主画面一条预览，点开是底部抽屉，上方的历史线索仍然看得见 */
/* 房间里真人连着语音聊，这个窗口只用来问 AI 队友；单人局里就是和 AI 队友商量 */
const chatName=(g,M)=>S.mp?`请 ${esc(g.ais.map(i=>S.seats[g.team][i].n).join('、'))} 帮忙分析`:`和 ${esc(g.idx.filter(i=>i!==M.i).map(i=>S.seats[g.team][i].n).join('、'))} 商量`;
function chatBar(step,g,M){
  const chat=S.cur[tkey(step)]||[],last=chat[chat.length-1],mates=S.mp?g.ais:g.idx.filter(i=>i!==M.i);
  return `<button type="button" class="chatbar" data-sheet="chat">${avatar(g.team,mates[0])}<span><b>${chatName(g,M)}</b><small id="chatpv">${last?esc(last.who.replace('（AI）',''))+'：'+(esc(last.text)||'…'):S.mp?'点开看它的分析':step==='decode'?'对手听得到，只说编号':'对手听得到，可以演戏'}</small></span>${ic('chat')}</button>`;
}
function chatSync(){
  const f=$('#chat-feed'),step=todo();if(!f||!step)return;
  const g=group(step),key=tkey(step),chat=S.cur[key]||[],tb=talkBusy(step),ai=g.ais.length?S.seats[g.team][g.ais[0]]:null,last=chat[chat.length-1],M=me();
  const sig=chat.length+'|'+tb+'|'+(last?last.text.length:0);
  if(f.dataset.n!==sig){f.dataset.n=sig;
    f.innerHTML=chat.length?talkHTML(chat,key):ai?`<button type="button" class="btn sm" data-act="ask-mate" ${tb?'disabled':''}>${ic('bulb')}请 ${esc(ai.n)} 先分析</button>`:'<p class="hint">还没人说话</p>'}
  const sg=tb?null:suggest(step),boss=!!M;
  $('#chat-acts').innerHTML=(sg&&boss?`<button type="button" class="btn sm pri" data-act="adopt">${ic('check')}听 ${esc(sg.who)} 的 ${num(sg.code)}</button>`:'')
    +(ai&&chat.length&&g.hs.length>1?`<button type="button" class="btn sm" data-act="ask-mate" ${tb?'disabled':''}>${ic('bulb')}请 ${esc(ai.n)} 说说</button>`:'');
  const b=$('#sheet [data-act=chat]');if(b)b.disabled=tb;
}

/* ---------- 弹层：菜单、教程、设置、多人、档案、讨论、思路 ---------- */
/* 一队的档案：词、每一轮的线索、两队当时怎么商量。顶栏随时点得开，两队之间一点就换 */
function boardBody(T){
  const O=OPP[T],show=canSee(T),play=S.stage==='play',host=!!S.mp&&isBoss();
  const res=(t,g,ok,v)=>g?`<em class="${ok?'ok':'bad'}">${TN[t]}${v} ${num(g)}${ic(ok?'check':'x')}</em>`:'';
  return `<div class="seg" role="tablist">${['R','B'].map(t=>`<button type="button" role="tab" class="${t===T?'on':''}" data-sheet="board-${t}" aria-selected="${t===T}">${TN[t]}档案</button>`).join('')}</div>
  ${histGrid(T,show&&S.words[T].length)}
  ${S.log.filter(x=>x.team===T).reverse().map((x,n)=>`<p class="sec">第 ${x.r} 轮</p>
    <div class="pline"><span>${x.clues.map((c,i)=>`<b>${esc(c)}<u>${x.code[i]}</u></b>`).join('')}</span><span class="rs">${res(T,x.dg,x.okDec,'猜')}${res(O,x.ig,x.okInt,'截')}</span></div>
    ${[[x.dtalk,T,'解密'],[x.talk,O,'拦截']].filter(o=>o[0]&&o[0].length).map(([l,t,v],k)=>`<p class="lab">${TN[t]}商量${v}</p><div class="feed static">${talkHTML(l,'pt'+n+k)}</div>`).join('')}`).join('')}
  <div class="crew">${S.seats[T].map((s,i)=>`<span>${avatar(T,i)}${tag(s)}${play&&i===encI(T)?'<em>本轮加密</em>':''}${host&&play&&!s.ai&&!isMe(s)?`<button type="button" class="btn sm" data-act="kick" data-t="${T}" data-i="${i}">换成 AI</button>`:''}</span>`).join('')}</div>`;
}
/* 复盘：按轮翻看。每次传讯讲清楚四件事：出题人怎么想、线索和密码、队友怎么解、对手怎么截。
   对局没结束时，看不到对手的出题思路和解密理由（里面会提到密词） */
let rvAt=0;
function reviewBody(){
  const rs=[...new Set(S.log.map(x=>x.r))];if(!rs.length)return'<p class="hint">第一次传讯揭晓后，就能在这里回看</p>';
  const n=rs.includes(rvAt)?rvAt:S.stage==='over'?rs[0]:rs[rs.length-1];
  const say=(T,name,t)=>{const i=S.seats[T].findIndex(s=>s.n===name);return `<div class="msg ${T}">${avatar(T,i<0?0:i)}<div class="bub"><b>${esc(name)}</b><p>${esc(t)}</p></div></div>`};
  const res=(g,ok)=>`<em class="${ok?'ok':'bad'}">${num(g)}${ic(ok?'check':'x')}</em>`;
  return `<div class="rtabs" role="group" aria-label="第几轮">${rs.map(r=>`<button type="button" class="${r===n?'on':''}" data-act="rv" data-n="${r}" aria-pressed="${r===n}" aria-label="第 ${r} 轮">${r}</button>`).join('')}</div>
  ${S.log.filter(x=>x.r===n).map((x,j)=>{const T=x.team,O=OPP[T],see=canSee(T);
    /* 思路里的“对手视角”和试猜数据太啰嗦，只留话题和想法 */
    const idea=see?String(x.note||'').split('｜').pop().replace(/（(?:模拟|盲测)[^（）]*(?:（[^）]*）[^（）]*)*）$/,'').replace(/^—$/,'').trim():'';
    return `<section class="rvc ${T}"><h3>第 ${n} 轮 · ${TN[T]}传讯</h3>
      <div class="rvl">${x.clues.map((c,i)=>`<div><i>${ABC[i]}</i><b>${esc(c)}</b><span class="dial s">${x.code[i]}</span>${see?`<small>${esc(S.words[T][x.code[i]-1])}</small>`:''}</div>`).join('')}</div>
      ${idea?`<p class="lab">出题</p><div class="feed static">${say(T,x.enc,idea)}</div>`:''}
      <p class="lab">${TN[T]}解密${res(x.dg,x.okDec)}</p>${(x.dtalk||[]).length?`<div class="feed static">${talkHTML(x.dtalk,'vd'+j)}</div>`:see&&x.dwhy?`<div class="feed static">${say(T,x.dec,x.dwhy)}</div>`:''}
      <p class="lab">${TN[O]}拦截${x.ig?res(x.ig,x.okInt):'<i>这次不拦截</i>'}</p>${(x.talk||[]).length?`<div class="feed static">${talkHTML(x.talk,'vt'+j)}</div>`:''}</section>`}).join('')}`;
}
function settingsBody(){
  const mp=!!S.mp,host=isBoss(),lock=!host||(S.stage!=='setup'&&S.stage!=='lobby')?'disabled':'';
  const lab=(T,i)=>T==='R'?(i?'AI 队友':'你的代号'):'AI 对手';
  const nm=T=>S.seats[T].map((s,i)=>`<label class="fld">${lab(T,i)}<input id="n-${T}-${i}" data-seat="${T}-${i}" value="${esc(s.n)}" maxlength="8" autocomplete="off"></label>`).join('');
  const sel=(id,k,opts)=>`<select id="${id}" data-opt="${k}" ${k==='ai'?(host?'':'disabled'):lock}>${opts.map(([v,t])=>`<option value="${v}" ${String(S.opts[k])===String(v)?'selected':''}>${t}</option>`).join('')}</select>`;
  return `${mp&&!host?'<p class="note">由房主设置</p>':''}<p class="sec">AI 思考深度</p>${sel('o-ai','ai',[['high','高（慢，最会玩）'],['deep','中'],['quick','快']])}
  ${mp?'':`<p class="sec">人数</p>${sel('o-size','size',[[4,'4 人：每队 2 人'],[6,'6 人：每队 3 人'],[8,'8 人：每队 4 人']])}
  ${REMOTE?`<p class="sec">你的代号</p><input id="my-name" value="${esc(myName())}" maxlength="8" autocomplete="off" placeholder="玩家" aria-label="你的代号">`:`<p class="sec">代号</p><div class="duo2">${nm('R')}${nm('B')}</div>`}`}
  <p class="sec">规则${lock&&host?'（开局后不能改）':''}</p>
  <label class="fld">第 1 轮拦截${sel('o-first','first',[['both','双方都不拦截'],['red','只免先手第一次'],['none','可以拦截']])}</label>
  <label class="fld">胜负判定时机${sel('o-end','end',[['round','打完一整轮（胜负已定就提前结束）'],['now','谁先达成就结束']])}</label>
  <label class="fld">最多轮数${sel('o-max','max',[[6,'6 轮'],[8,'8 轮'],[10,'10 轮']])}</label>`;
}
function sheetContent(){
  const row=(attr,cls,icon,t,d)=>`<button type="button" class="mrow" ${attr}><span class="${cls}">${ic(icon)}</span><span>${t}${d?`<small>${d}</small>`:''}</span></button>`;
  const mp=!!S.mp;
  if(sheet==='menu')return['菜单',row('data-sheet="tutorial"','G','book','游戏教程')
    +row('data-sheet="settings"','','gear','对局设置')+fsRow(row)+(S.log.length?row('data-sheet="review"','','hist','复盘'):'')
    +`<claude-share hidden>${row('','','share','分享这个游戏')}</claude-share>`
    +row('data-act="reset"','R','home',armReset?`再点一次确认：${mp?(isBoss()?'解散房间':'离开房间'):'放弃这局'}`:mp?(isBoss()?'解散房间':'离开房间'):'回到主页',armReset?'':mp?(isBoss()?'所有人都会回到主页':'座位交给 AI'):'放弃当前对局')];
  if(sheet==='tutorial')return['游戏教程',`<div class="tut" id="tut">${TUT.map(p=>`<article aria-label="${p.t}"><h3>${p.t}</h3><div class="pic">${p.pic}</div></article>`).join('')}</div>
    <div class="tnav"><button type="button" class="btn sm" data-tut="-1">上一页</button><span class="pips" id="pips">${TUT.map((_,i)=>`<i class="${i?'':'on'}"></i>`).join('')}</span><button type="button" class="btn sm pri" data-tut="1" id="tnext">下一页</button></div>`];
  if(sheet==='cast'&&castAt&&S.stage==='pick'){const cur=castOf(S.seats[castAt.T][castAt.i]);
    const at=id=>{for(const T of ['R','B'])if(S.seats[T].some(x=>castOf(x)?.id===id))return T;return''};
    return['换一位特工',`<button type="button" class="btn" data-act="myseat">${ic('group')}我坐这个位置</button>${REMOTE&&INFO?`<label class="fld">AI 模型${mdSel(castAt.T+'-'+castAt.i,seatM(S.seats[castAt.T][castAt.i]),'AI 模型')}</label>`:''}<div class="castl">${CAST.map(c=>{const t=at(c.id),on=cur&&cur.id===c.id;return `<button type="button" class="ccard${on?' on':''}" data-act="cast-pick" data-id="${c.id}" aria-pressed="${!!on}">${face(castAt.T,CLOOK[c.id])}<span><b>${c.n}<i>${c.tag}</i></b><small>${c.d}</small>${t&&!on?`<em class="${t}">已在${TN[t]}，点了就对调</em>`:''}</span></button>`}).join('')}</div>`]}
  if(sheet==='me'){const M=me();if(!M||(S.stage!=='pick'&&S.stage!=='lobby'))return['',''];const lk=okLook(S.seats[M.T][M.i].lk);
    return['我的形象',[['男',0],['女',4]].map(([t,k])=>`<p class="sec">${t}</p><div class="looks">${[0,1,2,3].map(j=>`<button type="button" class="${lk===k+j?'on':''}" data-act="look" data-n="${k+j}" aria-label="${t}，第 ${j+1} 款" aria-pressed="${lk===k+j}">${face(M.T,PL[k+j])}</button>`).join('')}</div>`).join('')]}
  if(sheet==='models'&&REMOTE&&INFO)return['AI 模型',`<label class="fld">全部一起换${mdSel('all',S.opts.model||INFO.def,'全部 AI 的模型')}</label><p class="sec">单独指定</p><div class="mdls">${['R','B'].map(T=>S.seats[T].map((s,i)=>s.ai?`<label>${avatar(T,i)}<b>${esc(s.n)}</b>${mdSel(T+'-'+i,seatM(s),s.n+'的模型')}</label>`:'').join('')).join('')}</div>`];
  if(sheet==='code')return['需要访问码',`<div class="chatin"><input id="ac-code" autocomplete="off" maxlength="40" placeholder="访问码" aria-label="访问码"><button type="button" class="btn pri" data-act="access">进入</button></div>`];
  if(sheet==='settings')return['对局设置',settingsBody()];
  if(sheet==='mp')return['多人房间',`<label class="fld">你的代号<input id="mp-name" value="${esc(myName())}" maxlength="8" autocomplete="off" placeholder="比如 老王"></label>
    <p class="sec">开一个新房间</p><div class="seg" role="group" aria-label="人数">${[4,6,8].map(k=>`<button type="button" class="${mpSize===k?'on':''}" data-act="mp-size" data-n="${k}" aria-pressed="${mpSize===k}">${k} 人场</button>`).join('')}</div>
    <button type="button" class="btn pri" data-act="mk-room">${ic('play')}创建房间</button>
    <p class="sec">加入朋友的房间</p><div class="chatin"><input id="mp-code" value="${ROOMNO}" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="4 位房间号" aria-label="房间号"><button type="button" class="btn B" data-act="join-room">加入</button></div>
    ${net==='ok'?'':`<p class="note">${net==='wait'?'正在连接…':REMOTE?'连不上服务器':'这里用不了多人房间：需要登录 Claude，并在 Claude 里打开这个页面。'}</p>`}`];
  if(sheet==='review')return['复盘',reviewBody()];
  if(sheet==='board-R'||sheet==='board-B'){const T=sheet.slice(-1);return[`${TN[T]}档案`,boardBody(T)]}
  const c=S.cur||{};
  if(sheet==='chat'){const M=me();const p=todo();if(!p)return['',''];
    const g=group(p);
    return[chatName(g,M),`${histGrid(S.turn,p==='decode')}${slips(c.clues,1)}<div class="feed" id="chat-feed"></div><div class="links" id="chat-acts"></div>
    <div class="chatin"><input id="chat-in" value="${esc(loc().chat)}" maxlength="200" autocomplete="off" placeholder="${S.mp?'问问它的看法':p==='decode'?'只说编号，别说出密词':'说说你的想法'}" aria-label="发到讨论里的话"><button type="button" class="btn sq ${g.team}" data-act="chat" aria-label="发送">${ic('send')}</button></div>`]}
  if(sheet==='talk'){const d=c.dtalk||[],t=c.talk||[],T=S.turn;
    return[d.length?'这次的讨论':`${TN[OPP[T]]}的讨论`,(canSee(T)?kwRow(T,c.code,1):'')+(d.length?`<p class="sec">${TN[T]}解密时</p><div class="feed static">${talkHTML(d,'rd')}</div>`:'')+(t.length?`${d.length?`<p class="sec">${TN[OPP[T]]}拦截时</p>`:''}<div class="feed static">${talkHTML(t,'rt')}</div>`:'')]}
  if(sheet==='note')return['出题思路',String(c.note||'').split(/｜/).map(x=>`<p class="notep">${esc(x)}</p>`).join('')];
  return['',''];
}
function renderSheet(){
  const el=$('#sheet');if(!sheet){el.hidden=true;el.innerHTML='';return}
  const[title,body]=sheetContent();
  if(!title){sheet=null;el.hidden=true;el.innerHTML='';return}
  el.hidden=false;el.className=sheet==='chat'?'clear':'';el.innerHTML=`<div class="scrim" data-close></div><section class="panel${sheet==='chat'?' drawer':''}" role="dialog" aria-modal="true" aria-label="${title}"><header><h2>${title}</h2><button type="button" class="ib dark" data-close aria-label="关闭">${ic('x')}</button></header><div class="sbody">${body}</div></section>`;
  el.querySelector('header button').focus();chatSync();stick();
  const tut=$('#tut');if(tut){tutIdx=0;tut.addEventListener('scroll',()=>{const i=Math.round(tut.scrollLeft/(tut.clientWidth+16));if(i!==tutIdx)tutPip(i)},{passive:true})}
}
function tutPip(i){tutIdx=i;[...$('#pips').children].forEach((d,j)=>d.classList.toggle('on',j===i));$('#tnext').textContent=i===TUT.length-1?'知道了':'下一页'}
function tutGo(d){const tut=$('#tut');if(!tut)return;const i=tutIdx+d;if(i>=TUT.length){sheet=null;return renderSheet()}if(i<0)return;
  tutPip(i);tut.scrollTo({left:i*(tut.clientWidth+16),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}
function openSheet(n){sheet=n;armReset=false;renderSheet()}
const readName=()=>{let n=($('#mp-name')?.value||myName()).trim().slice(0,8);if(!n)n='特工'+String(Math.floor(Math.random()*90)+10);try{localStorage.setItem(NAME,n)}catch(e){}return n};

/* ---------- 事件 ---------- */
document.addEventListener('click',async ev=>{
  if(ev.target.closest('[data-close]')){sheet=null;armReset=false;return renderSheet()}
  const b=ev.target.closest('button');if(!b||b.disabled)return;
  if(b.dataset.sheet)return openSheet(b.dataset.sheet);
  if(b.dataset.tut)return tutGo(+b.dataset.tut);
  if(b.dataset.pick){const arr=loc().pick,i=+b.dataset.i,n=+b.dataset.n;
    arr.forEach((v,j)=>{if(v===n&&j!==i)arr[j]=0});arr[i]=arr[i]===n?0:n;saveLoc();sendPick();return render()}
  const a=b.dataset.act;if(!a)return;const host=isBoss(),mp=!!S.mp,p=()=>{const x=loc().pick;return x.every(Boolean)?x.slice():null};
  /* 管理操作：单人和 artifact 房主在本机执行，连着服务器就发过去 */
  if(a==='go')flushName();
  if(['start','watch','go','reroll','dealt','ff','hold-go','hold-wait','retry','guess','again','mp-start'].includes(a))return cmd(a);
  if(a==='psize'||a==='size')return a==='size'?cmd('opt',{k:'size',v:+b.dataset.n}):cmd(a,{n:+b.dataset.n});
  if(a==='cast'){if(S.stage!=='pick')return;castAt={T:b.dataset.t,i:+b.dataset.i};return openSheet('cast')}
  if(a==='first')return cmd('first',{T:b.dataset.t});
  /* 选好形象先记在本机；页面上的「男／女」只在换性别时才动，免得把细选过的那款冲掉 */
  if(a==='look'){const n=+b.dataset.n,M=me(),was=M?okLook(S.seats[M.T][M.i].lk):0;if(sheet!=='me'&&(was>3)===(n>3))return;try{localStorage.setItem(LOOKK,n)}catch(e){}cmd2('me',{lk:n});if(sheet==='me'){sheet=null;renderSheet()}return}
  if(a==='side'){const M=me(),T=b.dataset.t;return M&&M.T!==T?cmd('myseat',{T,i:M.i}):undefined}
  if(a==='myseat'){if(!castAt)return;cmd('myseat',{...castAt});sheet=null;return renderSheet()}
  if(a==='cast-pick'){if(!castAt)return;cmd('cast',{...castAt,id:b.dataset.id});sheet=null;return renderSheet()}
  if(a==='access'){lsSet(CODE,($('#ac-code')?.value||'').trim());sheet=null;renderSheet();net='wait';wsTry=0;return wsOpen()}
  if(a==='encrypt'){const cl=checkClues(loc().draft,S.turn);if(!Array.isArray(cl)){$('#clue-'+cl.i)?.focus();return toast(cl.m)}return act({t:'encrypt',clues:cl})}
  if(a==='decode'||a==='intercept'){if(p())act({t:'guess',code:p()});return}
  if(a==='next')return mp?act({t:'next'}):cmd('next');
  if(a==='chat'){const el=$('#chat-in'),v=(el?.value||'').trim();if(!v)return;loc().chat='';saveLoc();el.value='';return act({t:'say',text:v,pick:p()})}
  if(a==='ask-mate')return act({t:'ask',pick:p()});
  if(a==='adopt'){const g=todo()&&suggest(todo());if(g){loc().pick=g.code.slice();saveLoc();sendPick();if(sheet==='chat'){sheet=null;renderSheet()}render();toast('已按提议填好，确认后提交')}return}
  if(a==='setup'){if(REMOTE)return leaveRoom();if(mp)return;S=fresh(S.seats,S.opts);save();return render()}
  if(a==='rv'){rvAt=+b.dataset.n;renderSheet();return}
  if(a==='copy-code'){try{await navigator.clipboard.writeText(`来玩截码对决：${REMOTE?location.origin+'/?room='+S.mp.code:`打开页面点「多人房间」，房间号 ${S.mp.code}`}`);toast('已复制，发给朋友吧')}catch(e){toast('复制失败，浏览器不允许')}return}
  if(a==='reset'){if(S.stage==='setup'){sheet=null;return renderSheet()}
    if(!armReset){armReset=true;return renderSheet()}
    armReset=false;busy=false;sheet=null;renderSheet();if(mp||REMOTE)return leaveRoom();S=fresh(S.seats,S.opts);save();return render()}
  /* 多人房间 */
  if(a==='mp-size'){mpSize=+b.dataset.n;readName();return renderSheet()}
  if(a==='mk-room')return createRoom(mpSize,readName());
  if(a==='join-room'){const code=($('#mp-code')?.value||'').replace(/\D/g,'');if(code.length!==4)return toast('房间号是 4 位数字');return joinRoom(code,readName())}
  if(a==='leave')return leaveRoom();
  if(a==='sit'){const d={T:b.dataset.t,i:+b.dataset.i},s=S.seats[d.T][d.i];
    if(isMe(s))return openSheet('me');
    if(s.ai){const M=me(),n=M?S.seats[M.T][M.i].n:myName(),lk=M?okLook(S.seats[M.T][M.i].lk):myLook();return!host&&!REMOTE?sendAct({t:'sit',...d,n,lk}):cmd('sit',{...d,n,lk})}
    if(host&&!isMe(s)){if(armKick!==s.uid){armKick=s.uid;return toast(`再点一次，请 ${s.n} 离座`)}armKick=null;return cmd('sit',d)}
    return}
  if(a==='kick'){cmd('kick',{T:b.dataset.t,i:+b.dataset.i});sheet=null;return renderSheet()}
});
/* 名字边打边存，停下来再告诉牌桌；打字时页面不重画 */
let nameT=0;
const cmd2=(a,d)=>S.mp&&!REMOTE&&!isHost()?sendAct({t:a,...d}):cmd(a,d);
function flushName(){if(!nameT)return;clearTimeout(nameT);nameT=0;cmd2('me',{n:myName()})}
document.addEventListener('input',ev=>{
  const t=ev.target;
  if(t.id==='me-name'){try{localStorage.setItem(NAME,t.value.trim().slice(0,8))}catch(e){}const b=$('.seat.me b');if(b)b.textContent=ownName(t.value);clearTimeout(nameT);nameT=setTimeout(flushName,350);return}
  if(t.dataset.clue){loc().draft[+t.dataset.clue]=t.value;return saveLoc()}
  if(t.id==='chat-in'){loc().chat=t.value;return}
  if(t.id==='mp-name'||t.id==='my-name'){try{localStorage.setItem(NAME,t.value.trim().slice(0,8))}catch(e){}return}
  if(t.dataset.seat&&!S.mp){const[T,i]=t.dataset.seat.split('-');S.seats[T][+i].n=t.value;return save()}
});
document.addEventListener('change',ev=>{
  const t=ev.target;
  if(t.dataset.opt){cmd('opt',{k:t.dataset.opt,v:t.value});if(!REMOTE||S.stage==='setup')renderSheet();return}
  if(t.dataset.model){if(t.dataset.model==='all')return cmd('model',{m:t.value});const[T,i]=t.dataset.model.split('-');return cmd('model',{m:t.value,T,i:+i})}
  if(t.dataset.seat)render();
});
document.addEventListener('focusout',ev=>{if(ev.target.id==='me-name')setTimeout(render,250);if(ev.target.dataset&&ev.target.dataset.clue)setTimeout(render,0)});
document.addEventListener('keydown',ev=>{
  if(ev.key==='Escape'&&sheet){sheet=null;return renderSheet()}
  if(sheet==='tutorial'&&(ev.key==='ArrowRight'||ev.key==='ArrowLeft'))return tutGo(ev.key==='ArrowRight'?1:-1);
  if(ev.key!=='Enter'||ev.isComposing)return;
  if(ev.target.id==='me-name'){ev.preventDefault();return ev.target.blur()}
  if(ev.target.id==='chat-in'){ev.preventDefault();return $('[data-act=chat]')?.click()}
  if(ev.target.id==='ac-code'){ev.preventDefault();return $('[data-act=access]')?.click()}
  if(ev.target.id==='mp-code'){ev.preventDefault();return $('[data-act=join-room]')?.click()}
  if(ev.target.dataset?.clue){ev.preventDefault();const i=+ev.target.dataset.clue;
    if(i<2)$('#clue-'+(i+1)).focus();else $('[data-act=encrypt]').click()}
});

