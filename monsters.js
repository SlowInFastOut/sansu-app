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
      id: 'burakey', name: 'ブラキー', color: '#20b9aa',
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
      id: 'poyorin', name: 'ポヨリン', color: '#2fb4e6',
      desc: 'ぷるぷる ポヨーン！ どんな 形にも へんしん できるよ。',
      egg: ['#e0fbff', '#3fc4f0'],
      draw(p) {
        return {
          defs: rg(p + 'b', '#c4fbff', '#2fb4e6'),
          body: `
          <path d="M100 64 Q90 44 100 28 Q110 44 100 64Z" fill="#ffd23f" ${S}/>
          <path d="M30 170 Q28 108 64 80 Q100 52 136 80 Q172 108 170 170 Q150 182 130 172 Q115 184 100 174 Q85 184 70 172 Q50 182 30 170Z" fill="url(#${p}b)" ${S}/>
          <ellipse cx="62" cy="104" rx="10" ry="20" fill="#fff" opacity=".65" transform="rotate(35 62 104)"/>
          <circle cx="146" cy="138" r="7" fill="none" stroke="#fff" stroke-width="2.5" opacity=".7"/>
          <circle cx="56" cy="148" r="5" fill="none" stroke="#fff" stroke-width="2.5" opacity=".7"/>
          <circle cx="138" cy="104" r="3.5" fill="#fff" opacity=".7"/>
          ${eye(82, 118, 11)}${eye(120, 118, 11)}
          ${mouth(101, 138, 18, 8)}
          ${cheeks(64, 138, 140)}`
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
    }
  ];

  let uid = 0;
  function renderMonster(m, cls = '') {
    const p = `mon${++uid}_`;
    const { defs, body } = m.draw(p);
    return `<svg class="monster-svg ${cls}" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" aria-label="${m.name}" role="img"><defs>${defs}</defs>${shadow}${body}</svg>`;
  }

  window.MONSTERS = MONSTERS;
  window.renderMonster = renderMonster;
})();
