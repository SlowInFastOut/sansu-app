/* =========================================================
   きょうりゅう・モンスター ずかんデータ（インラインSVG）
   ========================================================= */
(function () {
  'use strict';

  const OL = '#3a2a55';
  const S = `stroke="${OL}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"`;

  const rg = (id, a, b) =>
    `<radialGradient id="${id}" cx="35%" cy="28%" r="85%"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`;
  const lg = (id, a, b) =>
    `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;

  const eye = (x, y, r = 10) =>
    `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.15}" fill="#fff" ${S}/>` +
    `<circle cx="${x + r * 0.12}" cy="${y + r * 0.22}" r="${r * 0.62}" fill="${OL}"/>` +
    `<circle cx="${x + r * 0.38}" cy="${y - r * 0.12}" r="${r * 0.26}" fill="#fff"/>` +
    `<circle cx="${x - r * 0.2}" cy="${y + r * 0.5}" r="${r * 0.12}" fill="#fff"/>`;

  const cheeks = (x1, x2, y) =>
    [x1, x2].map(x => `<ellipse cx="${x}" cy="${y}" rx="8" ry="5" fill="#ff6f9f" opacity=".5"/>`).join('');

  const smile = (x, y, w = 16) =>
    `<path d="M${x - w / 2} ${y} Q${x} ${y + w * 0.7} ${x + w / 2} ${y}" fill="none" stroke="${OL}" stroke-width="3.5" stroke-linecap="round"/>`;

  const mouth = (x, y, w = 22, h = 12) =>
    `<path d="M${x - w / 2} ${y} Q${x} ${y + h * 2} ${x + w / 2} ${y} Z" fill="#9b2545" ${S}/>` +
    `<ellipse cx="${x}" cy="${y + h * 0.62}" rx="${w * 0.2}" ry="${h * 0.28}" fill="#ff8aa6"/>`;

  const mirror = s => `<g transform="translate(200 0) scale(-1 1)">${s}</g>`;

  const spark = (x, y, s, c = '#fff') =>
    `<path d="M${x} ${y - s} Q${x} ${y} ${x + s} ${y} Q${x} ${y} ${x} ${y + s} Q${x} ${y} ${x - s} ${y} Q${x} ${y} ${x} ${y - s}Z" fill="${c}"/>`;

  const shadow = `<ellipse cx="100" cy="190" rx="62" ry="8" fill="#000" opacity=".13"/>`;

  const MONSTERS = [
    {
      id: 'gaorex', name: 'ガオレックス', color: '#ff8a3d',
      desc: '大きな 声で ガオー！ でも 本当は とっても やさしい きょうりゅう。',
      egg: ['#fff1c9', '#ff9a4d'],
      draw(p) {
        const f = `url(#${p}b)`;
        return {
          defs: rg(p + 'b', '#ffc48a', '#f2692a'),
          body: `
          <path d="M62 150 Q22 162 6 126 Q34 140 66 124 Z" fill="${f}" ${S}/>
          <g fill="#ffd23f" ${S}><path d="M64 84 L44 74 L62 64Z"/><path d="M70 60 L58 40 L82 46Z"/><path d="M90 42 L90 20 L108 36Z"/></g>
          <ellipse cx="80" cy="176" rx="17" ry="13" fill="${f}" ${S}/>
          <ellipse cx="124" cy="176" rx="17" ry="13" fill="${f}" ${S}/>
          <path d="M70 184 v-5 M78 186 v-5 M116 186 v-5 M124 186 v-5" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
          <ellipse cx="100" cy="138" rx="50" ry="44" fill="${f}" ${S}/>
          <ellipse cx="106" cy="148" rx="30" ry="30" fill="#ffe6c4"/>
          <path d="M88 140 H124 M84 152 H128 M88 164 H124" stroke="#f4c48f" stroke-width="3" stroke-linecap="round"/>
          <path d="M138 124 q16 4 14 18" fill="none" stroke="${OL}" stroke-width="11" stroke-linecap="round"/>
          <path d="M138 124 q16 4 14 18" fill="none" stroke="#fb8f45" stroke-width="5" stroke-linecap="round"/>
          <ellipse cx="112" cy="78" rx="54" ry="42" fill="${f}" ${S}/>
          <circle cx="74" cy="62" r="5" fill="#e0581c" opacity=".45"/><circle cx="84" cy="50" r="3.5" fill="#e0581c" opacity=".45"/><circle cx="150" cy="56" r="4" fill="#e0581c" opacity=".45"/>
          ${eye(96, 68, 11)}${eye(134, 68, 11)}
          <path d="M86 92 Q114 126 148 92 Q114 102 86 92Z" fill="#9b2545" ${S}/>
          <path d="M92 95 L97 103 L102 97Z M126 97 L131 104 L137 95Z" fill="#fff"/>
          <ellipse cx="116" cy="104" rx="9" ry="3.5" fill="#ff8aa6"/>
          ${cheeks(80, 152, 86)}`
        };
      }
    },
    {
      id: 'trikeran', name: 'トリケラン', color: '#3cc46a',
      desc: '3本の 角で みんなを 守る 力もち。葉っぱが 大すき。',
      egg: ['#eaffd9', '#5ccf6a'],
      draw(p) {
        const f = `url(#${p}b)`;
        let dots = '';
        for (let i = 0; i < 12; i++) {
          const a = (i / 12) * Math.PI * 2;
          dots += `<circle cx="${(72 + Math.cos(a) * 42).toFixed(1)}" cy="${(90 + Math.sin(a) * 42).toFixed(1)}" r="5" fill="#fff" opacity=".65"/>`;
        }
        return {
          defs: rg(p + 'b', '#a8f5a0', '#2fae55') + rg(p + 'f', '#ffe27a', '#ff9f2e'),
          body: `
          <path d="M162 142 Q194 142 198 116 Q184 134 160 126Z" fill="${f}" ${S}/>
          <ellipse cx="152" cy="172" rx="13" ry="14" fill="${f}" ${S}/>
          <ellipse cx="118" cy="176" rx="13" ry="12" fill="${f}" ${S}/>
          <ellipse cx="126" cy="138" rx="54" ry="38" fill="${f}" ${S}/>
          <circle cx="140" cy="116" r="7" fill="#fff" opacity=".35"/><circle cx="160" cy="132" r="5" fill="#fff" opacity=".35"/><circle cx="122" cy="110" r="4" fill="#fff" opacity=".35"/>
          <ellipse cx="90" cy="178" rx="13" ry="12" fill="${f}" ${S}/>
          <circle cx="72" cy="90" r="52" fill="url(#${p}f)" ${S}/>
          ${dots}
          <path d="M50 76 Q32 46 40 26 Q56 48 66 72Z" fill="#fff4dc" ${S}/>
          <path d="M94 72 Q104 46 120 28 Q114 52 106 78Z" fill="#fff4dc" ${S}/>
          <ellipse cx="74" cy="110" rx="42" ry="36" fill="${f}" ${S}/>
          <ellipse cx="74" cy="128" rx="22" ry="13" fill="#c9f7c0"/>
          <path d="M67 114 L74 92 L81 114Z" fill="#fff4dc" ${S}/>
          ${eye(54, 104, 9)}${eye(94, 104, 9)}
          ${smile(74, 128, 18)}
          ${cheeks(44, 104, 122)}`
        };
      }
    },
    {
      id: 'pterappi', name: 'プテラッピ', color: '#9a6bff',
      desc: '空を とぶのが 大すき。雲の 上で お昼ねを するよ。',
      egg: ['#f1e6ff', '#a77bff'],
      draw(p) {
        const f = `url(#${p}b)`;
        const wing = `<path d="M96 108 L10 66 Q16 94 6 114 Q22 108 30 126 Q44 116 56 134 Q74 124 98 140Z" fill="url(#${p}w)" ${S}/>
          <path d="M92 112 L30 88 M84 120 L40 116" stroke="${OL}" stroke-width="2" opacity=".35" stroke-linecap="round"/>`;
        return {
          defs: rg(p + 'b', '#e0ccff', '#8a5cf0') + lg(p + 'w', '#d9c2ff', '#7d4ce0'),
          body: `
          ${wing}${mirror(wing)}
          <ellipse cx="88" cy="178" rx="11" ry="7" fill="#ffb347" ${S}/>
          <ellipse cx="112" cy="178" rx="11" ry="7" fill="#ffb347" ${S}/>
          <ellipse cx="100" cy="132" rx="30" ry="42" fill="${f}" ${S}/>
          <ellipse cx="100" cy="142" rx="18" ry="28" fill="#f3eaff"/>
          <path d="M84 50 Q58 18 36 24 Q64 44 80 72Z" fill="#ff7ab0" ${S}/>
          <circle cx="100" cy="72" r="32" fill="${f}" ${S}/>
          ${eye(87, 66, 9)}${eye(114, 66, 9)}
          <path d="M88 86 Q100 114 112 86 Q100 92 88 86Z" fill="#ffb347" ${S}/>
          ${cheeks(78, 122, 84)}
          ${spark(30, 40, 7)}${spark(172, 42, 6)}${spark(160, 20, 4)}`
        };
      }
    },
    {
      id: 'stegon', name: 'ステゴン', color: '#3d97ff',
      desc: 'せなかの 板が キラキラ 光る。うれしいと 色が かわるよ。',
      egg: ['#e3f3ff', '#4aa8ff'],
      draw(p) {
        const f = `url(#${p}b)`;
        let plates = '';
        [66, 86, 108, 130, 152].forEach((x, i) => {
          const dx = (x - 110) / 62;
          const y = 132 - 40 * Math.sqrt(Math.max(0, 1 - dx * dx)) + 8;
          const h = i === 2 ? 34 : (i === 1 || i === 3) ? 30 : 24;
          plates += `<path d="M${x - 13} ${y.toFixed(1)} L${x} ${(y - h).toFixed(1)} L${x + 13} ${y.toFixed(1)}Z" fill="${i % 2 ? '#ffd23f' : '#ff8a5c'}" ${S}/>`;
        });
        return {
          defs: rg(p + 'b', '#b4defe', '#2f86e8'),
          body: `
          ${plates}
          <path d="M166 136 Q196 128 196 100 Q184 122 160 120Z" fill="${f}" ${S}/>
          <path d="M190 108 L200 92 L198 114Z" fill="#ffd23f" ${S}/>
          <ellipse cx="80" cy="174" rx="12" ry="13" fill="${f}" ${S}/>
          <ellipse cx="154" cy="172" rx="12" ry="13" fill="${f}" ${S}/>
          <ellipse cx="110" cy="132" rx="62" ry="40" fill="${f}" ${S}/>
          <path d="M62 146 Q110 182 166 146 Q110 166 62 146Z" fill="#e2f3ff"/>
          <circle cx="124" cy="116" r="6" fill="#fff" opacity=".35"/><circle cx="146" cy="128" r="4" fill="#fff" opacity=".35"/><circle cx="104" cy="112" r="3.5" fill="#fff" opacity=".35"/>
          <ellipse cx="104" cy="178" rx="12" ry="11" fill="${f}" ${S}/>
          <ellipse cx="130" cy="178" rx="12" ry="11" fill="${f}" ${S}/>
          <ellipse cx="46" cy="134" rx="34" ry="29" fill="${f}" ${S}/>
          ${eye(34, 128, 9)}${eye(60, 128, 9)}
          ${smile(47, 148, 14)}
          ${cheeks(24, 70, 144)}`
        };
      }
    },
    {
      id: 'burakey', name: 'ナガクビン', color: '#20b9aa',
      desc: '長ーい 首で 高い 木の 実を 取ってくれる やさしい 子。',
      egg: ['#dcfff8', '#2ec4b6'],
      draw(p) {
        const f = `url(#${p}b)`;
        const neck = 'M112 136 Q152 118 148 56';
        return {
          defs: rg(p + 'b', '#a6fff2', '#19a99b'),
          body: `
          <path d="M36 150 Q6 162 4 136 Q18 146 42 138Z" fill="${f}" ${S}/>
          <ellipse cx="52" cy="174" rx="12" ry="13" fill="${f}" ${S}/>
          <ellipse cx="120" cy="172" rx="12" ry="13" fill="${f}" ${S}/>
          <path d="${neck}" fill="none" stroke="${OL}" stroke-width="38" stroke-linecap="round"/>
          <path d="${neck}" fill="none" stroke="#4fd8c8" stroke-width="31" stroke-linecap="round"/>
          <circle cx="146" cy="96" r="5" fill="#fff" opacity=".4"/><circle cx="140" cy="116" r="4" fill="#fff" opacity=".4"/>
          <ellipse cx="86" cy="146" rx="56" ry="34" fill="${f}" ${S}/>
          <circle cx="70" cy="132" r="7" fill="#fff" opacity=".35"/><circle cx="92" cy="126" r="5" fill="#fff" opacity=".35"/><circle cx="56" cy="150" r="4" fill="#fff" opacity=".35"/>
          <ellipse cx="74" cy="178" rx="12" ry="11" fill="${f}" ${S}/>
          <ellipse cx="102" cy="178" rx="12" ry="11" fill="${f}" ${S}/>
          <path d="M176 58 Q194 48 196 64 Q184 72 176 58Z" fill="#7ad65a" ${S}/>
          <ellipse cx="148" cy="46" rx="32" ry="25" fill="${f}" ${S}/>
          ${eye(136, 40, 8)}${eye(160, 40, 8)}
          ${smile(149, 56, 12)}
          ${cheeks(125, 172, 52)}`
        };
      }
    },
    {
      id: 'mokumon', name: 'モクモン', color: '#b7a6ff',
      desc: 'ふわふわの 雲の モンスター。ないちゃうと 雨が ふるよ。',
      egg: ['#ffffff', '#c9b8ff'],
      draw(p) {
        const C = [[58, 112, 32], [98, 88, 42], [142, 108, 34], [78, 138, 32], [124, 140, 32], [100, 124, 40]];
        const rainbow = [['#ff7a7a', 86], ['#ffd23f', 76], ['#6fd0ff', 66]]
          .map(([c, r]) => `<path d="M${100 - r} 118 A${r} ${r} 0 0 1 ${100 + r} 118" fill="none" stroke="${c}" stroke-width="10" stroke-linecap="round"/>`).join('');
        return {
          defs: rg(p + 'b', '#ffffff', '#d6cbff'),
          body: `
          ${rainbow}
          <ellipse cx="84" cy="174" rx="12" ry="8" fill="#ffc2dd" ${S}/>
          <ellipse cx="116" cy="174" rx="12" ry="8" fill="#ffc2dd" ${S}/>
          ${C.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r + 3.5}" fill="${OL}"/>`).join('')}
          ${C.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${p}b)"/>`).join('')}
          ${eye(84, 110, 10)}${eye(118, 110, 10)}
          ${mouth(101, 126, 16, 8)}
          ${cheeks(68, 134, 126)}
          <path d="M26 148 Q19 162 26 167 Q33 162 26 148Z" fill="#6fd0ff" ${S}/>
          <path d="M176 156 Q170 168 176 172 Q182 168 176 156Z" fill="#6fd0ff" ${S}/>`
        };
      }
    },
    {
      id: 'hinotamaru', name: 'ヒノタマル', color: '#ff5a36',
      desc: '体が ぽかぽか あったかい。寒い 日は だっこ してね。',
      egg: ['#fff0d6', '#ff5a36'],
      draw(p) {
        const arm = `<ellipse cx="38" cy="134" rx="13" ry="9" fill="#ff7a2e" ${S} transform="rotate(-30 38 134)"/>`;
        return {
          defs: lg(p + 'b', '#ffe15a', '#ff3d2e') + lg(p + 'i', '#fffbe0', '#ffcf3a'),
          body: `
          <circle cx="30" cy="70" r="5" fill="#ffb02e"/><circle cx="172" cy="60" r="6" fill="#ff7a2e"/><circle cx="160" cy="30" r="3.5" fill="#ffd23f"/><circle cx="44" cy="38" r="3.5" fill="#ff7a2e"/>
          ${arm}${mirror(arm)}
          <ellipse cx="82" cy="182" rx="13" ry="7" fill="#ff7a2e" ${S}/>
          <ellipse cx="118" cy="182" rx="13" ry="7" fill="#ff7a2e" ${S}/>
          <path d="M100 18 Q118 52 140 44 Q134 66 156 80 Q176 120 158 152 Q140 182 100 182 Q60 182 42 152 Q24 120 44 84 Q58 96 62 78 Q66 50 84 54 Q86 34 100 18Z" fill="url(#${p}b)" ${S}/>
          <path d="M100 74 Q112 98 126 96 Q142 128 130 154 Q118 174 100 174 Q82 174 70 154 Q58 128 74 96 Q88 98 100 74Z" fill="url(#${p}i)" opacity=".92"/>
          ${eye(84, 124, 10)}${eye(116, 124, 10)}
          ${mouth(100, 144, 18, 9)}
          ${cheeks(70, 130, 142)}`
        };
      }
    },
    {
      id: 'poyorin', name: 'ポヨリン', color: '#9a6bf0',
      desc: 'ぷるぷる ポヨーン！ ぶどうゼリーの 子。おさらの 上で おどるのが 大すき。',
      egg: ['#f1e6ff', '#a67cf5'],
      draw(p) {
        return {
          defs: rg(p + 'b', '#e4d2ff', '#8a5ae8'),
          body: `
          <ellipse cx="100" cy="174" rx="76" ry="13" fill="#fff" ${S}/>
          <path d="M42 168 Q38 124 50 96 Q58 78 100 78 Q142 78 150 96 Q162 124 158 168 Q100 180 42 168Z" fill="url(#${p}b)" ${S}/>
          <path d="M72 82 Q70 66 86 66 Q90 54 100 56 Q112 52 116 66 Q132 66 128 82 Q100 90 72 82Z" fill="#fff" ${S}/>
          <path d="M101 50 Q104 36 116 30" fill="none" stroke="#5a8a2a" stroke-width="3.5" stroke-linecap="round"/>
          <circle cx="100" cy="50" r="10" fill="#ff4f6d" ${S}/>
          <circle cx="97" cy="46" r="3" fill="#fff" opacity=".8"/>
          <ellipse cx="60" cy="118" rx="8" ry="18" fill="#fff" opacity=".6" transform="rotate(15 60 118)"/>
          <circle cx="144" cy="132" r="6" fill="none" stroke="#fff" stroke-width="2.5" opacity=".7"/>
          <circle cx="138" cy="108" r="3.5" fill="#fff" opacity=".7"/>
          ${eye(82, 122, 11)}${eye(120, 122, 11)}
          ${mouth(101, 142, 18, 8)}
          ${cheeks(64, 138, 146)}`
        };
      }
    },
    {
      id: 'kirahoshi', name: 'キラホシ', color: '#ffbf1a',
      desc: '夜空から 落ちてきた 星の 子。ねがいごとを 聞くのが 大すき。',
      egg: ['#fffbd0', '#ffc21a'],
      draw(p) {
        let d = '';
        for (let i = 0; i < 10; i++) {
          const a = (-90 + i * 36) * Math.PI / 180;
          const r = i % 2 ? 42 : 84;
          d += `${i ? 'L' : 'M'}${(100 + Math.cos(a) * r).toFixed(1)} ${(110 + Math.sin(a) * r).toFixed(1)} `;
        }
        return {
          defs: rg(p + 'b', '#fffbb0', '#ffb000'),
          body: `
          <path d="${d}Z" fill="url(#${p}b)" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/>
          <path d="M100 52 L108 76" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/>
          ${eye(84, 106, 10)}${eye(116, 106, 10)}
          ${smile(100, 124, 16)}
          ${cheeks(72, 128, 124)}
          ${spark(28, 40, 10, '#fff7a0')}${spark(174, 34, 8, '#fff')}${spark(178, 150, 9, '#ffe066')}${spark(22, 150, 6, '#fff')}`
        };
      }
    },
    {
      id: 'dorakoron', name: 'ドラコロン', color: '#ff5c8a',
      desc: '小さな ドラゴン。しっぽの 火で マシュマロを やくのが とくい。',
      egg: ['#ffe6ef', '#ff5c8a'],
      draw(p) {
        const f = `url(#${p}b)`;
        const wing = `<path d="M66 110 Q26 72 20 112 Q34 106 38 124 Q50 114 66 128Z" fill="#ffd0e0" ${S}/>`;
        const horn = `<path d="M76 58 Q66 32 80 22 Q82 44 92 54Z" fill="#fff4dc" ${S}/>`;
        return {
          defs: rg(p + 'b', '#ffb3c9', '#e8456f'),
          body: `
          <path d="M136 160 Q178 172 180 138 Q168 158 132 146Z" fill="${f}" ${S}/>
          <path d="M180 140 Q168 124 178 108 Q182 120 192 118 Q196 134 180 140Z" fill="#ffb02e" ${S}/>
          ${wing}${mirror(wing)}
          <ellipse cx="82" cy="178" rx="15" ry="11" fill="${f}" ${S}/>
          <ellipse cx="118" cy="178" rx="15" ry="11" fill="${f}" ${S}/>
          <ellipse cx="100" cy="140" rx="44" ry="40" fill="${f}" ${S}/>
          <ellipse cx="100" cy="150" rx="26" ry="26" fill="#fff0d8"/>
          <path d="M82 142 H118 M80 154 H120 M84 166 H116" stroke="#f4cfa8" stroke-width="3" stroke-linecap="round"/>
          ${horn}${mirror(horn)}
          <ellipse cx="100" cy="86" rx="46" ry="38" fill="${f}" ${S}/>
          ${eye(84, 82, 11)}${eye(116, 82, 11)}
          ${smile(100, 102, 18)}
          <path d="M104 106 L108 113 L111 105Z" fill="#fff" ${S} stroke-width="2"/>
          ${cheeks(66, 134, 100)}`
        };
      }
    },
    {
      id: 'ankiron', name: 'アンキロン', color: '#d98a1f',
      desc: 'かたい よろいの せなか。しっぽの こぶで ドンドン たいこを たたくよ。',
      egg: ['#fff4d6', '#e0a030'],
      draw(p) {
        const f = `url(#${p}b)`;
        let studs = '';
        [[70, 116], [92, 106], [116, 106], [140, 116], [80, 134], [104, 128], [128, 134], [152, 136]]
          .forEach(([x, y]) => { studs += `<ellipse cx="${x}" cy="${y}" rx="9" ry="6" fill="#fff3c4" opacity=".75"/>`; });
        return {
          defs: rg(p + 'b', '#ffd27a', '#d98a1f'),
          body: `
          <path d="M160 150 Q186 152 186 134" fill="none" stroke="${OL}" stroke-width="13" stroke-linecap="round"/>
          <path d="M160 150 Q186 152 186 134" fill="none" stroke="#f0a83a" stroke-width="7" stroke-linecap="round"/>
          <g fill="#fff4dc" ${S}><path d="M178 124 L176 110 L186 120Z"/><path d="M196 128 L204 118 L200 134Z"/></g>
          <ellipse cx="188" cy="130" rx="13" ry="11" fill="#b8742a" ${S}/>
          <ellipse cx="68" cy="174" rx="12" ry="11" fill="${f}" ${S}/>
          <ellipse cx="150" cy="172" rx="12" ry="11" fill="${f}" ${S}/>
          <g fill="#fff4dc" ${S}><path d="M44 140 L30 132 L42 126Z"/><path d="M164 132 L178 122 L172 138Z"/><path d="M60 104 L50 90 L68 96Z"/><path d="M146 98 L156 84 L152 104Z"/></g>
          <path d="M40 152 Q40 92 104 90 Q168 92 168 152 Z" fill="${f}" ${S}/>
          ${studs}
          <path d="M40 152 Q104 166 168 152 Q104 174 40 152Z" fill="#ffe9b8" ${S} stroke-width="2.5"/>
          <ellipse cx="94" cy="178" rx="12" ry="10" fill="${f}" ${S}/>
          <ellipse cx="124" cy="178" rx="12" ry="10" fill="${f}" ${S}/>
          <ellipse cx="42" cy="140" rx="30" ry="25" fill="${f}" ${S}/>
          ${eye(32, 134, 8)}${eye(54, 134, 8)}
          ${smile(43, 152, 12)}
          ${cheeks(20, 64, 148)}`
        };
      }
    },
    {
      id: 'pakikero', name: 'パキケロ', color: '#6fb52a',
      desc: '丸い おでこが じまん。ごっつんこ しても へっちゃら！',
      egg: ['#f0ffdc', '#8bc34a'],
      draw(p) {
        const f = `url(#${p}b)`;
        const arm = `<ellipse cx="62" cy="134" rx="10" ry="7" fill="${f}" ${S} transform="rotate(-35 62 134)"/>`;
        return {
          defs: rg(p + 'b', '#d6f59a', '#6fb52a') + rg(p + 'd', '#ffe0b0', '#ff9a4a'),
          body: `
          <path d="M66 156 Q24 166 14 136 Q40 148 70 140Z" fill="${f}" ${S}/>
          <ellipse cx="84" cy="178" rx="15" ry="11" fill="${f}" ${S}/>
          <ellipse cx="116" cy="178" rx="15" ry="11" fill="${f}" ${S}/>
          <ellipse cx="100" cy="142" rx="40" ry="38" fill="${f}" ${S}/>
          <ellipse cx="100" cy="150" rx="24" ry="26" fill="#f2ffd8"/>
          ${arm}${mirror(arm)}
          <ellipse cx="100" cy="86" rx="46" ry="34" fill="${f}" ${S}/>
          <path d="M58 78 Q58 28 100 26 Q142 28 142 78 Q100 62 58 78Z" fill="url(#${p}d)" ${S}/>
          <g fill="#fff4dc" ${S} stroke-width="2.5"><circle cx="60" cy="80" r="5"/><circle cx="74" cy="72" r="5"/><circle cx="126" cy="72" r="5"/><circle cx="140" cy="80" r="5"/></g>
          <ellipse cx="86" cy="40" rx="9" ry="5" fill="#fff" opacity=".6"/>
          ${eye(84, 90, 10)}${eye(116, 90, 10)}
          ${smile(100, 108, 16)}
          ${cheeks(68, 132, 104)}`
        };
      }
    },
    {
      id: 'spinon', name: 'スピノン', color: '#4a62e8',
      desc: 'せなかの ほで 風を 受けて、すいすい 泳ぐのが とくい。',
      egg: ['#e8ecff', '#5a7dff'],
      draw(p) {
        const f = `url(#${p}b)`;
        return {
          defs: rg(p + 'b', '#a9bbff', '#4a62e8') + lg(p + 's', '#ffd27a', '#ff6a3d'),
          body: `
          <path d="M60 126 Q66 40 110 28 Q150 40 158 126Z" fill="url(#${p}s)" ${S}/>
          <path d="M82 120 L86 64 M106 120 L110 42 M130 120 L134 64" stroke="${OL}" stroke-width="2.5" opacity=".35" stroke-linecap="round"/>
          <path d="M150 152 Q190 156 198 128 Q178 146 148 138Z" fill="${f}" ${S}/>
          <ellipse cx="90" cy="178" rx="14" ry="11" fill="${f}" ${S}/>
          <ellipse cx="134" cy="178" rx="14" ry="11" fill="${f}" ${S}/>
          <ellipse cx="110" cy="142" rx="52" ry="38" fill="${f}" ${S}/>
          <ellipse cx="112" cy="154" rx="32" ry="22" fill="#e4eaff"/>
          <ellipse cx="50" cy="118" rx="40" ry="26" fill="${f}" ${S}/>
          <circle cx="16" cy="114" r="2.5" fill="${OL}"/><circle cx="22" cy="110" r="2.5" fill="${OL}"/>
          ${eye(44, 108, 9)}${eye(68, 108, 9)}
          <path d="M20 128 Q46 144 72 130" fill="none" stroke="${OL}" stroke-width="3.5" stroke-linecap="round"/>
          <path d="M34 134 L37 140 L40 135Z M54 136 L57 141 L60 135Z" fill="#fff"/>
          ${cheeks(30, 80, 126)}`
        };
      }
    },
    {
      id: 'kaminarin', name: 'カミナリン', color: '#e6b800',
      desc: 'ピカッと 光る かみなりの 子。うれしいと 体が パチパチ するよ。',
      egg: ['#fffbe0', '#ffd600'],
      draw(p) {
        let d = '';
        for (let i = 0; i < 20; i++) {
          const a = (-90 + i * 18) * Math.PI / 180;
          const r = i % 2 ? 58 : 68;
          d += `${i ? 'L' : 'M'}${(100 + Math.cos(a) * r).toFixed(1)} ${(116 + Math.sin(a) * r * 0.92).toFixed(1)} `;
        }
        const bolt = (x, y, s) => `<path d="M${x} ${y} l${-6 * s} ${12 * s} h${6 * s} l${-4 * s} ${10 * s} l${12 * s} ${-15 * s} h${-6 * s} l${4 * s} ${-7 * s}Z" fill="#ffd600" ${S} stroke-width="2.5"/>`;
        return {
          defs: rg(p + 'b', '#fff59a', '#ffc400'),
          body: `
          <path d="M102 8 L84 46 L100 46 L90 74 L122 34 L106 34 L118 8Z" fill="#8b6bff" ${S}/>
          <ellipse cx="80" cy="180" rx="14" ry="8" fill="#8b6bff" ${S}/>
          <ellipse cx="120" cy="180" rx="14" ry="8" fill="#8b6bff" ${S}/>
          <path d="${d}Z" fill="url(#${p}b)" ${S}/>
          ${eye(80, 110, 11)}${eye(120, 110, 11)}
          ${mouth(100, 132, 20, 9)}
          <g fill="#b39bff" opacity=".7"><ellipse cx="62" cy="134" rx="9" ry="5"/><ellipse cx="138" cy="134" rx="9" ry="5"/></g>
          ${bolt(28, 60, 1)}${bolt(176, 92, 0.8)}${bolt(170, 162, 0.7)}`
        };
      }
    },
    {
      id: 'yukidaman', name: 'ユキダマン', color: '#4aa8e8',
      desc: 'ふわふわの 毛の 雪の 子。マフラーが 大すき。',
      egg: ['#f4fbff', '#9fd4ff'],
      draw(p) {
        const C = [[100, 124, 56], [78, 72, 16], [100, 64, 18], [122, 72, 16], [50, 118, 14], [150, 118, 14]];
        return {
          defs: rg(p + 'b', '#ffffff', '#cfe8ff'),
          body: `
          <ellipse cx="80" cy="180" rx="16" ry="9" fill="#7fc4ff" ${S}/>
          <ellipse cx="120" cy="180" rx="16" ry="9" fill="#7fc4ff" ${S}/>
          ${C.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r + 3.5}" fill="${OL}"/>`).join('')}
          ${C.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${p}b)"/>`).join('')}
          <path d="M60 140 Q100 156 140 140 L140 152 Q100 168 60 152Z" fill="#ff5c7a" ${S}/>
          <path d="M120 152 L124 180 L136 178 L132 150Z" fill="#ff5c7a" ${S}/>
          <path d="M66 146 v8 M82 150 v9 M98 152 v9 M114 151 v9 M130 147 v8" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/>
          ${eye(84, 106, 10)}${eye(116, 106, 10)}
          <ellipse cx="100" cy="122" rx="6" ry="4.5" fill="#7fc4ff" ${S} stroke-width="2.5"/>
          ${smile(100, 128, 14)}
          ${cheeks(68, 132, 124)}
          ${spark(30, 50, 7, '#bfe6ff')}${spark(172, 46, 6, '#bfe6ff')}${spark(176, 160, 5, '#ffffff')}`
        };
      }
    },
    {
      id: 'happaru', name: 'ハッパル', color: '#3fb83a',
      desc: '頭の 葉っぱで お日さまを あびて 元気に なるよ。',
      egg: ['#efffe6', '#5ccf4a'],
      draw(p) {
        const leaf = `<path d="M100 58 Q66 22 50 44 Q70 66 100 58Z" fill="#7ad65a" ${S}/><path d="M98 56 Q76 42 58 46" fill="none" stroke="${OL}" stroke-width="2" opacity=".4"/>`;
        return {
          defs: rg(p + 'b', '#c8f7a0', '#4cbf3a'),
          body: `
          <path d="M100 66 L100 46" stroke="${OL}" stroke-width="4" stroke-linecap="round"/>
          ${leaf}${mirror(leaf)}
          <circle cx="100" cy="42" r="6" fill="#ff8fb8" ${S} stroke-width="2.5"/>
          <path d="M80 178 q-4 8 -12 8 M120 178 q4 8 12 8" stroke="#a0703f" stroke-width="5" stroke-linecap="round" fill="none"/>
          <path d="M100 60 Q150 62 156 120 Q160 180 100 182 Q40 180 44 120 Q50 62 100 60Z" fill="url(#${p}b)" ${S}/>
          <ellipse cx="72" cy="92" rx="8" ry="14" fill="#fff" opacity=".45" transform="rotate(30 72 92)"/>
          ${eye(84, 114, 10)}${eye(116, 114, 10)}
          ${mouth(100, 134, 18, 8)}
          ${cheeks(68, 132, 136)}`
        };
      }
    },
    {
      id: 'umiryu', name: 'ウミリュー', color: '#2a86d6',
      desc: '海の 中を ゆうゆう 泳ぐ。波の 上で お昼ね するよ。',
      egg: ['#e2f4ff', '#2f8fe0'],
      draw(p) {
        const f = `url(#${p}b)`;
        const neck = 'M110 158 Q74 116 92 68';
        return {
          defs: rg(p + 'b', '#9fdcff', '#2a86d6'),
          body: `
          <path d="M0 162 Q25 150 50 162 T100 162 T150 162 T200 162 V200 H0Z" fill="#6fd0ff" opacity=".55"/>
          <ellipse cx="128" cy="160" rx="52" ry="26" fill="${f}" ${S}/>
          <path d="M170 150 Q196 140 194 120 Q184 140 164 142Z" fill="${f}" ${S}/>
          <path d="${neck}" fill="none" stroke="${OL}" stroke-width="34" stroke-linecap="round"/>
          <path d="${neck}" fill="none" stroke="#4aa8ee" stroke-width="27" stroke-linecap="round"/>
          <circle cx="140" cy="148" r="6" fill="#fff" opacity=".4"/><circle cx="158" cy="156" r="4" fill="#fff" opacity=".4"/>
          <ellipse cx="94" cy="58" rx="32" ry="24" fill="${f}" ${S}/>
          <path d="M80 36 Q86 22 96 34 Q104 20 110 36" fill="#7fe0d0" ${S}/>
          ${eye(82, 52, 8)}${eye(106, 52, 8)}
          ${smile(94, 68, 12)}
          ${cheeks(70, 118, 64)}
          <path d="M0 172 Q25 162 50 172 T100 172 T150 172 T200 172 V200 H0Z" fill="#9fe3ff" ${S} stroke-width="2.5"/>
          <circle cx="40" cy="120" r="5" fill="none" stroke="#6fd0ff" stroke-width="2.5"/><circle cx="30" cy="100" r="3" fill="none" stroke="#6fd0ff" stroke-width="2.5"/>`
        };
      }
    },
    {
      id: 'obaketto', name: 'オバケット', color: '#8b6bff',
      desc: 'ふわっと うかぶ やさしい おばけ。暗い ところを てらして くれるよ。',
      egg: ['#f6f2ff', '#b9a6ff'],
      draw(p) {
        const arm = `<ellipse cx="44" cy="120" rx="14" ry="8" fill="url(#${p}b)" ${S} transform="rotate(-30 44 120)"/>`;
        return {
          defs: rg(p + 'b', '#ffffff', '#d9ccff'),
          body: `
          ${arm}${mirror(arm)}
          <path d="M46 168 Q36 60 100 40 Q164 60 154 168 Q140 156 126 172 Q113 156 100 172 Q87 156 74 172 Q60 156 46 168Z" fill="url(#${p}b)" ${S}/>
          <path d="M120 44 L136 34 L134 52Z M120 44 L104 34 L106 52Z" fill="#ff7ab0" ${S} stroke-width="2.5"/>
          <circle cx="120" cy="44" r="5" fill="#ff7ab0" ${S} stroke-width="2.5"/>
          ${eye(84, 100, 12)}${eye(116, 100, 12)}
          <ellipse cx="100" cy="128" rx="7" ry="9" fill="#9b2545" ${S}/>
          ${cheeks(66, 134, 122)}
          ${spark(28, 50, 7, '#fff7a0')}${spark(172, 70, 6, '#fff')}${spark(176, 150, 5, '#e6dcff')}`
        };
      }
    },
    {
      id: 'kinokoro', name: 'キノコロ', color: '#e8453c',
      desc: '森の キノコの 子。雨の 日は かさで みんなを 守るよ。',
      egg: ['#fff0ea', '#ff5a4a'],
      draw(p) {
        const arm = `<ellipse cx="56" cy="138" rx="10" ry="7" fill="#fff3dc" ${S} transform="rotate(-30 56 138)"/>`;
        return {
          defs: rg(p + 'b', '#ff9a8a', '#e8352c'),
          body: `
          <ellipse cx="82" cy="182" rx="14" ry="8" fill="#c8904f" ${S}/>
          <ellipse cx="118" cy="182" rx="14" ry="8" fill="#c8904f" ${S}/>
          ${arm}${mirror(arm)}
          <path d="M62 96 Q54 168 72 180 H128 Q146 168 138 96Z" fill="#fff3dc" ${S}/>
          <path d="M22 102 Q20 28 100 26 Q180 28 178 102 Q100 118 22 102Z" fill="url(#${p}b)" ${S}/>
          <g fill="#fff"><circle cx="64" cy="58" r="10"/><circle cx="104" cy="44" r="8"/><circle cx="142" cy="62" r="11"/><circle cx="96" cy="80" r="7"/><circle cx="40" cy="88" r="6"/><circle cx="162" cy="92" r="6"/></g>
          ${eye(84, 130, 10)}${eye(116, 130, 10)}
          ${smile(100, 150, 14)}
          ${cheeks(72, 128, 148)}`
        };
      }
    },
    {
      id: 'nijidora', name: 'ニジドラ', color: '#d85bd0',
      desc: 'にじから 生まれた まぼろしの ドラゴン。会えたら とっても ラッキー！',
      egg: ['#fff6fd', '#ff9be0'],
      draw(p) {
        const f = `url(#${p}b)`;
        const wing = `<path d="M64 112 Q20 80 16 116 Q30 112 34 128 Q46 118 64 130Z" fill="#e6f7ff" ${S}/>`;
        const mane = [['#ff7a7a', 70, 52], ['#ffd23f', 84, 44], ['#7ad65a', 100, 40], ['#6fd0ff', 116, 44], ['#b98cff', 130, 52]]
          .map(([c, x, y]) => `<circle cx="${x}" cy="${y}" r="14" fill="${c}" ${S}/>`).join('');
        return {
          defs: rg(p + 'b', '#ffffff', '#ffc2ec'),
          body: `
          <path d="M136 160 Q178 172 182 140 Q168 158 132 146Z" fill="${f}" ${S}/>
          <circle cx="182" cy="136" r="8" fill="#ffd23f" ${S}/>
          ${wing}${mirror(wing)}
          <ellipse cx="82" cy="178" rx="15" ry="11" fill="${f}" ${S}/>
          <ellipse cx="118" cy="178" rx="15" ry="11" fill="${f}" ${S}/>
          <ellipse cx="100" cy="142" rx="42" ry="38" fill="${f}" ${S}/>
          <ellipse cx="100" cy="150" rx="24" ry="24" fill="#fff6d8"/>
          ${mane}
          <ellipse cx="100" cy="88" rx="44" ry="36" fill="${f}" ${S}/>
          <path d="M94 56 L100 26 L106 56Z" fill="#ffd23f" ${S}/>
          ${eye(84, 86, 11)}${eye(116, 86, 11)}
          ${smile(100, 106, 16)}
          ${cheeks(66, 134, 102)}
          ${spark(26, 50, 8, '#ffd23f')}${spark(174, 44, 7, '#ff9be0')}${spark(30, 164, 5, '#6fd0ff')}`
        };
      }
    },
    /* ===== ここから 21〜40たいめ ===== */
    {
      id: 'piyokon', name: 'ピヨコン', color: '#f2a900',
      desc: 'たまごの からを はいた まま 歩く 赤ちゃん きょうりゅう。ピヨピヨ 歌うよ。',
      egg: ['#fffbe0', '#ffd23f'],
      draw(p) {
        const f = `url(#${p}b)`;
        const wing = `<ellipse cx="50" cy="112" rx="14" ry="22" fill="${f}" ${S} transform="rotate(30 50 112)"/>`;
        return {
          defs: rg(p + 'b', '#fff6a8', '#ffc21a'),
          body: `
          <ellipse cx="82" cy="182" rx="13" ry="7" fill="#ff9f2e" ${S}/>
          <ellipse cx="118" cy="182" rx="13" ry="7" fill="#ff9f2e" ${S}/>
          ${wing}${mirror(wing)}
          <circle cx="100" cy="112" r="54" fill="${f}" ${S}/>
          <path d="M98 60 Q88 38 102 34 Q100 48 108 58Z" fill="${f}" ${S}/>
          <path d="M44 132 L56 120 L68 134 L82 118 L94 134 L106 118 L120 134 L132 118 L146 134 L156 124 Q160 184 100 184 Q40 184 44 132Z" fill="#fffaf0" ${S}/>
          <circle cx="72" cy="158" r="6" fill="#ffd8a8"/><circle cx="122" cy="166" r="5" fill="#ffd8a8"/><circle cx="138" cy="146" r="4" fill="#ffd8a8"/>
          ${eye(82, 94, 10)}${eye(118, 94, 10)}
          <path d="M90 108 L110 108 L100 120Z" fill="#ff9f2e" ${S}/>
          ${cheeks(68, 132, 110)}`
        };
      }
    },
    {
      id: 'mofuran', name: 'モフラン', color: '#ff5fa2',
      desc: 'ふわふわの 毛で できた モンスター。だっこすると とっても あったかい。',
      egg: ['#fff0f7', '#ff8fc0'],
      draw(p) {
        const f = `url(#${p}b)`;
        let fluff = '';
        for (let i = 0; i < 14; i++) {
          const a = (i / 14) * Math.PI * 2;
          fluff += `<circle cx="${(100 + Math.cos(a) * 56).toFixed(1)}" cy="${(116 + Math.sin(a) * 52).toFixed(1)}" r="18" fill="${f}" ${S}/>`;
        }
        const ant = `<path d="M86 66 Q80 44 68 38" fill="none" stroke="${OL}" stroke-width="3.5" stroke-linecap="round"/><circle cx="68" cy="38" r="8" fill="#ffd23f" ${S}/>`;
        return {
          defs: rg(p + 'b', '#ffe0f0', '#ff7ab8'),
          body: `
          ${ant}${mirror(ant)}
          <ellipse cx="80" cy="180" rx="14" ry="8" fill="#ff7ab8" ${S}/>
          <ellipse cx="120" cy="180" rx="14" ry="8" fill="#ff7ab8" ${S}/>
          ${fluff}
          <ellipse cx="100" cy="116" rx="58" ry="54" fill="${f}"/>
          ${eye(84, 108, 11)}${eye(116, 108, 11)}
          ${smile(100, 130, 14)}
          ${cheeks(66, 134, 126)}`
        };
      }
    },
    {
      id: 'hanarin', name: 'ハナリン', color: '#ff6fa8',
      desc: '花の 国から 来た 子。にこっと わらうと 花が ぱっと 開くよ。',
      egg: ['#fff3f8', '#ff9bc8'],
      draw(p) {
        let petals = '';
        for (let i = 0; i < 8; i++) {
          const deg = i * 45;
          const a = deg * Math.PI / 180;
          const x = (100 + Math.cos(a) * 46).toFixed(1), y = (90 + Math.sin(a) * 46).toFixed(1);
          petals += `<ellipse cx="${x}" cy="${y}" rx="19" ry="27" transform="rotate(${deg + 90} ${x} ${y})" fill="url(#${p}p)" ${S}/>`;
        }
        const leaf = `<path d="M98 160 Q70 140 56 156 Q74 174 98 166Z" fill="#7ad65a" ${S}/>`;
        return {
          defs: rg(p + 'p', '#ffd0e6', '#ff6fa8') + rg(p + 'f', '#fffbe0', '#ffd23f'),
          body: `
          <path d="M86 128 Q80 176 88 184 H112 Q120 176 114 128Z" fill="#5ccf6a" ${S}/>
          ${leaf}${mirror(leaf)}
          ${petals}
          <circle cx="100" cy="90" r="40" fill="url(#${p}f)" ${S}/>
          ${eye(86, 86, 9)}${eye(114, 86, 9)}
          ${smile(100, 104, 14)}
          ${cheeks(74, 126, 100)}`
        };
      }
    },
    {
      id: 'mimitto', name: 'ミミット', color: '#2fbf9c',
      desc: '長い 耳で 遠くの 音も 聞こえる。名前を よぶと ぴょんと とんで くるよ。',
      egg: ['#e6fff6', '#5fd6b8'],
      draw(p) {
        const f = `url(#${p}b)`;
        const ear = `<g transform="rotate(-14 76 60)"><ellipse cx="76" cy="58" rx="15" ry="42" fill="${f}" ${S}/><ellipse cx="76" cy="62" rx="7" ry="30" fill="#ffb3cf"/></g>`;
        return {
          defs: rg(p + 'b', '#c9fff0', '#2fbf9c'),
          body: `
          ${ear}${mirror(ear)}
          <ellipse cx="80" cy="180" rx="15" ry="9" fill="${f}" ${S}/>
          <ellipse cx="120" cy="180" rx="15" ry="9" fill="${f}" ${S}/>
          <ellipse cx="100" cy="128" rx="56" ry="54" fill="${f}" ${S}/>
          <ellipse cx="100" cy="148" rx="32" ry="28" fill="#f0fffa"/>
          ${eye(82, 114, 10)}${eye(118, 114, 10)}
          <path d="M95 128 H105 L100 134Z" fill="#ff6f9f" ${S}/>
          <path d="M90 138 Q95 144 100 138 Q105 144 110 138" fill="none" stroke="${OL}" stroke-width="3" stroke-linecap="round"/>
          ${cheeks(68, 132, 132)}`
        };
      }
    },
    {
      id: 'nekoron', name: 'ネコロン', color: '#f08a24',
      desc: 'ねこみたいな モンスター。ひなたぼっこと 毛糸の ボールが 大すき。',
      egg: ['#fff4e6', '#ffb36b'],
      draw(p) {
        const f = `url(#${p}b)`;
        const ear = `<path d="M58 70 L54 30 L88 56Z" fill="${f}" ${S}/><path d="M62 62 L60 40 L78 54Z" fill="#ffb3cf"/>`;
        const wh = `<path d="M62 112 H38 M62 120 L40 128" stroke="${OL}" stroke-width="2.5" stroke-linecap="round"/>`;
        return {
          defs: rg(p + 'b', '#ffe0b8', '#f59a3c'),
          body: `
          <path d="M146 164 Q186 160 178 120 Q172 104 160 112 Q170 132 144 148Z" fill="${f}" ${S}/>
          <ellipse cx="82" cy="180" rx="15" ry="9" fill="${f}" ${S}/>
          <ellipse cx="118" cy="180" rx="15" ry="9" fill="${f}" ${S}/>
          <ellipse cx="100" cy="146" rx="44" ry="38" fill="${f}" ${S}/>
          <ellipse cx="100" cy="154" rx="24" ry="22" fill="#fff4e6"/>
          ${ear}${mirror(ear)}
          <ellipse cx="100" cy="96" rx="50" ry="42" fill="${f}" ${S}/>
          <path d="M88 58 Q100 66 112 58" fill="none" stroke="#d8771c" stroke-width="4" stroke-linecap="round"/>
          ${eye(82, 94, 10)}${eye(118, 94, 10)}
          <path d="M95 108 H105 L100 114Z" fill="#ff6f9f" ${S}/>
          <path d="M90 118 Q95 124 100 118 Q105 124 110 118" fill="none" stroke="${OL}" stroke-width="3" stroke-linecap="round"/>
          ${wh}${mirror(wh)}
          ${cheeks(66, 134, 114)}`
        };
      }
    },
    {
      id: 'kujiran', name: 'クジラン', color: '#2f7fe0',
      desc: '大きな 体の くじらの 子。せなかから 水を ふき上げて にじを 作るよ。',
      egg: ['#e6f2ff', '#4a90ff'],
      draw(p) {
        const f = `url(#${p}b)`;
        const fin = `<path d="M40 140 Q18 150 20 168 Q36 160 48 152Z" fill="${f}" ${S}/>`;
        return {
          defs: lg(p + 'b', '#7cc0ff', '#2a6fd6'),
          body: `
          <path d="M100 74 V48" stroke="#6fd0ff" stroke-width="6" stroke-linecap="round"/>
          <path d="M100 52 Q90 32 74 34 M100 52 Q110 32 126 34" fill="none" stroke="#6fd0ff" stroke-width="6" stroke-linecap="round"/>
          <circle cx="70" cy="28" r="5" fill="#6fd0ff"/><circle cx="130" cy="28" r="5" fill="#6fd0ff"/><circle cx="100" cy="22" r="4" fill="#6fd0ff"/>
          ${fin}${mirror(fin)}
          <ellipse cx="100" cy="128" rx="74" ry="56" fill="${f}" ${S}/>
          <path d="M40 146 Q100 196 160 146 Q100 168 40 146Z" fill="#e8f4ff"/>
          <path d="M66 162 L70 174 M84 168 L86 180 M100 170 V182 M116 168 L114 180 M134 162 L130 174" stroke="#b8d8f5" stroke-width="3" stroke-linecap="round"/>
          ${eye(76, 114, 11)}${eye(124, 114, 11)}
          ${smile(100, 134, 24)}
          ${cheeks(58, 142, 132)}`
        };
      }
    },
    {
      id: 'takorin', name: 'タコリン', color: '#ff5c7a',
      desc: '8本の 足で いろんな ことが いっぺんに できる。おえかきが とくい。',
      egg: ['#fff0f3', '#ff7a95'],
      draw(p) {
        const f = `url(#${p}b)`;
        let legs = '';
        [[52, 30], [72, 14], [92, 4], [108, -4], [128, -14], [148, -30]].forEach(([x, d]) => {
          const path = `M${x} 120 Q${x - d * 0.6} 160 ${x - d} 178`;
          legs += `<path d="${path}" fill="none" stroke="${OL}" stroke-width="20" stroke-linecap="round"/>` +
            `<path d="${path}" fill="none" stroke="#ff7a95" stroke-width="12.5" stroke-linecap="round"/>`;
        });
        return {
          defs: rg(p + 'b', '#ffc2cf', '#ff4f72'),
          body: `
          ${legs}
          <ellipse cx="100" cy="90" rx="58" ry="56" fill="${f}" ${S}/>
          <circle cx="70" cy="58" r="7" fill="#fff" opacity=".45"/><circle cx="84" cy="44" r="4" fill="#fff" opacity=".45"/>
          ${eye(80, 94, 11)}${eye(120, 94, 11)}
          <ellipse cx="100" cy="120" rx="8" ry="7" fill="#9b2545" ${S}/>
          ${cheeks(62, 138, 112)}`
        };
      }
    },
    {
      id: 'pengira', name: 'ペンギラ', color: '#3d5fb0',
      desc: 'ペンギンみたいな きょうりゅう。氷の 上を おなかで すべるのが 大すき。',
      egg: ['#eef3ff', '#5a7fd6'],
      draw(p) {
        const f = `url(#${p}b)`;
        const flip = `<path d="M54 118 Q28 136 34 160 Q50 150 58 138Z" fill="${f}" ${S}/>`;
        return {
          defs: rg(p + 'b', '#7f9be0', '#2d3f84'),
          body: `
          <ellipse cx="82" cy="182" rx="15" ry="7" fill="#ffa53d" ${S}/>
          <ellipse cx="118" cy="182" rx="15" ry="7" fill="#ffa53d" ${S}/>
          ${flip}${mirror(flip)}
          <g fill="#6fd0ff" ${S}><path d="M84 44 L92 24 L100 42Z"/><path d="M100 42 L110 20 L116 44Z"/></g>
          <ellipse cx="100" cy="114" rx="52" ry="70" fill="${f}" ${S}/>
          <ellipse cx="100" cy="138" rx="34" ry="42" fill="#fff"/>
          <path d="M66 94 Q66 66 100 66 Q134 66 134 94 Q134 112 100 112 Q66 112 66 94Z" fill="#fff"/>
          ${eye(84, 90, 10)}${eye(116, 90, 10)}
          <path d="M90 104 L110 104 L100 116Z" fill="#ffa53d" ${S}/>
          ${cheeks(70, 130, 106)}`
        };
      }
    },
    {
      id: 'kamegon', name: 'カメゴン', color: '#1f9fd0',
      desc: '海を 旅する かめの モンスター。こうらの 中は ひみつきち だよ。',
      egg: ['#e6f9ff', '#4fb7e0'],
      draw(p) {
        const sk = `url(#${p}s)`;
        return {
          defs: rg(p + 'b', '#8ee0ff', '#1f7fc0') + rg(p + 's', '#d4ffe8', '#6fd6a6'),
          body: `
          <path d="M160 140 Q182 140 186 128 Q172 126 158 128Z" fill="${sk}" ${S}/>
          <ellipse cx="66" cy="168" rx="14" ry="14" fill="${sk}" ${S}/>
          <ellipse cx="140" cy="168" rx="14" ry="14" fill="${sk}" ${S}/>
          <path d="M56 140 Q58 74 112 72 Q166 74 168 140Z" fill="url(#${p}b)" ${S}/>
          <path d="M112 76 V138 M84 86 L96 112 L84 138 M140 86 L128 112 L140 138 M96 112 H128" fill="none" stroke="#fff" stroke-width="3" opacity=".55" stroke-linecap="round"/>
          <rect x="50" y="134" width="124" height="16" rx="8" fill="#ffd27a" ${S}/>
          <circle cx="46" cy="114" r="30" fill="${sk}" ${S}/>
          ${eye(36, 108, 9)}${eye(60, 108, 9)}
          ${smile(48, 126, 14)}
          ${cheeks(26, 70, 122)}`
        };
      }
    },
    {
      id: 'shizukun', name: 'シズクン', color: '#26a8e0',
      desc: '雨の しずくから 生まれた 子。のどが かわいた 花に 水を あげて 回るよ。',
      egg: ['#eafaff', '#6fd0ff'],
      draw(p) {
        const f = `url(#${p}b)`;
        const arm = `<ellipse cx="52" cy="138" rx="10" ry="7" fill="${f}" ${S} transform="rotate(-30 52 138)"/>`;
        return {
          defs: rg(p + 'b', '#e6fbff', '#38b4ec'),
          body: `
          <ellipse cx="84" cy="184" rx="12" ry="6" fill="#38b4ec" ${S}/>
          <ellipse cx="116" cy="184" rx="12" ry="6" fill="#38b4ec" ${S}/>
          ${arm}${mirror(arm)}
          <path d="M100 24 Q152 92 152 130 A52 52 0 0 1 48 130 Q48 92 100 24Z" fill="${f}" ${S}/>
          <ellipse cx="76" cy="98" rx="8" ry="16" fill="#fff" opacity=".7" transform="rotate(25 76 98)"/>
          ${eye(84, 126, 10)}${eye(116, 126, 10)}
          ${smile(100, 146, 14)}
          ${cheeks(70, 130, 144)}
          ${spark(160, 50, 7, '#6fd0ff')}${spark(38, 60, 5, '#6fd0ff')}`
        };
      }
    },
    {
      id: 'togebon', name: 'トゲボン', color: '#3fae4a',
      desc: 'さばくに すむ サボテンの 子。トゲトゲ だけど 心は ふわふわ。',
      egg: ['#eefde6', '#6fcf5a'],
      draw(p) {
        const f = `url(#${p}b)`;
        const arm = `<path d="M62 124 H44 Q34 124 34 114 V88 Q34 78 44 78 Q54 78 54 88 V108 H62" fill="${f}" ${S}/>`;
        let spines = '';
        [[70, 70], [128, 72], [64, 150], [136, 152], [100, 168], [40, 96], [160, 96]].forEach(([x, y]) => {
          spines += `<path d="M${x - 4} ${y} H${x + 4} M${x} ${y - 4} V${y + 4}" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>`;
        });
        return {
          defs: rg(p + 'b', '#b8f5a0', '#2f9e3e'),
          body: `
          <ellipse cx="84" cy="182" rx="13" ry="7" fill="#c8904f" ${S}/>
          <ellipse cx="116" cy="182" rx="13" ry="7" fill="#c8904f" ${S}/>
          ${arm}${mirror(arm)}
          <rect x="58" y="44" width="84" height="138" rx="42" fill="${f}" ${S}/>
          <path d="M80 56 V170 M120 56 V170" stroke="#2a8a36" stroke-width="3" opacity=".4" stroke-linecap="round"/>
          ${spines}
          <g ${S}><circle cx="88" cy="42" r="9" fill="#ff7ab0"/><circle cx="112" cy="42" r="9" fill="#ff7ab0"/><circle cx="100" cy="32" r="9" fill="#ff7ab0"/></g>
          <circle cx="100" cy="42" r="6" fill="#ffd23f"/>
          ${eye(84, 100, 10)}${eye(116, 100, 10)}
          ${smile(100, 120, 14)}
          ${cheeks(72, 128, 118)}`
        };
      }
    },
    {
      id: 'kabuton', name: 'カブトン', color: '#a0582c',
      desc: 'りっぱな 角が じまんの 森の 力もち。木の みつが 大こうぶつ。',
      egg: ['#fff2e6', '#c87a3c'],
      draw(p) {
        const f = `url(#${p}b)`;
        const leg = `<path d="M58 130 L36 120 M56 150 L34 156 M62 168 L44 182" stroke="${OL}" stroke-width="5" stroke-linecap="round"/>`;
        return {
          defs: rg(p + 'b', '#e8a870', '#7a3f1c'),
          body: `
          ${leg}${mirror(leg)}
          <ellipse cx="100" cy="142" rx="48" ry="44" fill="${f}" ${S}/>
          <path d="M100 104 V184" stroke="${OL}" stroke-width="3"/>
          <ellipse cx="82" cy="128" rx="8" ry="14" fill="#fff" opacity=".3"/>
          <path d="M92 72 Q80 30 98 10 Q104 18 100 30 Q114 22 118 34 Q104 44 108 72Z" fill="#5a2f14" ${S}/>
          <ellipse cx="100" cy="92" rx="40" ry="30" fill="${f}" ${S}/>
          ${eye(84, 92, 9)}${eye(116, 92, 9)}
          ${smile(100, 108, 12)}
          ${cheeks(70, 130, 104)}`
        };
      }
    },
    {
      id: 'dongurin', name: 'ドングリン', color: '#c47a2c',
      desc: '森の どんぐりの 子。ぼうしを とると ちょっぴり はずかしがりや。',
      egg: ['#fff6ea', '#d99a50'],
      draw(p) {
        const f = `url(#${p}b)`;
        const arm = `<ellipse cx="50" cy="132" rx="11" ry="7" fill="${f}" ${S} transform="rotate(-30 50 132)"/>`;
        let net = '';
        for (let x = 54; x <= 146; x += 13) net += `<path d="M${x} 50 L${x + 10} 82" stroke="#5a3214" stroke-width="2" opacity=".5"/><path d="M${x + 10} 50 L${x} 82" stroke="#5a3214" stroke-width="2" opacity=".5"/>`;
        return {
          defs: rg(p + 'b', '#ffd9a0', '#d98a3a') + rg(p + 'c', '#b07a4a', '#6a3f1e'),
          body: `
          <ellipse cx="84" cy="180" rx="12" ry="7" fill="#8a5a2a" ${S}/>
          <ellipse cx="116" cy="180" rx="12" ry="7" fill="#8a5a2a" ${S}/>
          ${arm}${mirror(arm)}
          <path d="M54 80 Q48 160 100 182 Q152 160 146 80Z" fill="${f}" ${S}/>
          <path d="M42 84 Q44 38 100 36 Q156 38 158 84 Q100 98 42 84Z" fill="url(#${p}c)" ${S}/>
          ${net}
          <rect x="94" y="20" width="12" height="20" rx="5" fill="#6a3f1e" ${S}/>
          ${eye(84, 118, 10)}${eye(116, 118, 10)}
          ${smile(100, 138, 14)}
          ${cheeks(70, 130, 136)}`
        };
      }
    },
    {
      id: 'kaerun', name: 'カエルン', color: '#7cb51c',
      desc: 'ぴょーんと 高く とべる かえるの モンスター。雨の 日は ごきげん。',
      egg: ['#f6ffe0', '#a6d63a'],
      draw(p) {
        const f = `url(#${p}b)`;
        const foot = `<path d="M70 176 L56 186 M74 178 L68 190 M80 178 L82 190" stroke="${OL}" stroke-width="4" stroke-linecap="round"/><ellipse cx="74" cy="172" rx="18" ry="12" fill="${f}" ${S}/>`;
        return {
          defs: rg(p + 'b', '#e0ff9a', '#6fae14'),
          body: `
          ${foot}${mirror(foot)}
          <ellipse cx="100" cy="140" rx="54" ry="40" fill="${f}" ${S}/>
          <ellipse cx="100" cy="150" rx="32" ry="24" fill="#f8ffd8"/>
          <circle cx="70" cy="66" r="22" fill="${f}" ${S}/>
          <circle cx="130" cy="66" r="22" fill="${f}" ${S}/>
          <ellipse cx="100" cy="98" rx="60" ry="38" fill="${f}" ${S}/>
          <ellipse cx="100" cy="74" rx="38" ry="12" fill="${f}"/>
          ${eye(70, 64, 12)}${eye(130, 64, 12)}
          <path d="M66 104 Q100 132 134 104" fill="none" stroke="${OL}" stroke-width="3.5" stroke-linecap="round"/>
          ${cheeks(56, 144, 106)}`
        };
      }
    },
    {
      id: 'iwagoro', name: 'イワゴロ', color: '#7d8494',
      desc: '山に すむ 石の モンスター。ゴロゴロ ころがって 遊ぶのが 大すき。',
      egg: ['#f2f3f6', '#9aa0b0'],
      draw(p) {
        const f = `url(#${p}b)`;
        return {
          defs: rg(p + 'b', '#d6dae4', '#6e7586'),
          body: `
          <ellipse cx="82" cy="182" rx="14" ry="7" fill="#6e7586" ${S}/>
          <ellipse cx="118" cy="182" rx="14" ry="7" fill="#6e7586" ${S}/>
          <path d="M38 150 L46 96 L78 62 L126 56 L160 88 L166 150 Q100 182 38 150Z" fill="${f}" ${S}/>
          <path d="M78 62 Q100 44 126 56 Q110 70 92 68Z" fill="#7ad65a" ${S}/>
          <path d="M138 104 L150 116 L144 130 M56 120 L66 132" fill="none" stroke="${OL}" stroke-width="2.5" opacity=".5" stroke-linecap="round"/>
          <circle cx="60" cy="96" r="5" fill="#fff" opacity=".35"/>
          ${eye(84, 112, 10)}${eye(120, 112, 10)}
          ${smile(102, 132, 16)}
          ${cheeks(68, 136, 130)}
          <ellipse cx="22" cy="182" rx="10" ry="6" fill="#9aa0b0" ${S}/><ellipse cx="180" cy="180" rx="7" ry="5" fill="#9aa0b0" ${S}/>`
        };
      }
    },
    {
      id: 'kazandon', name: 'カザンドン', color: '#d8452a',
      desc: '頭に 火山を のせた きょうりゅう。おこると ぷしゅーっと けむりが 出るよ。',
      egg: ['#fff0e6', '#e0582a'],
      draw(p) {
        const f = `url(#${p}b)`;
        return {
          defs: rg(p + 'b', '#e08a6a', '#8a2f1e') + lg(p + 'v', '#a8744a', '#6a4024'),
          body: `
          <path d="M144 160 Q184 166 192 136 Q174 152 142 146Z" fill="${f}" ${S}/>
          <ellipse cx="80" cy="178" rx="16" ry="11" fill="${f}" ${S}/>
          <ellipse cx="120" cy="178" rx="16" ry="11" fill="${f}" ${S}/>
          <ellipse cx="100" cy="140" rx="52" ry="42" fill="${f}" ${S}/>
          <path d="M76 124 L88 140 L80 156 M126 120 L116 138 L128 152" fill="none" stroke="#ffb020" stroke-width="4" stroke-linecap="round"/>
          <path d="M74 70 L86 36 H114 L126 70Z" fill="url(#${p}v)" ${S}/>
          <path d="M86 38 Q92 50 100 40 Q108 52 114 38Z" fill="#ff7a1a" ${S}/>
          <circle cx="92" cy="20" r="8" fill="#d8d8e0" ${S}/><circle cx="108" cy="14" r="10" fill="#d8d8e0" ${S}/>
          <ellipse cx="100" cy="92" rx="48" ry="34" fill="${f}" ${S}/>
          ${eye(82, 88, 10)}${eye(118, 88, 10)}
          ${mouth(100, 106, 24, 10)}
          <path d="M90 106 L94 113 L98 106Z M102 106 L106 113 L110 106Z" fill="#fff"/>
          ${cheeks(64, 136, 104)}`
        };
      }
    },
    {
      id: 'taiyon', name: 'タイヨーン', color: '#f59a00',
      desc: 'お日さまの 子。みんなの 心を ぽかぽかに して くれるよ。',
      egg: ['#fffbe0', '#ffbf1a'],
      draw(p) {
        let rays = '';
        for (let i = 0; i < 12; i++) {
          const a = (i / 12) * Math.PI * 2;
          const c = (r, d) => `${(100 + Math.cos(a + d) * r).toFixed(1)} ${(100 + Math.sin(a + d) * r).toFixed(1)}`;
          rays += `<path d="M${c(56, -0.18)} L${c(88, 0)} L${c(56, 0.18)}Z" fill="${i % 2 ? '#ffd23f' : '#ff9a1a'}" ${S}/>`;
        }
        return {
          defs: rg(p + 'b', '#fff6a0', '#ffb020'),
          body: `
          ${rays}
          <circle cx="100" cy="100" r="58" fill="url(#${p}b)" ${S}/>
          ${eye(80, 92, 11)}${eye(120, 92, 11)}
          ${mouth(100, 114, 28, 12)}
          ${cheeks(64, 136, 114)}`
        };
      }
    },
    {
      id: 'rapton', name: 'ラプトン', color: '#e8661a',
      desc: '走るのが いちばん 速い きょうりゅう。かけっこでは まけたことが ないよ。',
      egg: ['#fff3e6', '#ff8a3d'],
      draw(p) {
        const f = `url(#${p}b)`;
        return {
          defs: rg(p + 'b', '#ffc48a', '#e05a14'),
          body: `
          <path d="M70 140 Q20 150 4 120 Q30 128 72 124Z" fill="${f}" ${S}/>
          <path d="M84 160 L78 184 H94 M116 160 L122 184 H106" fill="none" stroke="${OL}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M84 160 L78 184 H94 M116 160 L122 184 H106" fill="none" stroke="#f07a2a" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
          <ellipse cx="100" cy="138" rx="40" ry="36" fill="${f}" ${S}/>
          <ellipse cx="104" cy="146" rx="22" ry="22" fill="#ffe6c4"/>
          <path d="M70 120 L80 112 M74 134 L86 128 M126 116 L136 112" stroke="#8a2f0e" stroke-width="4" stroke-linecap="round"/>
          <path d="M134 132 l14 6 l-6 4" fill="none" stroke="${OL}" stroke-width="4" stroke-linecap="round"/>
          <g ${S}><path d="M72 66 Q50 40 42 54 Q58 60 70 76Z" fill="#2fb3a0"/><path d="M76 58 Q62 26 52 34 Q66 46 78 68Z" fill="#ffd23f"/></g>
          <path d="M70 84 Q72 52 112 52 Q160 54 168 84 Q166 106 120 108 Q76 110 70 84Z" fill="${f}" ${S}/>
          ${eye(100, 78, 10)}${eye(130, 76, 10)}
          <path d="M122 96 Q146 104 160 92" fill="none" stroke="${OL}" stroke-width="3.5" stroke-linecap="round"/>
          <path d="M138 100 L141 106 L144 99Z" fill="#fff"/>
          ${cheeks(88, 150, 94)}`
        };
      }
    },
    {
      id: 'mekazauru', name: 'ロボザウル', color: '#5a6ee0',
      desc: 'ずっと 先の 時代から 来た ロボット きょうりゅう。むねの ボタンで 音楽が 流れるよ。',
      egg: ['#eef0ff', '#7a8cff'],
      draw(p) {
        const m = `url(#${p}b)`;
        return {
          defs: lg(p + 'b', '#e6eaf5', '#9aa4c4'),
          body: `
          <path d="M146 150 H168 L182 134 L190 140 L174 160 H146Z" fill="${m}" ${S}/>
          <rect x="70" y="162" width="20" height="22" rx="5" fill="#7a8cff" ${S}/>
          <rect x="110" y="162" width="20" height="22" rx="5" fill="#7a8cff" ${S}/>
          <rect x="52" y="106" width="96" height="62" rx="16" fill="${m}" ${S}/>
          <rect x="74" y="120" width="52" height="34" rx="8" fill="#3a2a55"/>
          <circle cx="88" cy="137" r="6" fill="#ff5c8a"/><circle cx="104" cy="137" r="6" fill="#ffd23f"/><circle cx="118" cy="132" r="3" fill="#6fd0ff"/><circle cx="118" cy="142" r="3" fill="#7ad65a"/>
          <path d="M100 48 V30" stroke="${OL}" stroke-width="3.5"/><circle cx="100" cy="26" r="7" fill="#ff5c8a" ${S}/>
          <rect x="58" y="46" width="84" height="62" rx="20" fill="${m}" ${S}/>
          <rect x="66" y="58" width="68" height="30" rx="14" fill="#cfefff" ${S}/>
          ${eye(86, 73, 9)}${eye(114, 73, 9)}
          <path d="M84 98 H116" stroke="${OL}" stroke-width="3.5" stroke-linecap="round"/>
          <path d="M90 94 V102 M100 94 V102 M110 94 V102" stroke="${OL}" stroke-width="2"/>
          <circle cx="64" cy="114" r="3" fill="${OL}"/><circle cx="136" cy="114" r="3" fill="${OL}"/>`
        };
      }
    },
    {
      id: 'tirakingu', name: 'ティラキング', color: '#7b4bd6',
      desc: 'きょうりゅうの 王さま。みんなが なかよく できるように 見守って いるよ。',
      egg: ['#f4eeff', '#9a6bff'],
      draw(p) {
        const f = `url(#${p}b)`;
        return {
          defs: rg(p + 'b', '#d6c2ff', '#6a3fd0') + lg(p + 'c', '#ff6f6f', '#c8243a') + lg(p + 'g', '#ffe680', '#f0a800'),
          body: `
          <path d="M60 112 Q36 176 46 186 H154 Q164 176 140 112Z" fill="url(#${p}c)" ${S}/>
          <ellipse cx="80" cy="180" rx="16" ry="10" fill="${f}" ${S}/>
          <ellipse cx="120" cy="180" rx="16" ry="10" fill="${f}" ${S}/>
          <ellipse cx="100" cy="142" rx="44" ry="38" fill="${f}" ${S}/>
          <ellipse cx="100" cy="150" rx="26" ry="24" fill="#f1e8ff"/>
          <ellipse cx="100" cy="88" rx="50" ry="38" fill="${f}" ${S}/>
          <path d="M70 58 L74 26 L88 44 L100 20 L112 44 L126 26 L130 58Z" fill="url(#${p}g)" ${S}/>
          <circle cx="100" cy="44" r="5" fill="#ff5c8a"/><circle cx="80" cy="50" r="3.5" fill="#6fd0ff"/><circle cx="120" cy="50" r="3.5" fill="#7ad65a"/>
          ${eye(82, 86, 11)}${eye(118, 86, 11)}
          ${mouth(100, 104, 26, 11)}
          <path d="M89 104 L93 111 L97 104Z M103 104 L107 111 L111 104Z" fill="#fff"/>
          ${cheeks(62, 138, 102)}`
        };
      }
    },
    /* ----- 親子コースの なかま（おやと 子どもの 2ひき組） ----- */
    {
      id: 'kamokamo', name: 'カモカモ', color: '#b5763a',
      desc: '池を 泳ぐ かもの 親子。どこへ 行くのも いつも いっしょ。',
      egg: ['#fff6df', '#d9a05f'],
      draw(p) {
        const f = `url(#${p}b)`, k = `url(#${p}k)`;
        return {
          defs: rg(p + 'b', '#f0c893', '#b5763a') + rg(p + 'k', '#fff3a6', '#ffcf2e'),
          body: `
          <path d="M22 124 Q14 100 32 96 Q44 118 76 114 L112 110 Q142 116 138 146 Q130 178 80 178 Q32 176 22 124Z" fill="${f}" ${S}/>
          <path d="M44 138 Q66 126 92 138 Q84 162 60 160 Q48 154 44 138Z" fill="#d99a58" ${S}/>
          <circle cx="100" cy="78" r="38" fill="${f}" ${S}/>
          <path d="M96 42 Q100 24 112 30 Q106 36 106 42" fill="${f}" ${S}/>
          ${eye(84, 72, 10)}${eye(116, 72, 10)}
          <ellipse cx="100" cy="92" rx="18" ry="9" fill="#ff9a3d" ${S}/>
          <path d="M84 92 H116" stroke="${OL}" stroke-width="2.5" stroke-linecap="round"/>
          ${cheeks(72, 128, 90)}
          <ellipse cx="158" cy="168" rx="25" ry="17" fill="${k}" ${S}/>
          <circle cx="160" cy="142" r="20" fill="${k}" ${S}/>
          ${eye(152, 138, 5.5)}${eye(168, 138, 5.5)}
          <ellipse cx="160" cy="149" rx="8" ry="4.5" fill="#ff9a3d" stroke="${OL}" stroke-width="2.5"/>`
        };
      }
    },
    {
      id: 'koarin', name: 'コアリン', color: '#7f8ba6',
      desc: '森で くらす コアラの 親子。だっこして もらうと すぐに ねむく なるよ。',
      egg: ['#f3f5fb', '#9fabc6'],
      draw(p) {
        const f = `url(#${p}b)`, k = `url(#${p}k)`;
        return {
          defs: rg(p + 'b', '#dfe5f2', '#8d99b5') + rg(p + 'k', '#f4f6fc', '#b3bdd4'),
          body: `
          <ellipse cx="76" cy="182" rx="18" ry="9" fill="${f}" ${S}/><ellipse cx="124" cy="182" rx="18" ry="9" fill="${f}" ${S}/>
          <ellipse cx="100" cy="146" rx="48" ry="40" fill="${f}" ${S}/>
          <circle cx="46" cy="56" r="26" fill="${f}" ${S}/><circle cx="154" cy="56" r="26" fill="${f}" ${S}/>
          <circle cx="46" cy="58" r="14" fill="#ffc2d4"/><circle cx="154" cy="58" r="14" fill="#ffc2d4"/>
          <ellipse cx="100" cy="76" rx="54" ry="44" fill="${f}" ${S}/>
          ${eye(74, 70, 10)}${eye(126, 70, 10)}
          <ellipse cx="100" cy="82" rx="11" ry="15" fill="${OL}"/><ellipse cx="97" cy="76" rx="3" ry="4" fill="#fff" opacity=".6"/>
          ${smile(100, 101, 16)}${cheeks(60, 140, 90)}
          <ellipse cx="100" cy="172" rx="20" ry="14" fill="${k}" ${S}/>
          <circle cx="78" cy="136" r="10" fill="${k}" ${S}/><circle cx="122" cy="136" r="10" fill="${k}" ${S}/>
          <ellipse cx="100" cy="148" rx="25" ry="20" fill="${k}" ${S}/>
          ${eye(89, 146, 5.5)}${eye(111, 146, 5.5)}
          <ellipse cx="100" cy="152" rx="4.5" ry="6" fill="${OL}"/>
          <path d="M56 146 Q58 172 82 170" fill="none" stroke="${OL}" stroke-width="15" stroke-linecap="round"/><path d="M56 146 Q58 172 82 170" fill="none" stroke="#a9b4cc" stroke-width="8.5" stroke-linecap="round"/>
          <path d="M144 146 Q142 172 118 170" fill="none" stroke="${OL}" stroke-width="15" stroke-linecap="round"/><path d="M144 146 Q142 172 118 170" fill="none" stroke="#a9b4cc" stroke-width="8.5" stroke-linecap="round"/>`
        };
      }
    },
    {
      id: 'shirokumaru', name: 'シロクマル', color: '#4b9fc9',
      desc: '雪の 国の くまの 親子。頭の 上は 子ぐまの お気に入りの 場所だよ。',
      egg: ['#ffffff', '#a9dcf2'],
      draw(p) {
        const f = `url(#${p}b)`;
        return {
          defs: rg(p + 'b', '#ffffff', '#c3e1f0'),
          body: `
          <ellipse cx="72" cy="182" rx="20" ry="9" fill="${f}" ${S}/><ellipse cx="128" cy="182" rx="20" ry="9" fill="${f}" ${S}/>
          <ellipse cx="100" cy="158" rx="52" ry="30" fill="${f}" ${S}/>
          <circle cx="58" cy="78" r="13" fill="${f}" ${S}/><circle cx="142" cy="78" r="13" fill="${f}" ${S}/>
          <ellipse cx="100" cy="112" rx="54" ry="40" fill="${f}" ${S}/>
          ${eye(76, 106, 10)}${eye(124, 106, 10)}
          <ellipse cx="100" cy="122" rx="19" ry="14" fill="#fff" ${S}/><ellipse cx="100" cy="115" rx="7" ry="5" fill="${OL}"/>
          ${smile(100, 124, 12)}${cheeks(62, 138, 124)}
          <path d="M62 146 Q100 162 138 146 L140 156 Q100 174 60 156Z" fill="#ff6f7d" ${S}/>
          <circle cx="80" cy="26" r="8" fill="${f}" ${S}/><circle cx="120" cy="26" r="8" fill="${f}" ${S}/>
          <ellipse cx="100" cy="46" rx="29" ry="24" fill="${f}" ${S}/>
          <ellipse cx="78" cy="72" rx="10" ry="7" fill="${f}" ${S}/><ellipse cx="122" cy="72" rx="10" ry="7" fill="${f}" ${S}/>
          ${eye(88, 43, 6)}${eye(112, 43, 6)}
          <ellipse cx="100" cy="51" rx="4.5" ry="3.2" fill="${OL}"/>${smile(100, 55, 9)}`
        };
      }
    },
    {
      id: 'zoupao', name: 'ゾウパオ', color: '#5a86d8',
      desc: '長い 鼻で 手を つなぐ ぞうの 親子。水あそびが 大すき。',
      egg: ['#e9f1ff', '#86aef0'],
      draw(p) {
        const f = `url(#${p}b)`, k = `url(#${p}k)`;
        return {
          defs: rg(p + 'b', '#cfe0ff', '#6f97e2') + rg(p + 'k', '#ffe3ee', '#f59cc0'),
          body: `
          <path d="M44 150 V184 H68 V160 M92 160 V184 H116 V150" fill="${f}" ${S}/>
          <ellipse cx="80" cy="144" rx="46" ry="32" fill="${f}" ${S}/>
          <ellipse cx="32" cy="84" rx="25" ry="34" fill="${f}" ${S}/><ellipse cx="128" cy="84" rx="25" ry="34" fill="${f}" ${S}/>
          <ellipse cx="32" cy="86" rx="13" ry="21" fill="#ffd0e0"/><ellipse cx="128" cy="86" rx="13" ry="21" fill="#ffd0e0"/>
          <ellipse cx="80" cy="82" rx="46" ry="42" fill="${f}" ${S}/>
          ${eye(62, 74, 10)}${eye(98, 74, 10)}${cheeks(50, 110, 92)}
          <path d="M80 94 Q84 136 112 132 Q126 130 130 142" fill="none" stroke="${OL}" stroke-width="22" stroke-linecap="round"/>
          <path d="M80 94 Q84 136 112 132 Q126 130 130 142" fill="none" stroke="#9dbcf2" stroke-width="15" stroke-linecap="round"/>
          <path d="M142 168 V186 H156 V174 M164 174 V186 H178 V168" fill="${k}" ${S}/>
          <ellipse cx="160" cy="166" rx="23" ry="14" fill="${k}" ${S}/>
          <ellipse cx="140" cy="142" rx="10" ry="14" fill="${k}" ${S}/><ellipse cx="184" cy="142" rx="10" ry="14" fill="${k}" ${S}/>
          <circle cx="162" cy="142" r="21" fill="${k}" ${S}/>
          ${eye(153, 138, 5.5)}${eye(171, 138, 5.5)}
          <path d="M162 148 Q162 162 152 162" fill="none" stroke="${OL}" stroke-width="11" stroke-linecap="round"/><path d="M162 148 Q162 162 152 162" fill="none" stroke="#f9b5cf" stroke-width="5.5" stroke-linecap="round"/>`
        };
      }
    },
    {
      id: 'maiamama', name: 'マイアママ', color: '#c9783a',
      desc: '子そだてが とくいな きょうりゅう。赤ちゃんに 毎日 歌を 歌って あげるよ。',
      egg: ['#fff4d8', '#e8a35c'],
      draw(p) {
        const f = `url(#${p}b)`, k = `url(#${p}k)`;
        return {
          defs: rg(p + 'b', '#ffd9a8', '#d98645') + rg(p + 'k', '#e6ffb8', '#93cf4a'),
          body: `
          <path d="M60 146 Q24 158 8 124 Q36 134 62 118Z" fill="${f}" ${S}/>
          <ellipse cx="100" cy="134" rx="50" ry="42" fill="${f}" ${S}/>
          <ellipse cx="102" cy="140" rx="30" ry="30" fill="#fff0d2"/>
          <path d="M80 34 Q100 14 124 32 L118 50 H86Z" fill="#ff8f6b" ${S}/>
          <ellipse cx="102" cy="72" rx="46" ry="38" fill="${f}" ${S}/>
          <ellipse cx="102" cy="90" rx="30" ry="16" fill="#ffe2b8" ${S}/>
          <circle cx="94" cy="84" r="2.5" fill="${OL}"/><circle cx="110" cy="84" r="2.5" fill="${OL}"/>
          ${smile(102, 92, 22)}${eye(82, 62, 10)}${eye(122, 62, 10)}${cheeks(64, 140, 80)}
          <circle cx="74" cy="154" r="19" fill="${k}" ${S}/><circle cx="128" cy="154" r="19" fill="${k}" ${S}/>
          ${eye(67, 150, 5.5)}${eye(82, 150, 5.5)}${smile(74, 160, 8)}
          ${eye(121, 150, 5.5)}${eye(136, 150, 5.5)}${smile(128, 160, 8)}
          <path d="M34 166 Q100 182 168 166 Q164 190 136 191 H66 Q38 190 34 166Z" fill="#b5803f" ${S}/>
          <path d="M50 178 Q76 188 98 180 M104 186 Q130 188 152 176" fill="none" stroke="#7d5424" stroke-width="3" stroke-linecap="round"/>`
        };
      }
    },
    {
      id: 'tsukihoshi', name: 'ツキホシ', color: '#e0a400',
      desc: '夜空で ならんで 光る 月と 星の 親子。みんなに いい ゆめを とどけるよ。',
      egg: ['#fffbe0', '#8f8cf0'],
      draw(p) {
        const pts = Array.from({ length: 10 }, (_, i) => {
          const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 19 : 34;
          return `${(140 + Math.cos(a) * r).toFixed(1)} ${(92 + Math.sin(a) * r).toFixed(1)}`;
        }).join(' L');
        return {
          defs: rg(p + 'b', '#fffbd0', '#ffc93a') + rg(p + 'k', '#e6fbff', '#78cdf5'),
          body: `
          <path d="M122 18 A82 82 0 1 0 178 140 A66 66 0 0 1 122 18Z" fill="url(#${p}b)" ${S}/>
          <circle cx="60" cy="60" r="6" fill="#f0b400" opacity=".4"/><circle cx="110" cy="166" r="7" fill="#f0b400" opacity=".4"/><circle cx="42" cy="136" r="5" fill="#f0b400" opacity=".4"/>
          ${eye(48, 98, 10)}${eye(80, 102, 10)}${mouth(62, 120, 18, 8)}${cheeks(34, 88, 120)}
          <path d="M${pts}Z" fill="url(#${p}k)" ${S}/>
          ${eye(132, 90, 5.5)}${eye(149, 90, 5.5)}${smile(140, 100, 9)}
          ${spark(176, 44, 9, '#ffd23f')}${spark(24, 34, 8, '#ffd23f')}${spark(186, 96, 6, '#ffd23f')}`
        };
      }
    },
    {
      id: 'fukurotto', name: 'フクロット', color: '#8a5fc0',
      desc: '夜の 森を 見守る ふくろうの 親子。羽の 中は とっても あったかいよ。',
      egg: ['#f6eeff', '#b48ae0'],
      draw(p) {
        const f = `url(#${p}b)`, k = `url(#${p}k)`;
        const wing = `<path d="M48 92 Q18 120 36 168 Q58 164 66 134Z" fill="#8455b8" ${S}/>`;
        return {
          defs: rg(p + 'b', '#dcc2f7', '#8f62c6') + rg(p + 'k', '#fff6e6', '#f2cfa0'),
          body: `
          <path d="M54 62 L46 22 L84 42Z M146 62 L154 22 L116 42Z" fill="${f}" ${S}/>
          <ellipse cx="100" cy="112" rx="58" ry="74" fill="${f}" ${S}/>
          <ellipse cx="100" cy="140" rx="38" ry="42" fill="#f3e6ff"/>
          <circle cx="78" cy="78" r="23" fill="#fff6e0" ${S}/><circle cx="122" cy="78" r="23" fill="#fff6e0" ${S}/>
          ${eye(80, 78, 12)}${eye(120, 78, 12)}
          <path d="M91 90 H109 L100 106Z" fill="#ffab2e" ${S}/>
          ${wing}${mirror(wing)}
          <ellipse cx="100" cy="158" rx="29" ry="29" fill="${k}" ${S}/>
          <path d="M78 140 L74 124 L90 132Z M122 140 L126 124 L110 132Z" fill="${k}" ${S}/>
          ${eye(89, 152, 7)}${eye(111, 152, 7)}
          <path d="M95 160 H105 L100 168Z" fill="#ffab2e" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>
          <path d="M86 187 v4 M94 188 v4 M106 188 v4 M114 187 v4" stroke="#ffab2e" stroke-width="5" stroke-linecap="round"/>`
        };
      }
    },
    {
      id: 'dendenro', name: 'デンデンロ', color: '#d8609a',
      desc: 'のんびり 歩く かたつむりの 親子。雨の 日の さんぽが 楽しみ。',
      egg: ['#ffeaf4', '#8fd6b0'],
      draw(p) {
        const f = `url(#${p}b)`, s = `url(#${p}s)`, k = `url(#${p}k)`;
        return {
          defs: rg(p + 'b', '#e9ffd9', '#9ed678') + rg(p + 's', '#ffd0e4', '#e8629f') + rg(p + 'k', '#d4f1ff', '#58b6ee'),
          body: `
          <path d="M144 82 Q136 58 130 50 M166 82 Q172 60 180 54" fill="none" stroke="${OL}" stroke-width="8" stroke-linecap="round"/>
          <circle cx="130" cy="48" r="7" fill="${f}" ${S}/><circle cx="180" cy="52" r="7" fill="${f}" ${S}/>
          <path d="M12 184 Q30 160 70 162 H120 Q130 150 126 118 Q124 78 156 78 Q190 80 186 124 Q184 186 140 187 H20 Q10 188 12 184Z" fill="${f}" ${S}/>
          <circle cx="78" cy="122" r="50" fill="${s}" ${S}/>
          <path d="M78 122 Q88 112 94 124 Q96 142 76 142 Q54 138 58 116 Q66 94 92 98 Q114 108 110 132" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".85"/>
          ${eye(144, 110, 9)}${eye(170, 110, 9)}${smile(157, 128, 16)}${cheeks(134, 180, 126)}
          <path d="M98 38 Q96 28 92 24 M110 38 Q114 28 118 26" fill="none" stroke="${OL}" stroke-width="4.5" stroke-linecap="round"/>
          <path d="M42 74 Q50 64 66 66 H86 Q88 36 104 36 Q122 38 118 58 Q114 78 94 78 H48 Q40 78 42 74Z" fill="${f}" ${S}/>
          <circle cx="68" cy="50" r="21" fill="${k}" ${S}/>
          <path d="M68 50 Q74 46 75 53 Q73 60 64 57 Q56 48 66 40" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" opacity=".9"/>
          ${eye(98, 51, 5)}${eye(112, 51, 5)}${smile(105, 60, 8)}`
        };
      }
    },
    {
      id: 'kirinko', name: 'キリンコ', color: '#e09a1a',
      desc: '長い 首で 遠くを 見わたす きりんの 親子。高い 所の 葉っぱを 分けっこするよ。',
      egg: ['#fff9dc', '#f2b544'],
      draw(p) {
        const f = `url(#${p}b)`;
        return {
          defs: rg(p + 'b', '#fff0a8', '#f7b733'),
          body: `
          <path d="M34 150 V187 H52 V160 M78 160 V187 H96 V150" fill="${f}" ${S}/>
          <path d="M26 136 Q12 148 16 164" fill="none" stroke="${OL}" stroke-width="5" stroke-linecap="round"/><circle cx="16" cy="166" r="5" fill="#a8622a"/>
          <path d="M24 146 Q24 122 56 122 Q62 96 62 62 H98 Q102 104 106 142 Q104 170 64 170 Q24 170 24 146Z" fill="${f}" ${S}/>
          <g fill="#c97a2c" opacity=".85"><ellipse cx="46" cy="142" rx="10" ry="8"/><ellipse cx="76" cy="152" rx="9" ry="7"/><ellipse cx="76" cy="118" rx="8" ry="10"/><ellipse cx="92" cy="130" rx="6" ry="8"/><ellipse cx="88" cy="98" rx="6" ry="7"/></g>
          <path d="M68 28 V12 M94 28 V12" stroke="${OL}" stroke-width="6" stroke-linecap="round"/><circle cx="68" cy="11" r="6" fill="#c97a2c" ${S}/><circle cx="94" cy="11" r="6" fill="#c97a2c" ${S}/>
          <ellipse cx="38" cy="40" rx="14" ry="8" fill="${f}" ${S} transform="rotate(20 38 40)"/><ellipse cx="124" cy="40" rx="14" ry="8" fill="${f}" ${S} transform="rotate(-20 124 40)"/>
          <ellipse cx="81" cy="54" rx="38" ry="32" fill="${f}" ${S}/>
          <ellipse cx="81" cy="70" rx="25" ry="14" fill="#fff6d8" ${S}/>${smile(81, 70, 16)}
          ${eye(66, 46, 9)}${eye(96, 46, 9)}
          <path d="M126 164 V187 H138 V172 M158 172 V187 H170 V164" fill="${f}" ${S}/>
          <path d="M118 162 Q118 148 136 148 V116 H162 V146 Q176 150 174 164 Q170 178 146 178 Q120 178 118 162Z" fill="${f}" ${S}/>
          <g fill="#c97a2c" opacity=".85"><ellipse cx="134" cy="162" rx="6" ry="5"/><ellipse cx="156" cy="160" rx="6" ry="5"/><ellipse cx="148" cy="142" rx="4" ry="5"/></g>
          <path d="M140 92 V82 M158 92 V82" stroke="${OL}" stroke-width="5" stroke-linecap="round"/><circle cx="140" cy="81" r="4" fill="#c97a2c" ${S}/><circle cx="158" cy="81" r="4" fill="#c97a2c" ${S}/>
          <ellipse cx="149" cy="110" rx="25" ry="21" fill="${f}" ${S}/>
          <ellipse cx="149" cy="120" rx="15" ry="9" fill="#fff6d8" stroke="${OL}" stroke-width="2.5"/>${smile(149, 119, 9)}
          ${eye(140, 106, 6)}${eye(158, 106, 6)}`
        };
      }
    },
    {
      id: 'mamoridora', name: 'マモリドラ', color: '#16a58c',
      desc: '大きな つばさで 子どもを 守る ドラゴンの 親子。2人の 力が 合わさると むてき！',
      egg: ['#e2fff6', '#ffcf4d'],
      draw(p) {
        const f = `url(#${p}b)`, k = `url(#${p}k)`;
        const wing = `<path d="M62 120 Q30 96 6 62 Q4 108 14 148 Q26 134 34 146 Q44 134 58 148Z" fill="#ffd76a" ${S}/><path d="M60 122 Q34 108 10 70 M58 130 Q38 128 18 138" fill="none" stroke="#e0a020" stroke-width="3" stroke-linecap="round"/>`;
        return {
          defs: rg(p + 'b', '#b4f7e2', '#23b598') + rg(p + 'k', '#ffe0c8', '#ff8f5a'),
          body: `
          ${wing}${mirror(wing)}
          <ellipse cx="70" cy="180" rx="19" ry="10" fill="${f}" ${S}/><ellipse cx="130" cy="180" rx="19" ry="10" fill="${f}" ${S}/>
          <ellipse cx="100" cy="138" rx="48" ry="46" fill="${f}" ${S}/>
          <path d="M66 46 Q54 30 60 12 Q78 24 84 40Z M134 46 Q146 30 140 12 Q122 24 116 40Z" fill="#ffd76a" ${S}/>
          <ellipse cx="100" cy="74" rx="50" ry="38" fill="${f}" ${S}/>
          ${eye(78, 68, 11)}${eye(122, 68, 11)}
          <circle cx="95" cy="82" r="2.5" fill="${OL}"/><circle cx="105" cy="82" r="2.5" fill="${OL}"/>
          ${mouth(100, 90, 24, 9)}${cheeks(60, 140, 84)}
          <path d="M86 124 L82 112 L94 120Z M114 124 L118 112 L106 120Z" fill="#ffd76a" ${S}/>
          <circle cx="100" cy="140" r="23" fill="${k}" ${S}/>
          ${eye(91, 137, 6)}${eye(109, 137, 6)}${smile(100, 148, 9)}
          <path d="M72 150 L82 160 L91 151 L100 161 L109 151 L118 160 L128 150 Q132 188 100 189 Q68 188 72 150Z" fill="#fffdf2" ${S}/>
          <circle cx="88" cy="174" r="5" fill="#ffb84d"/><circle cx="110" cy="170" r="4" fill="#ffb84d"/><circle cx="102" cy="181" r="3.5" fill="#ffb84d"/>`
        };
      }
    }
  ];

  /* コースごとに かえせる なかま（10たいずつ・こてい） */
  const COURSE_MONSTERS = {
    hosu:   ['poyorin', 'mokumon', 'kirahoshi', 'yukidaman', 'happaru', 'piyokon', 'mofuran', 'hanarin', 'mimitto', 'nekoron'],
    from10: ['pterappi', 'stegon', 'burakey', 'spinon', 'umiryu', 'kujiran', 'takorin', 'pengira', 'kamegon', 'shizukun'],
    guided: ['trikeran', 'pakikero', 'ankiron', 'kinokoro', 'obaketto', 'togebon', 'kabuton', 'dongurin', 'kaerun', 'iwagoro'],
    self:   ['gaorex', 'dorakoron', 'hinotamaru', 'kaminarin', 'nijidora', 'kazandon', 'taiyon', 'rapton', 'mekazauru', 'tirakingu'],
    oyako:  ['kamokamo', 'koarin', 'shirokumaru', 'zoupao', 'maiamama', 'tsukihoshi', 'fukurotto', 'dendenro', 'kirinko', 'mamoridora']
  };
  const byId = Object.fromEntries(MONSTERS.map(m => [m.id, m]));
  const ORDERED = [];
  Object.entries(COURSE_MONSTERS).forEach(([course, ids]) => ids.forEach(id => {
    if (!byId[id]) throw new Error('monster not found: ' + id);
    byId[id].course = course;
    ORDERED.push(byId[id]);
  }));
  if (ORDERED.length !== MONSTERS.length) throw new Error('monster count mismatch');

  let uid = 0;
  function renderMonster(m, cls = '') {
    const p = `mon${++uid}_`;
    const { defs, body } = m.draw(p);
    return `<svg class="monster-svg ${cls}" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" aria-label="${m.name}" role="img"><defs>${defs}</defs>${shadow}${body}</svg>`;
  }

  window.MONSTERS = ORDERED;
  window.renderMonster = renderMonster;
})();
