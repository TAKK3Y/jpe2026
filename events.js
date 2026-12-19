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
 {id:'quake',name:'大規模地震（マグニチュード7級）',dur:2,w:4,once:true,opts:[{t:'復興国債で即時復旧・需要下支え',eff:{d:0.65,inv:0.52,debtAdd:14}},{t:'財政規律を優先（自立支援）',eff:{g:-0.32}}],log:'広域で甚大な被害。復興需要が以降数年を支える',eff:[{g:-1.74,fx:-5.8,i:0.58},{g:1.31,inv:1.74,d:0.58}]},
 {id:'typhoon',name:'大型台風・大水害',dur:1,w:7,once:true,log:'インフラ・農業への打撃',eff:[{g:-0.58,i:0.29}]},
 {id:'pandemic',name:'新型感染症の世界的流行',dur:3,w:2,once:true,opts:[{t:'大規模経済対策',eff:{d:0.91,debtAdd:12}},{t:'出口戦略を重視（財政温存）',eff:{g:-0.32,u:0.52}}],log:'活動制限と世界需要の収縮',eff:[{g:-2.32,d:-1.16,fx:-4.35},{g:-0.43,d:-0.58},{g:0.73,d:0.44}]},
 {id:'cyber',name:'金融システムへのサイバー攻撃',dur:1,w:2,once:true,log:'決済障害と信用収縮',eff:[{g:-0.58,fx:-2.9,i:0.14}]},
 {id:'energy',name:'エネルギー価格高騰',dur:2,w:4,once:true,opts:[{t:'価格補助金（物価転嫁を抑制）',eff:{d:0.65,i:-0.65,debtAdd:7}},{t:'補助なし（省エネ投資を誘導）',eff:{i:0.52,g:-0.32}}],log:'輸入エネルギー価格が急騰',eff:[{i:2.32,g:-0.58,fx:2.9},{i:1.01,g:-0.29}]},
 {id:'commodity',name:'資源価格急騰',dur:2,w:4,once:true,log:'金属・食料の輸入価格上昇',eff:[{i:1.45,g:-0.43},{i:0.73}]},
 {id:'mideast',name:'中東情勢の緊迫',dur:2,w:3,once:true,log:'原油供給リスク',eff:[{i:1.45,fx:2.9,g:-0.29},{i:0.73}]},
 {id:'route',name:'海上輸路の混乱',dur:2,w:3,once:true,log:'海運コスト・保険料高騰と調達遅延',eff:[{i:1.16,g:-0.43},{i:0.58,g:-0.22}]},
 {id:'heatwave',name:'異常気象・食料価格高騰',dur:2,w:5,once:true,log:'農産物不作と食品値上がり',eff:[{i:0.73,g:-0.22},{i:0.44}]},
 {id:'tariff',name:'米国高関税政策',dur:3,w:3,once:true,log:'対米輸出に直接的打撃',eff:[{d:-0.87,fx:4.35,g:-0.29},{d:-0.58,fx:2.9},{d:-0.29}]},
 {id:'china',name:'中国経済の減速',dur:4,w:4,once:true,log:'対中貿易・観光の縮小',eff:[{d:-0.72,g:-0.29},{d:-0.58},{d:-0.43},{d:-0.29}]},
 {id:'usrec',name:'米国景気後退',dur:3,w:4,once:true,log:'対米輸出と世界市場への波及',eff:[{d:-0.87,fx:-5.8,i:-0.43},{d:-0.72,fx:-4.35},{d:-0.29}]},
 {id:'rearm',name:'周辺緊張による軍備拡大圧力',dur:4,w:2,once:true,log:'防衛費前倒し要求',eff:[{d:0.29,fx:-1.45},{d:0.29},{d:0.22,inv:0.29},{d:0.14}]},
 {id:'semi',name:'半導体工場の大規模誘致',dur:4,w:3,once:true,opts:[{t:'補助金で誘致を加速',eff:{inv:1.3,p:0.2,debtAdd:6}},{t:'財政温存（補助なし）',eff:{inv:-1.17,g:0.2}}],log:'国内生産拠点への大型投資',eff:[{inv:2.61,g:0.44},{inv:1.45,g:0.29},{inv:1.16,g:0.29},{inv:0.73,p:0.14}]},
 {id:'tourism',name:'訪日観光ブーム',dur:3,w:4,once:true,opts:[{t:'受け入れ整備へ投資',eff:{d:0.52,g:0.2,debtAdd:2}},{t:'オーバーツーリズム規制',eff:{i:-0.39,g:-0.13}}],log:'インバウンド需要が地方経済を牽引',eff:[{g:0.73,i:0.29,d:0.44},{g:0.58,d:0.29},{g:0.29}]},
 {id:'ai',name:'AI生産性革命',dur:5,w:3,once:true,opts:[{t:'リスキリング支援と分配',eff:{wage:0.65,d:0.26,debtAdd:3}},{t:'市場に委ねる（効率優先）',eff:{g:0.33,wage:-0.78}}],log:'業務自動化が供給力を底上げ',eff:[{p:0.51,inv:1.01},{p:0.44,inv:0.73},{p:0.44},{p:0.29},{p:0.22}]},
 {id:'breakthrough',name:'基礎研究のブレークスルー',dur:3,w:2,once:true,log:'画期的成果が新産業を生む',eff:[{p:0.44,inv:0.44},{p:0.36},{p:0.22}]},
 {id:'fintech',name:'フィンテック革新',dur:3,w:2,once:true,log:'決済・金融コストの低下',eff:[{p:0.22,inv:0.44},{p:0.17},{p:0.12}]},
 {id:'green',name:'グリーンエネルギー移行',dur:5,w:2.5,once:true,log:'再生可能・送電網への大型投資',eff:[{inv:1.45,g:0.29,i:0.29},{inv:1.16,g:0.29},{inv:0.87,g:0.22},{inv:0.58,g:0.14},{g:0.14}]},
 {id:'aging',name:'高齢化衝撃（後期高齢者急増）',dur:5,w:3,once:true,log:'医療・介護費と労働力不足が顕在化',eff:[{work:-4.35,i:0.44,d:-0.29},{pop:-0.07,work:-2.9,d:-0.29},{pop:-0.06,work:-2.9},{pop:-0.06},{pop:-0.04}]},
 {id:'boomer',name:'団塊世代の後期高齢化',dur:4,w:2.5,once:true,log:'社会保障費の圧力がピークに',eff:[{work:-3.62,d:-0.22,i:0.29},{pop:-0.06,work:-2.9,d:-0.14},{pop:-0.04,work:-2.17},{pop:-0.04}]},
 {id:'immiboom',name:'社会の受入機運高まり',dur:4,w:2,once:true,cond:function(S,P){return P.immig>=120;},log:'移民受入が定着し労働力に',eff:[{u:-0.36,pop:0.14},{u:-0.29,pop:0.12},{u:-0.22},{u:-0.14}]},
 {id:'wagesurge',name:'賃上げ機運の高まり',dur:3,w:3,once:true,cond:function(S){return S.u<3.2;},log:'春季交渉で大幅賃上げ',eff:[{wage:1.74,i:0.44,d:0.29},{wage:1.31,i:0.29},{wage:0.58}]},
 {id:'birthspike',name:'出生率の改善傾向',dur:4,w:2,once:true,cond:function(S,P){return P.child>=115 || P.benefit>=125;},log:'子育て支援が実を結び出生率が上がり始めた',eff:[{fert:1.16,pop:0.03},{fert:0.87,pop:0.03},{fert:0.58},{fert:0.29}]},
 {id:'crash',name:'株価急落',dur:2,w:3,once:false,opts:[{t:'市場支援（公的資金で下支え）',eff:{d:0.91,i:0.26,debtAdd:5}},{t:'是正を見守る',eff:{g:-0.45}}],log:'資産毀損による消費心理の悪化',eff:[{d:-1.16,g:-0.58},{d:-0.43}]},
 {id:'gfc',name:'世界金融危機',dur:3,w:1.5,once:false,opts:[{t:'世界規模で景気対策',eff:{d:1.3,i:0.52,u:-0.78,debtAdd:18}},{t:'セーフティネットのみ（限定支援）',eff:{u:-0.39,debtAdd:4}}],log:'世界的信用収縮・貿易崩壊',eff:[{g:-1.74,d:-1.16,fx:-11.6},{g:-0.87,d:-0.58,i:-0.58},{g:-0.29,d:-0.29}]},
 {id:'yenspiral',name:'円安進行スパイラル',dur:3,w:3,once:false,cond:function(S){return S.fx>172;},log:'輸入物価が上昇し円安が自己強化',eff:[{fx:7.25,i:1.16},{fx:5.8,i:1.01},{fx:2.9,i:0.58}]},
 {id:'yenrev',name:'円高方向の大幅調整',dur:2,w:2,once:false,cond:function(S){return S.fx>175;},log:'行き過ぎた円安の是正',eff:[{fx:-11.6,i:-0.58},{fx:-5.8}]},
 {id:'jgbcrisis',name:'JGB（国債）信用不安',dur:3,w:2,once:false,cond:function(S){return S._debtPct>280;},log:'財政不信で長期金利急騰・円売り',eff:[{i:2.17,fx:17.4,inv:-2.17},{i:1.74,fx:11.6,inv:-1.45},{i:0.87,fx:5.8,inv:-0.58}]},
 {id:'watch',name:'財政への信用監視（格付け）',dur:2,w:2.5,once:false,cond:function(S){return S._debtPct>260;},log:'財政持続性への疑念が市場に',eff:[{fx:4.35,i:0.44,inv:-0.58},{fx:2.9,inv:-0.43}]},
 {id:'rateus',name:'米金利急上昇',dur:2,w:3,once:false,log:'日米金利差拡大で円売り',eff:[{fx:8.7,usRate:0.73},{fx:5.8,usRate:0.44}]},
 {id:'deflare',name:'デフレ再燃リスク',dur:3,w:2,once:false,cond:function(S){return S.pi<1.2;},log:'名目賃金・需要の連鎖低下',eff:[{d:-0.72,i:-1.45,g:-0.58},{d:-0.58,i:-1.01},{d:-0.29,i:-0.43}]},
 {id:'q1rebuild',name:'復興国債への市場の疑念',once:1,w:9,dur:3,kind:'c',cond:function(S,P){return S.decLog&&S.decLog.quake===0&&!(S.active||[]).some(function(a){return a[0]==='quake';});},eff:[{fx:-8.7,wage:17.4,d:2.9},{i:1.74,fx:-4.35,wage:8.7},{i:1.74,i2:0,d:0.87}],opts:[{label:'長期債に振り向け信認を確保',eff:{i:0.78,d:-1.95,inv:-3.9},desc:'金利上昇は抑えるが投資は伸びない'},{label:'日銀が引き受け内需を刺激',eff:{inv:10.4,fx:-6.5,p:2.6},desc:'成長は速いが金融信認が揺らぐ'}]},
 {id:'q1slow',name:'被災地の復興遅れ',once:1,w:9,dur:3,kind:'c',cond:function(S,P){return S.decLog&&S.decLog.quake===1&&!(S.active||[]).some(function(a){return a[0]==='quake';});},eff:[{g:-3.19,inv:-8.7,wage:-14.5},{g:-2.03,inv:-5.8,u:1.16},{g:-0.87,inv:-2.9}],opts:[{label:'特区で規制を緩め民間再建',eff:{g:2.6,inv:6.5,wage:7.8},desc:'再建は速いが規制緩和に反発'},{label:'段階的復旧で雇用を維持',eff:{u:-0.52,g:0.52,work:2.6},desc:'着実だが成長は鈍い'}]},
 {id:'q2pandemic',name:'感染対策の財政後遺症',once:1,w:9,dur:3,kind:'f',cond:function(S,P){return S.decLog&&S.decLog.pandemic===0&&!(S.active||[]).some(function(a){return a[0]==='pandemic';});},eff:[{d:2.03,fx:5.8,wage:20.3},{d:1.45,fx:4.35,wage:14.5},{d:0.87,wage:7.25}],opts:[{label:'支出を削り財政健全化へ',eff:{d:-2.34,g:-1.56,work:-3.9},desc:'信用は保つが需要が冷える'},{label:'給付を続け支持率を維持',eff:{debtAdd:60,p:2.6,work:3.9},desc:'支持率は高いが债务が膨らむ'}]},
 {id:'q2scare',name:'感染症後の消費離れ',once:1,w:9,dur:3,kind:'c',cond:function(S,P){return S.decLog&&S.decLog.pandemic===1&&!(S.active||[]).some(function(a){return a[0]==='pandemic';});},eff:[{g:-2.32,p:-2.32,u:1.45},{g:-1.74,p:-1.74,u:1.16},{p:-0.87}],opts:[{label:'需要喚起の大型支援策',eff:{p:3.38,g:1.82,debtAdd:45},desc:'消費は戻るが財政を使う'},{label:'貯蓄を促し家計の健全性重視',eff:{p:-1.04,inv:2.6},desc:'家計は堅いが需要は弱い'}]},
 {id:'q3chip',name:'半導体補助への批判',once:1,w:9,dur:3,kind:'c',cond:function(S,P){return S.decLog&&S.decLog.semi===0&&!(S.active||[]).some(function(a){return a[0]==='semi';});},eff:[{wage:20.3,d:1.45,g:-1.16},{wage:13.05,d:1.01},{wage:5.8}],opts:[{label:'補助を続け国産化を急ぐ',eff:{inv:7.8,g:1.56,debtAdd:40},desc:'技術は伸びるが負担も増える'},{label:'打ち切り市場で選別',eff:{inv:-5.2,g:0.78},desc:'財政は温存されるが布石を失う'}]},
 {id:'q4tour',name:'観光立国で地方が沸く',once:1,w:9,dur:3,kind:'g',cond:function(S,P){return S.decLog&&S.decLog.tourism===0&&!(S.active||[]).some(function(a){return a[0]==='tourism';});},eff:[{g:2.9,wage:14.5,inv:7.25},{g:2.17,p:1.74,inv:5.8},{g:1.16}],opts:[{label:'宿泊・人手の規制を さらに緩和',eff:{g:2.08,work:3.9},desc:'供給は増えるが現場は混む'},{label:'地域との調律を優先し量を抑える',eff:{p:-0.52,g:0.52,work:2.6},desc:'静かだが収益は限定的'}]},
 {id:'q5crash',name:'公的資金投入への批判',once:1,w:9,dur:3,kind:'c',cond:function(S,P){return S.decLog&&S.decLog.crash===0&&!(S.active||[]).some(function(a){return a[0]==='crash';});},eff:[{d:1.74,wage:17.4,g:-1.16},{d:1.16,wage:11.6},{d:0.58}],opts:[{label:'企業再編で生産性へ転換',eff:{g:2.34,inv:5.2,u:-1.56},desc:'効率化は進むが痛みも出る'},{label:'雇用維持優先で支援継続',eff:{work:3.9,debtAdd:45,u:-0.39,g:-1.04},desc:'雇用は守るが非効率が残る'}]},
 {id:'taxrevolt',name:'消費税引き上げへの反発',once:true,w:5,dur:3,cond:function(S,P){return P.consumption>=15;},eff:[{g:-3.19,p:2.32},{g:-2.03,p:1.31},{g:-0.87}],opts:[{label:'低所得層に現金給付で還元',eff:{d:3.12,p:-1.56,work:1.3},desc:'消費は持ち直すが一時的な財政出動'},{label:'予定通り進める（減税要求を退ける）',eff:{p:1.04,g:-1.04,u:-0.39},desc:'税収は保つが消費と支持率が冷える'}]},
 {id:'capflight',name:'企業本社機能の海外移転',once:true,w:5,dur:4,cond:function(S,P){return P.corp>=34;},eff:[{inv:-10.15,g:-2.32,u:1.16},{inv:-13.05,g:-2.9,u:1.6},{inv:-8.7,g:-2.03,u:1.01},{inv:-4.35}],opts:[{label:'特定特区と減税で引き留める',eff:{debtAdd:35,inv:7.8,g:1.56},desc:'戻ってくるが税収は減る'},{label:'移転は容認、国内の雇用受け皿を拡充',eff:{work:3.9,u:-1.56,d:1.95},desc:'企業は出るが労働市場は支えられる'}]},
 {id:'braindrain',name:'事業承継の断絶・資産国外流出',once:true,w:4,dur:3,cond:function(S,P){return P.inherit>=30;},eff:[{inv:-7.25,g:-1.74},{inv:-8.7,g:-2.17},{inv:-4.35}],opts:[{label:'承継猶予と中小企業支援を拡充',eff:{debtAdd:25,inv:6.5,g:1.3,work:1.95},desc:'会社は残るが財政を使う'},{label:'原則課税を維持',eff:{g:-0.78,u:0.78},desc:'公平性は保つが廃業が増える'}]},
 {id:'insufriction',name:'社会保険料の負担限界',once:true,w:4,dur:3,cond:function(S,P){return P.ssi>=22;},eff:[{work:-5.07,g:-1.45,u:1.01},{work:-4.35,g:-1.16},{work:-2.17}],opts:[{label:'低所得層の保険料を減免',eff:{d:2.86,work:3.25,g:1.04},desc:'労働参加は戻るが財源が必要'},{label:'給付を切り下げて負担据え置き',eff:{pop:-0.78,fert:-0.08,g:-0.65},desc:'財政は楽になるが生活が苦しくなる'}]},
 {id:'laborscarcity',name:'人手不足の慢性化',once:true,w:5,dur:4,cond:function(S,P){return (P.immig<=25 && P.benefit>=120) || (S.u>=4.2 && S.year>=6);},eff:[{g:-2.32,u:-0.58,work:1.45},{g:-2.61,u:-0.72,work:1.45},{g:-1.74},{g:-0.87}],opts:[{label:'自動化・省力化投資を補助',eff:{debtAdd:30,inv:10.4,g:2.6,work:2.6},desc:'生産性は上がるが資本が要る'},{label:'賃上げを誘導して人材を回す',eff:{wage:28.6,p:1.3,u:-1.04},desc:'消費者物価と企業コストは上がる'}]},
 {id:'xenophobia',name:'移民政策への反発が高まる',once:true,w:5,dur:4,cond:function(S,P){return P.immig>=250;},eff:[{g:-2.03,inv:-5.8,p:1.74},{g:-2.32,inv:-7.25,p:2.03},{g:-1.45,inv:-4.35},{g:-0.72}],opts:[{label:'共生・言語・就労支援に投資',eff:{debtAdd:28,work:5.2,g:2.08,u:-1.3},desc:'摩擦は薄まるがコストがかかる'},{label:'受入数を縮小する',eff:{work:-5.2,u:1.56,g:-1.56},desc:'社会は落ち着くが労働力が消える'}]},
 {id:'assetbubble',name:'資産価格の過熱（緩和長期化）',once:true,w:5,dur:4,cond:function(S,P){return (P.qe>=2 || P.rate<=0);},eff:[{p:3.19,g:2.03,inv:7.25},{p:3.77,g:1.45,inv:5.8},{p:-2.61,g:-3.19,inv:-11.6},{p:-1.45,g:-1.74}],opts:[{label:'住宅ローン規制など金融規制を導入',eff:{p:-1.3,g:-1.04,inv:-2.6},desc:'弾けにくくなるが投資は鈍る'},{label:'規制せず緩和を続ける',eff:{g:1.56,inv:5.2,d:2.08},desc:'当面は伸びるが後で大きく揺れる'}]},
 {id:'bankstress',name:'金利上昇で地域金融が揺れる',once:true,w:4,dur:3,cond:function(S,P){return P.rate>=3.5;},eff:[{inv:-8.7,g:-2.03},{inv:-11.6,g:-2.61,u:0.87},{inv:-5.8}],opts:[{label:'公的保証で与信を支える',eff:{debtAdd:40,inv:9.1,g:1.82},desc:'貸出は戻るが見返り負債'},{label:'整理・再編を促す',eff:{inv:-2.6,g:1.04,work:-1.95},desc:'効率は上がるが地方の資金が細る'}]},
 {id:'regionalshrink',name:'地方の学校・医療が閉じる',once:true,w:5,dur:4,cond:function(S,P){return S.tfr<=1.02 && S.year>=8;},eff:[{pop:-1.16,g:-1.45,work:-2.17},{pop:-1.45,g:-1.74,work:-2.61},{pop:-1.01,g:-1.16},{pop:-0.58}],opts:[{label:'広域統合と集約投資で質を保つ',eff:{debtAdd:32,g:1.56,work:2.6,pop:0.52},desc:'拠点へ寄せるが地域は減る'},{label:'現地の施設を維持',eff:{d:3.9,pop:1.04,work:1.95},desc:'住みやすさは保つが財政が持たない'}]},
 {id:'supplyweak',name:'開放度が低く輸入品が不足',once:true,w:4,dur:3,cond:function(S,P){return P.openness<=42;},eff:[{p:3.48,g:-2.32,inv:-4.35},{p:4.06,g:-2.61,inv:-5.8},{p:2.03}],opts:[{label:'国内生産と備蓄を増やす',eff:{debtAdd:30,inv:6.5,g:1.56,work:2.6},desc:'供給は強くなるが時間と金がかかる'},{label:'輸入先を多様化（協定を結ぶ）',eff:{g:1.82,inv:3.9,p:-1.3},desc:'コストは下がるが外部リスクは残る'}]},
 {id:'tradefriction2',name:'開放のし過ぎで貿易摩擦',once:true,w:4,dur:3,cond:function(S,P){return P.openness>=90;},eff:[{inv:-8.7,g:-2.03},{inv:-11.6,g:-2.61},{inv:-5.8}],opts:[{label:'援助と外交で調整する',eff:{d:3.38,g:1.3,inv:3.9},desc:'摩擦は和らぐが支出が増える'},{label:'ルールを貫き報復に備える',eff:{g:-1.04,inv:-2.6,work:1.95},desc:'原則は保つが痛みが続く'}]},
 {id:'deftrap',name:'賃金デフレの罠',once:true,w:4,dur:4,cond:function(S,P){return S.pi<=0.6 && S.year>=6;},eff:[{g:-2.61,p:-2.03,wage:-14.5},{g:-2.9,p:-2.32,wage:-17.4},{g:-2.03,p:-1.45},{g:-1.01}],opts:[{label:'賃上げ・給付で需要を創る',eff:{wage:33.8,d:3.38,g:2.34},desc:'回復には財源と合意が必要'},{label:'コスト削減を促し構造調整',eff:{inv:6.5,g:1.3,work:-3.25},desc:'企業は強くなるが賃金は下がる'}]},
 {id:'yencheaplife',name:'円安で生活必需品が高騰',once:true,w:5,dur:3,cond:function(S,P){return S.fx>=185;},eff:[{p:4.64,g:-2.03},{p:5.22,g:-2.32},{p:2.9}],opts:[{label:'食料・エネルギーに一時補助',eff:{debtAdd:28,p:-2.86,g:1.04,work:1.3},desc:'家計は助かるが円安は続く'},{label:'補助なし、所得で受け止める',eff:{wage:18.2,g:0.78,p:0.78},desc:'賃金は上がるが物価に追いつかない場合もある'}]},
 {id:'debtraid',name:'財政再建派の増税要求',once:true,w:6,dur:3,cond:function(S,P){return S._debtPct>=310;},eff:[{p:2.32,g:-2.61,inv:-5.8},{p:2.61,g:-2.9,inv:-7.25},{p:1.45}],opts:[{label:'消費・所得で増税する',eff:{p:1.82,g:-1.56,d:-1.3},desc:'市場は安心するが内需が沈む'},{label:'支出を削減して対応',eff:{work:-3.25,g:-1.04,d:-1.82},desc:'税は上げないが現場が瘦せる'}]},
 {id:'researchpull',name:'基礎研究の成果をめぐる引き抜き',once:true,w:3,dur:3,cond:function(S,P){return P.rd>=2.2;},eff:[{inv:5.8,g:2.03},{inv:7.25,g:2.32},{inv:2.9}],opts:[{label:'国家プロジェクトとして保持',eff:{debtAdd:22,g:2.08,inv:3.9},desc:'流出は止まるが負担は公的'},{label:'国際共同研究に開放',eff:{g:1.3,inv:2.6,work:1.95},desc:'広がりはするが主導権は揺れる'}]},
 {id:'careburden',name:'介護離職の波',once:true,w:4,dur:3,cond:function(S,P){return S.old/Math.max(1,S.working)>=0.72;},eff:[{work:-4.64,g:-1.74},{work:-5.22,g:-2.03,u:0.87},{work:-2.9}],opts:[{label:'介護休暇と公的介護を拡充',eff:{debtAdd:30,work:4.55,g:1.3,fert:0.07},desc:'現場は戻るが財政負担'},{label:'家族支援でしのぐ',eff:{work:-1.95,fert:-0.06,pop:-0.39},desc:'公的負担は軽い人が疲れる'}]},
];
