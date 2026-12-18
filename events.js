// ============================================================
// ランダムイベント定義（このファイルだけで編集できる）
// 読み込み: index.html の <script src="events.js"></script>
//
// 各フィールド
//   id    : 一意なID（セーブデータに記録される）
//   name  : 表示名
//   dur   : 継続年数（eff の長さと同じにする）
//   w     : 年間発生確率（%、100なら必ず発生）。state系は stepGame 内で上書きあり
//   once  : true = 50年のプレイ中に1回だけ発生 / false = 何度でも発生
//           ※ 為替・株価・金利など「市場の状態」から起こるものだけ false、
//             地震・台風・技術革新など「出来事」ベースのものは true
//   cond  : 発生条件 function(S,P) → true のときだけ発生しうる
//   log   : イベントログ・ポップアップの説明文
//   eff   : 年ごとの効果（配列、dur年分）
//   opts  : 選択肢（max 2）。eff キー: g成長 p生産性 i物価 inv投資 d需要 u失業
//           pop人口 wage賃金 fert出生率 work労働力 fx円(+=円安) usRate米金利
//           debtAdd 追加財政出動（兆円）
// 効果キーの記号: +=good / -=bad（円は +=円安）
// ============================================================
window.JPE_EVENTS = [
 // --- 災害・ショック（出来事ベース） ---
 {id:'quake',name:'大規模地震（マグニチュード7級）',dur:2,w:4,once:true,opts:[{t:'復興国債で即時復旧・需要下支え',eff:{d:0.5,inv:0.4,debtAdd:14}},{t:'財政規律を優先（自立支援）',eff:{g:-0.25}}],log:'広域で甚大な被害。復興需要が以降数年を支える',eff:[{g:-1.2,fx:-4,i:0.4},{g:0.9,inv:1.2,d:0.4}]},
 {id:'typhoon',name:'大型台風・大水害',dur:1,w:7,once:true,log:'インフラ・農業への打撃',eff:[{g:-0.4,i:0.2}]},
 {id:'pandemic',name:'新型感染症の世界的流行',dur:3,w:2,once:true,opts:[{t:'大規模経済対策',eff:{d:0.7,debtAdd:12}},{t:'出口戦略を重視（財政温存）',eff:{g:-0.25,u:0.4}}],log:'活動制限と世界需要の収縮',eff:[{g:-1.6,d:-0.8,fx:-3},{g:-0.3,d:-0.4},{g:0.5,d:0.3}]},
 {id:'cyber',name:'金融システムへのサイバー攻撃',dur:1,w:2,once:true,log:'決済障害と信用収縮',eff:[{g:-0.4,fx:-2,i:0.1}]},

 // --- 資源・交易条件（出来事ベース） ---
 {id:'energy',name:'エネルギー価格高騰',dur:2,w:4,once:true,opts:[{t:'価格補助金（物価転嫁を抑制）',eff:{d:0.5,i:-0.5,debtAdd:7}},{t:'補助なし（省エネ投資を誘導）',eff:{i:0.4,g:-0.25}}],log:'輸入エネルギー価格が急騰',eff:[{i:1.6,g:-0.4,fx:2},{i:0.7,g:-0.2}]},
 {id:'commodity',name:'資源価格急騰',dur:2,w:4,once:true,log:'金属・食料の輸入価格上昇',eff:[{i:1.0,g:-0.3},{i:0.5}]},
 {id:'mideast',name:'中東情勢の緊迫',dur:2,w:3,once:true,log:'原油供給リスク',eff:[{i:1.0,fx:2,g:-0.2},{i:0.5}]},
 {id:'route',name:'海上輸路の混乱',dur:2,w:3,once:true,log:'海運コスト・保険料高騰と調達遅延',eff:[{i:0.8,g:-0.3},{i:0.4,g:-0.15}]},
 {id:'heatwave',name:'異常気象・食料価格高騰',dur:2,w:5,once:true,log:'農産物不作と食品値上がり',eff:[{i:0.5,g:-0.15},{i:0.3}]},
 {id:'tariff',name:'米国高関税政策',dur:3,w:3,once:true,log:'対米輸出に直接的打撃',eff:[{d:-0.6,fx:3,g:-0.2},{d:-0.4,fx:2},{d:-0.2}]},
 {id:'china',name:'中国経済の減速',dur:4,w:4,once:true,log:'対中貿易・観光の縮小',eff:[{d:-0.5,g:-0.2},{d:-0.4},{d:-0.3},{d:-0.2}]},
 {id:'usrec',name:'米国景気後退',dur:3,w:4,once:true,log:'対米輸出と世界市場への波及',eff:[{d:-0.6,fx:-4,i:-0.3},{d:-0.5,fx:-3},{d:-0.2}]},
 {id:'rearm',name:'周辺緊張による軍備拡大圧力',dur:4,w:2,once:true,log:'防衛費前倒し要求',eff:[{d:0.2,fx:-1},{d:0.2},{d:0.15,inv:0.2},{d:0.1}]},

 // --- 技術・産業（出来事ベース） ---
 {id:'semi',name:'半導体工場の大規模誘致',dur:4,w:3,once:true,opts:[{t:'補助金で誘致を加速',eff:{inv:1.0,p:0.15,debtAdd:6}},{t:'財政温存（補助なし）',eff:{inv:-0.9,g:0.15}}],log:'国内生産拠点への大型投資',eff:[{inv:1.8,g:0.3},{inv:1.0,g:0.2},{inv:0.8,g:0.2},{inv:0.5,p:0.1}]},
 {id:'tourism',name:'訪日観光ブーム',dur:3,w:4,once:true,opts:[{t:'受け入れ整備へ投資',eff:{d:0.4,g:0.15,debtAdd:2}},{t:'オーバーツーリズム規制',eff:{i:-0.3,g:-0.1}}],log:'インバウンド需要が地方経済を牽引',eff:[{g:0.5,i:0.2,d:0.3},{g:0.4,d:0.2},{g:0.2}]},
 {id:'ai',name:'AI生産性革命',dur:5,w:3,once:true,opts:[{t:'リスキリング支援と分配',eff:{wage:0.5,d:0.2,debtAdd:3}},{t:'市場に委ねる（効率優先）',eff:{g:0.25,wage:-0.6}}],log:'業務自動化が供給力を底上げ',eff:[{p:0.35,inv:0.7},{p:0.3,inv:0.5},{p:0.3},{p:0.2},{p:0.15}]},
 {id:'breakthrough',name:'基礎研究のブレークスルー',dur:3,w:2,once:true,log:'画期的成果が新産業を生む',eff:[{p:0.3,inv:0.3},{p:0.25},{p:0.15}]},
 {id:'fintech',name:'フィンテック革新',dur:3,w:2,once:true,log:'決済・金融コストの低下',eff:[{p:0.15,inv:0.3},{p:0.12},{p:0.08}]},
 {id:'green',name:'グリーンエネルギー移行',dur:5,w:2.5,once:true,log:'再生可能・送電網への大型投資',eff:[{inv:1.0,g:0.2,i:0.2},{inv:0.8,g:0.2},{inv:0.6,g:0.15},{inv:0.4,g:0.1},{g:0.1}]},

 // --- 人口・社会（出来事ベース） ---
 {id:'aging',name:'高齢化衝撃（後期高齢者急増）',dur:5,w:3,once:true,log:'医療・介護費と労働力不足が顕在化',eff:[{pop:-0.05,work:-3,i:0.3,d:-0.2},{pop:-0.05,work:-2,d:-0.2},{pop:-0.04,work:-2},{pop:-0.04},{pop:-0.03}]},
 {id:'boomer',name:'団塊世代の後期高齢化',dur:4,w:2.5,once:true,log:'社会保障費の圧力がピークに',eff:[{pop:-0.04,work:-2.5,d:-0.15,i:0.2},{pop:-0.04,work:-2,d:-0.1},{pop:-0.03,work:-1.5},{pop:-0.03}]},
 {id:'immiboom',name:'社会の受入機運高まり',dur:4,w:2,once:true,cond:function(S,P){return P.immig>=150;},log:'移民受入が定着し労働力に',eff:[{u:-0.25,pop:0.1},{u:-0.2,pop:0.08},{u:-0.15},{u:-0.1}]},
 {id:'wagesurge',name:'賃上げ機運の高まり',dur:3,w:3,once:true,cond:function(S){return S.u<3.2;},log:'春季交渉で大幅賃上げ',eff:[{wage:1.2,i:0.3,d:0.2},{wage:0.9,i:0.2},{wage:0.4}]},
 {id:'birthspike',name:'出生率の改善傾向',dur:4,w:2,once:true,cond:function(S,P){return P.child>=115 || P.benefit>=125;},log:'子育て支援が実を結び出生率が上がり始めた',eff:[{fert:0.8,pop:0.02},{fert:0.6,pop:0.02},{fert:0.4},{fert:0.2}]},

 // --- 市場・金融（状態依存なので何度でも起こりうる） ---
 {id:'crash',name:'株価急落',dur:2,w:3,once:false,opts:[{t:'市場支援（公的資金で下支え）',eff:{d:0.7,i:0.2,debtAdd:5}},{t:'是正を見守る',eff:{g:-0.35}}],log:'資産毀損による消費心理の悪化',eff:[{d:-0.8,g:-0.4},{d:-0.3}]},
 {id:'gfc',name:'世界金融危機',dur:3,w:1.5,once:false,opts:[{t:'世界規模で景気対策',eff:{d:1.0,g:0.3,i:0.4,u:-0.6,debtAdd:18}},{t:'セーフティネットのみ（限定支援）',eff:{u:-0.3,debtAdd:4}}],log:'世界的信用収縮・貿易崩壊',eff:[{g:-1.2,d:-0.8,fx:-8,i:-0.8,u:0.8},{g:-0.6,d:-0.4,i:-0.4,u:0.4},{g:-0.2,d:-0.2}]},
 {id:'yenspiral',name:'円安進行スパイラル',dur:3,w:3,once:false,cond:function(S){return S.fx>172;},log:'輸入物価が上昇し円安が自己強化',eff:[{fx:5,i:0.8},{fx:4,i:0.7},{fx:2,i:0.4}]},
 {id:'yenrev',name:'円高方向の大幅調整',dur:2,w:2,once:false,cond:function(S){return S.fx>175;},log:'行き過ぎた円安の是正',eff:[{fx:-8,i:-0.4},{fx:-4}]},
 {id:'jgbcrisis',name:'JGB（国債）信用不安',dur:3,w:2,once:false,cond:function(S){return S._debtPct>280;},log:'財政不信で長期金利急騰・円売り',eff:[{i:1.5,fx:12,inv:-1.5,g:-0.8},{i:1.2,fx:8,inv:-1.0,g:-0.5},{i:0.6,fx:4,inv:-0.4}]},
 {id:'watch',name:'財政への信用監視（格付け）',dur:2,w:2.5,once:false,cond:function(S){return S._debtPct>260;},log:'財政持続性への疑念が市場に',eff:[{fx:3,i:0.3,inv:-0.4},{fx:2,inv:-0.3}]},
 {id:'rateus',name:'米金利急上昇',dur:2,w:3,once:false,log:'日米金利差拡大で円売り',eff:[{fx:6,usRate:0.5},{fx:4,usRate:0.3}]},
 {id:'deflare',name:'デフレ再燃リスク',dur:3,w:2,once:false,cond:function(S){return S.pi<1.2;},log:'名目賃金・需要の連鎖低下',eff:[{d:-0.5,i:-1.0,g:-0.4},{d:-0.4,i:-0.7},{d:-0.2,i:-0.3}]}
];
