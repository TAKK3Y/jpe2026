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
 {id:'quake',name:'大規模地震（マグニチュード7級）',dur:2,w:4,once:true,opts:[{t:'復興国債で即時復旧・需要下支え',eff:{d:2.84,inv:2.58,debtAdd:22,perm:{g:0.08,inv:0.14}},p:0.66},{t:'財政規律を優先（自立支援）',eff:{g:-1.24,u:0.87,perm:{p:0.12,g:-0.06}},p:0.72}],log:'広域で甚大な被害。復興需要が以降数年を支える',eff:[]},
 {id:'typhoon',name:'大型台風・大水害',dur:1,w:7,once:true,log:'インフラ・農業への打撃',eff:[{g:-0.93}]},
 {id:'pandemic',name:'新型感染症の世界的流行',dur:3,w:2,once:true,opts:[{t:'大規模経済対策',eff:{d:3.18,u:-1.72,debtAdd:26,perm:{i:0.18,u:-0.08}},p:0.62},{t:'出口戦略を重視（財政温存）',eff:{g:-1.76,u:1.25,perm:{p:-0.14,u:0.1}},p:0.70}],log:'活動制限と世界需要の収縮',eff:[]},
 {id:'cyber',name:'金融システムへのサイバー攻撃',dur:1,w:2,once:true,log:'決済障害と信用収縮',eff:[{fx:-4.64}]},
 {id:'energy',name:'エネルギー価格高騰',dur:2,w:4,once:true,opts:[{t:'価格補助金（物価転嫁を抑制）',eff:{d:1.76,i:-2.13,debtAdd:14,perm:{i:0.12}},p:0.70},{t:'補助なし（省エネ投資を誘導）',eff:{g:-0.9,i:1.42,perm:{p:0.18,i:-0.1}},p:0.66}],log:'輸入エネルギー価格が急騰',eff:[]},
 {id:'commodity',name:'資源価格急騰',dur:2,w:4,once:true,log:'金属・食料の輸入価格上昇',eff:[{i:2.32},{i:1.17}]},
 {id:'mideast',name:'中東情勢の緊迫',dur:2,w:3,once:true,log:'原油供給リスク',eff:[{fx:4.64},{i:1.17}]},
 {id:'route',name:'海上輸路の混乱',dur:2,w:3,once:true,log:'海運コスト・保険料高騰と調達遅延',eff:[{i:1.86},{i:0.93}]},
 {id:'heatwave',name:'異常気象・食料価格高騰',dur:2,w:5,once:true,log:'農産物不作と食品値上がり',eff:[{i:1.17},{i:0.7}]},
 {id:'tariff',name:'米国高関税政策',dur:3,w:3,once:true,log:'対米輸出に直接的打撃',eff:[{fx:6.96},{fx:4.64},{d:-0.46}]},
 {id:'china',name:'中国経済の減速',dur:4,w:4,once:true,log:'対中貿易・観光の縮小',eff:[{d:-1.15},{d:-0.93},{d:-0.69},{d:-0.46}]},
 {id:'usrec',name:'米国景気後退',dur:3,w:4,once:true,log:'対米輸出と世界市場への波及',eff:[{fx:-9.28},{fx:-6.96},{d:-0.46}]},
 {id:'rearm',name:'周辺緊張による軍備拡大圧力',dur:4,w:2,once:true,log:'防衛費前倒し要求',eff:[{fx:-2.32},{d:0.46},{inv:0.46},{d:0.22}]},
 {id:'semi',name:'半導体工場の大規模誘致',dur:4,w:3,once:true,opts:[{t:'補助金で誘致を加速',eff:{p:0.81,inv:7.06,debtAdd:18,perm:{p:0.24,inv:0.16}},p:0.58},{t:'財政温存（補助なし）',eff:{g:0.61,inv:-4.15,perm:{p:-0.16}},p:0.74}],log:'国内生産拠点への大型投資',eff:[]},
 {id:'tourism',name:'訪日観光ブーム',dur:3,w:4,once:true,opts:[{t:'受け入れ整備へ投資',eff:{d:1.78,g:1.14,work:3.56,debtAdd:8,perm:{g:0.1,work:0.22}},p:0.68},{t:'オーバーツーリズム規制',eff:{g:-0.77,i:-1.16,perm:{p:0.08}},p:0.66}],log:'インバウンド需要が地方経済を牽引',eff:[]},
 {id:'ai',name:'AI生産性革命',dur:5,w:3,once:true,opts:[{t:'リスキリング支援と分配',eff:{d:1.34,wage:3.22,work:3.22,debtAdd:9,perm:{p:0.16,u:-0.1,work:0.24}},p:0.60},{t:'市場に委ねる（効率優先）',eff:{g:1.4,u:1.14,wage:-2.8,perm:{p:0.28,u:0.12}},p:0.68}],log:'業務自動化が供給力を底上げ',eff:[]},
 {id:'breakthrough',name:'基礎研究のブレークスルー',dur:3,w:2,once:true,log:'画期的成果が新産業を生む',eff:[{p:0.7},{p:0.58},{p:0.35}]},
 {id:'fintech',name:'フィンテック革新',dur:3,w:2,once:true,log:'決済・金融コストの低下',eff:[{inv:0.7},{p:0.27},{p:0.19}]},
 {id:'green',name:'グリーンエネルギー移行',dur:5,w:2.5,once:true,log:'再生可能・送電網への大型投資',eff:[{inv:2.32},{inv:1.86},{inv:1.39},{inv:0.93},{g:0.22}]},
 {id:'aging',name:'高齢化衝撃（後期高齢者急増）',dur:5,w:3,once:true,log:'医療・介護費と労働力不足が顕在化',eff:[{work:-6.96},{work:-4.64},{work:-4.64},{pop:-0.1},{pop:-0.06}]},
 {id:'boomer',name:'団塊世代の後期高齢化',dur:4,w:2.5,once:true,log:'社会保障費の圧力がピークに',eff:[{work:-5.79},{work:-4.64},{work:-3.47},{pop:-0.06}]},
 {id:'immiboom',name:'社会の受入機運高まり',dur:4,w:2,once:true,cond:function(S,P){return P.immig>=120;},log:'移民受入が定着し労働力に',eff:[{u:-0.58},{u:-0.46},{u:-0.35},{u:-0.22}]},
 {id:'wagesurge',name:'賃上げ機運の高まり',dur:3,w:3,once:true,cond:function(S){return S.u<3.2;},log:'春季交渉で大幅賃上げ',eff:[{wage:2.78},{wage:2.1},{wage:0.93}]},
 {id:'birthspike',name:'出生率の改善傾向',dur:4,w:2,once:true,cond:function(S,P){return P.child>=115 || P.benefit>=125;},log:'子育て支援が実を結び出生率が上がり始めた',eff:[{fert:1.86},{fert:1.39},{fert:0.93},{fert:0.46}]},
 {id:'crash',name:'株価急落',dur:2,w:3,once:false,opts:[{t:'市場支援（公的資金で下支え）',eff:{d:2.74,i:1.18,debtAdd:14,perm:{i:0.12}},p:0.64},{t:'是正を見守る',eff:{g:-1.85,u:1.19,perm:{p:-0.1,inv:-0.14}},p:0.62}],log:'資産毀損による消費心理の悪化',eff:[]},
 {id:'gfc',name:'世界金融危機',dur:3,w:1.5,once:false,opts:[{t:'世界規模で景気対策',eff:{d:3.81,i:1.45,u:-2.23,debtAdd:32,perm:{i:0.2}},p:0.63},{t:'セーフティネットのみ（限定支援）',eff:{u:-0.89,debtAdd:8,perm:{p:-0.08,u:0.08}},p:0.68}],log:'世界的信用収縮・貿易崩壊',eff:[]},
 {id:'yenspiral',name:'円安進行スパイラル',dur:3,w:3,once:false,cond:function(S){return S.fx>172;},log:'輸入物価が上昇し円安が自己強化',eff:[{fx:11.6},{fx:9.28},{fx:4.64}]},
 {id:'yenrev',name:'円高方向の大幅調整',dur:2,w:2,once:false,cond:function(S){return S.fx>175;},log:'行き過ぎた円安の是正',eff:[{fx:-18.56},{fx:-9.28}]},
 {id:'jgbcrisis',name:'JGB（国債）信用不安',dur:3,w:2,once:false,cond:function(S){return S._debtPct>280;},log:'財政不信で長期金利急騰・円売り',eff:[{fx:27.84},{fx:18.56},{fx:9.28}]},
 {id:'watch',name:'財政への信用監視（格付け）',dur:2,w:2.5,once:false,cond:function(S){return S._debtPct>260;},log:'財政持続性への疑念が市場に',eff:[{fx:6.96},{fx:4.64}]},
 {id:'rateus',name:'米金利急上昇',dur:2,w:3,once:false,log:'日米金利差拡大で円売り',eff:[{fx:13.92},{fx:9.28}]},
 {id:'deflare',name:'デフレ再燃リスク',dur:3,w:2,once:false,cond:function(S){return S.pi<1.2;},log:'名目賃金・需要の連鎖低下',eff:[{i:-2.32},{i:-1.62},{i:-0.69}]},
 {id:'q1rebuild',name:'復興国債への市場の疑念',once:1,w:9,dur:3,kind:'c',cond:function(S,P){return S.decLog&&S.decLog.quake===0&&!(S.active||[]).some(function(a){return a[0]==='quake';});},eff:[],opts:[{label:'長期債に振り向け信認を確保',desc:'金利上昇は抑えるが投資は伸びない',eff:{d:-3.71,i:1.49,inv:-7.68,perm:{p:0.1,inv:-0.26}},p:0.72},{label:'日銀が引き受け内需を刺激',desc:'成長は速いが金融信認が揺らぐ',eff:{p:5.07,inv:19.71,fx:-12.67,perm:{p:0.18,i:0.3,inv:0.2}},p:0.52}]},
 {id:'q1slow',name:'被災地の復興遅れ',once:1,w:9,dur:3,kind:'c',cond:function(S,P){return S.decLog&&S.decLog.quake===1&&!(S.active||[]).some(function(a){return a[0]==='quake';});},eff:[],opts:[{label:'特区で規制を緩め民間再建',desc:'再建は速いが規制緩和に反発',eff:{g:5.7,inv:12.48,wage:12.21,perm:{p:0.26,g:0.16,work:-0.1}},p:0.58},{label:'段階的復旧で雇用を維持',desc:'着実だが成長は鈍い',eff:{g:1.1,u:-1.47,work:5.13,perm:{g:-0.04,work:0.18}},p:0.74}]},
 {id:'q2pandemic',name:'感染対策の財政後遺症',once:1,w:9,dur:3,kind:'f',cond:function(S,P){return S.decLog&&S.decLog.pandemic===0&&!(S.active||[]).some(function(a){return a[0]==='pandemic';});},eff:[],opts:[{label:'支出を削り財政健全化へ',desc:'信用は保つが需要が冷える',eff:{d:-3.87,g:-2.32,work:-5.16,perm:{p:0.20,i:-0.20,u:0.06}},p:0.66},{label:'給付を続け支持率を維持',desc:'支持率は高いが债务が膨らむ',eff:{p:4.75,work:7.06,debtAdd:130,perm:{g:0.1,i:0.34,work:0.14}},p:0.58}]},
 {id:'q2scare',name:'感染症後の消費離れ',once:1,w:9,dur:3,kind:'c',cond:function(S,P){return S.decLog&&S.decLog.pandemic===1&&!(S.active||[]).some(function(a){return a[0]==='pandemic';});},eff:[],opts:[{label:'需要喚起の大型支援策',desc:'消費は戻るが財政を使う',eff:{g:3.44,p:6.09,debtAdd:60,perm:{g:0.12,i:0.18}},p:0.62},{label:'貯蓄を促し家計の健全性重視',desc:'家計は堅いが需要は弱い',eff:{p:-2.04,inv:5.6,perm:{p:0.14,i:-0.12}},p:0.68}]},
 {id:'q3chip',name:'半導体補助への批判',once:1,w:9,dur:3,kind:'c',cond:function(S,P){return S.decLog&&S.decLog.semi===0&&!(S.active||[]).some(function(a){return a[0]==='semi';});},eff:[],opts:[{label:'補助を続け国産化を急ぐ',desc:'技術は伸びるが負担も増える',eff:{g:3.02,inv:15.39,debtAdd:85,perm:{p:0.28,i:0.16}},p:0.56},{label:'打ち切り市場で選別',desc:'財政は温存されるが布石を失う',eff:{g:1.76,inv:-7.53,perm:{p:0.24,i:-0.14}},p:0.70}]},
 {id:'q4tour',name:'観光立国で地方が沸く',once:1,w:9,dur:3,kind:'g',cond:function(S,P){return S.decLog&&S.decLog.tourism===0&&!(S.active||[]).some(function(a){return a[0]==='tourism';});},eff:[],opts:[{label:'宿泊・人手の規制を さらに緩和',desc:'供給は増えるが現場は混む',eff:{g:3.92,work:7.31,perm:{p:-0.1,work:0.26}},p:0.64},{label:'地域との調律を優先し量を抑える',desc:'静かだが収益は限定的',eff:{g:1,p:-1,work:4.52,perm:{p:0.1,work:0.12}},p:0.70}]},
 {id:'q5crash',name:'公的資金投入への批判',once:1,w:9,dur:3,kind:'c',cond:function(S,P){return S.decLog&&S.decLog.crash===0&&!(S.active||[]).some(function(a){return a[0]==='crash';});},eff:[],opts:[{label:'企業再編で生産性へ転換',desc:'効率化は進むが痛みも出る',eff:{g:4.56,inv:10.18,u:-2.95,perm:{p:0.26,u:0.14}},p:0.60},{label:'雇用維持優先で支援継続',desc:'雇用は守るが非効率が残る',eff:{g:-2.07,u:-0.97,work:7.74,debtAdd:60,perm:{p:-0.22,work:0.22}},p:0.55}]},
 {id:'taxrevolt',name:'消費税引き上げへの反発',once:true,w:5,dur:3,cond:function(S,P){return P.consumption>=15;},eff:[],opts:[{label:'低所得層に現金給付で還元',desc:'消費は持ち直すが一時的な財政出動',eff:{d:5.67,p:-2.84,work:2.06,debtAdd:45,perm:{g:-0.14,i:0.28}},p:0.66},{label:'予定通り進める（減税要求を退ける）',desc:'税収は保つが消費と支持率が冷える',eff:{g:-1.59,p:2.12,u:-0.79,perm:{p:0.22,i:-0.12}},p:0.62}]},
 {id:'capflight',name:'企業本社機能の海外移転',once:true,w:5,dur:4,cond:function(S,P){return P.corp>=34;},eff:[],opts:[{label:'特定特区と減税で引き留める',desc:'戻ってくるが税収は減る',eff:{g:2.99,inv:15.2,debtAdd:55,perm:{p:0.2,i:0.1}},p:0.58},{label:'移転は容認、国内の雇用受け皿を拡充',desc:'企業は出るが労働市場は支えられる',eff:{d:3.35,u:-2.84,work:7.22,perm:{p:-0.14,work:0.22}},p:0.66}]},
 {id:'braindrain',name:'事業承継の断絶・資産国外流出',once:true,w:4,dur:3,cond:function(S,P){return P.inherit>=30;},eff:[],opts:[{label:'承継猶予と中小企業支援を拡充',desc:'会社は残るが財政を使う',eff:{g:2.51,inv:12.17,work:3.44,debtAdd:40,perm:{p:0.18,g:0.1}},p:0.62},{label:'原則課税を維持',desc:'公平性は保つが廃業が増える',eff:{g:-1.94,u:1.66,perm:{p:-0.22,inv:-0.16}},p:0.55}]},
 {id:'insufriction',name:'社会保険料の負担限界',once:true,w:4,dur:3,cond:function(S,P){return P.ssi>=22;},eff:[],opts:[{label:'低所得層の保険料を減免',desc:'労働参加は戻るが財源が必要',eff:{d:5.23,g:2.01,work:6.16,perm:{i:0.2,work:0.16}},p:0.60},{label:'給付を切り下げて負担据え置き',desc:'財政は楽になるが生活が苦しくなる',eff:{g:-1.31,pop:-1.7,fert:-0.18,perm:{p:-0.1,work:-0.22}},p:0.64}]},
 {id:'laborscarcity',name:'人手不足の慢性化',once:true,w:5,dur:4,cond:function(S,P){return (P.immig<=25 && P.benefit>=120) || (S.u>=4.2 && S.year>=6);},eff:[],opts:[{label:'自動化・省力化投資を補助',desc:'生産性は上がるが資本が要る',eff:{g:4.5,inv:18.79,work:4.76,debtAdd:45,perm:{p:0.3,inv:0.18}},p:0.62},{label:'賃上げを誘導して人材を回す',desc:'消費者物価と企業コストは上がる',eff:{p:2.44,u:-2.17,wage:51.57,perm:{p:0.2,i:0.16,work:0.14}},p:0.58}]},
 {id:'xenophobia',name:'移民政策への反発が高まる',once:true,w:5,dur:4,cond:function(S,P){return P.immig>=250;},eff:[],opts:[{label:'共生・言語・就労支援に投資',desc:'摩擦は薄まるがコストがかかる',eff:{g:3.87,u:-2.49,work:9.95,debtAdd:42,perm:{p:0.12,work:0.32}},p:0.55},{label:'受入数を縮小する',desc:'社会は落ち着くが労働力が消える',eff:{g:-2.95,u:2.95,work:-9.65,perm:{p:-0.12,work:-0.3}},p:0.60}]},
 {id:'assetbubble',name:'資産価格の過熱（緩和長期化）',once:true,w:5,dur:4,cond:function(S,P){return (P.qe>=2 || P.rate<=0);},eff:[],opts:[{label:'住宅ローン規制など金融規制を導入',desc:'弾けにくくなるが投資は鈍る',eff:{g:-1.73,p:-2.48,inv:-4.46,perm:{p:0.18,i:-0.22}},p:0.72},{label:'規制せず緩和を続ける',desc:'当面は伸びるが後で大きく揺れる',eff:{d:4.28,g:3.42,inv:11.4,debtAdd:40,perm:{p:-0.2,i:0.34}},p:0.50}]},
 {id:'bankstress',name:'金利上昇で地域金融が揺れる',once:true,w:4,dur:3,cond:function(S,P){return P.rate>=3.5;},eff:[],opts:[{label:'公的保証で与信を支える',desc:'貸出は戻るが見返り負債',eff:{g:3.4,inv:15.93,debtAdd:95,perm:{i:0.2,inv:0.18}},p:0.64},{label:'整理・再編を促す',desc:'効率は上がるが地方の資金が細る',eff:{g:2.41,inv:-4.82,work:-2.95,perm:{p:0.3,u:0.1,i:-0.1}},p:0.60}]},
 {id:'regionalshrink',name:'地方の学校・医療が閉じる',once:true,w:5,dur:4,cond:function(S,P){return S.tfr<=1.02 && S.year>=8;},eff:[],opts:[{label:'広域統合と集約投資で質を保つ',desc:'拠点へ寄せるが地域は減る',eff:{g:3.02,work:4.95,pop:1.24,debtAdd:48,perm:{g:0.12,work:0.16}},p:0.56},{label:'現地の施設を維持',desc:'住みやすさは保つが財政が持たない',eff:{d:5.93,work:3.35,pop:2.06,perm:{p:0.18,g:-0.1}},p:0.66}]},
 {id:'supplyweak',name:'開放度が低く輸入品が不足',once:true,w:4,dur:3,cond:function(S,P){return P.openness<=42;},eff:[],opts:[{label:'国内生産と備蓄を増やす',desc:'供給は強くなるが時間と金がかかる',eff:{g:2.87,inv:12.02,work:4.7,debtAdd:45,perm:{p:0.22}},p:0.64},{label:'輸入先を多様化（協定を結ぶ）',desc:'コストは下がるが外部リスクは残る',eff:{g:3.53,p:-2.71,inv:7.6,perm:{p:-0.12,i:0.18}},p:0.58}]},
 {id:'tradefriction2',name:'開放のし過ぎで貿易摩擦',once:true,w:4,dur:3,cond:function(S,P){return P.openness>=90;},eff:[],opts:[{label:'援助と外交で調整する',desc:'摩擦は和らぐが支出が増える',eff:{d:6.16,g:2.55,inv:7.5,perm:{i:0.18}},p:0.60},{label:'ルールを貫き報復に備える',desc:'原則は保つが痛みが続く',eff:{g:-2.12,inv:-5.56,work:3.44,perm:{p:0.1,g:-0.12}},p:0.62}]},
 {id:'deftrap',name:'賃金デフレの罠',once:true,w:4,dur:4,cond:function(S,P){return S.pi<=0.6 && S.year>=6;},eff:[],opts:[{label:'賃上げ・給付で需要を創る',desc:'回復には財源と合意が必要',eff:{d:6.48,g:4.51,wage:64.77,perm:{p:-0.1,i:0.28}},p:0.52},{label:'コスト削減を促し構造調整',desc:'企業は強くなるが賃金は下がる',eff:{g:2.41,inv:12.33,work:-5.63,perm:{p:0.28,i:-0.14}},p:0.60}]},
 {id:'yencheaplife',name:'円安で生活必需品が高騰',once:true,w:5,dur:3,cond:function(S,P){return S.fx>=185;},eff:[],opts:[{label:'食料・エネルギーに一時補助',desc:'家計は助かるが円安は続く',eff:{g:1.98,p:-5.29,work:2.12,debtAdd:45,perm:{g:-0.08,i:0.16}},p:0.62},{label:'補助なし、所得で受け止める',desc:'賃金は上がるが物価に追いつかない場合もある',eff:{g:1.65,p:1.65,wage:35.72,perm:{p:0.16,i:0.14}},p:0.56}]},
 {id:'debtraid',name:'財政再建派の増税要求',once:true,w:6,dur:3,cond:function(S,P){return S._debtPct>=310;},eff:[],opts:[{label:'消費・所得で増税する',desc:'市場は安心するが内需が沈む',eff:{d:-2.04,g:-2.29,p:3.05,perm:{p:0.26,g:-0.04,i:-0.22}},p:0.68},{label:'支出を削減して対応',desc:'税は上げないが現場が瘦せる',eff:{d:-3.22,g:-1.61,work:-5.36,perm:{p:0.14,i:-0.18,work:-0.14}},p:0.60}]},
 {id:'researchpull',name:'基礎研究の成果をめぐる引き抜き',once:true,w:3,dur:3,cond:function(S,P){return P.rd>=2.2;},eff:[],opts:[{label:'国家プロジェクトとして保持',desc:'流出は止まるが負担は公的',eff:{g:4.07,inv:7.6,debtAdd:32,perm:{p:0.32,g:0.14}},p:0.58},{label:'国際共同研究に開放',desc:'広がりはするが主導権は揺れる',eff:{g:2.45,inv:5.03,work:3.35,perm:{p:0.18,g:0.08}},p:0.66}]},
 {id:'careburden',name:'介護離職の波',once:true,w:4,dur:3,cond:function(S,P){return S.old/Math.max(1,S.working)>=0.72;},eff:[],opts:[{label:'介護休暇と公的介護を拡充',desc:'現場は戻るが財政負担',eff:{g:2.55,work:8.84,fert:0.16,debtAdd:45,perm:{g:0.1,work:0.28}},p:0.60},{label:'家族支援でしのぐ',desc:'公的負担は軽い人が疲れる',eff:{work:-3.57,pop:-0.82,fert:-0.14,perm:{p:-0.1,work:-0.2}},p:0.56}]},
];
