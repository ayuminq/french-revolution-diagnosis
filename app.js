"use strict";
// Model definition: one score per axis (-2 through +2). Q1-43: original test questions with approved terminology updates; Q44-45: approved final revisions.
const AXES = [
["組織構造の変革志向","既存構造の維持","組織構造の抜本的再編"],
["意思決定権の正統性","伝統・継承された権威","メンバーの意思"],
["個人の権利・裁量と組織の統一性","個人の裁量を尊重","組織全体の統一性を優先"],
["組織内の地位・階層秩序","既存の地位・特権を維持","固定的な地位格差を解消"],
["基本方針と実務上の成果の優先度","基本方針を維持","成果に応じて基本方針を変更"],
["資源配分と経済的自由","個人・部門の自由な資源管理","組織全体による計画的な資源配分"],
["意思決定への参加範囲","特定の役職者に限定","すべてのメンバーに参加を認める"],
["意思決定の委任・直接性","代表者・専門機関に委任","メンバーの意思を直接確認"],
["指導者権限の継承・制限","指導者の地位・権限の継続性","任期・監督・交代制度"],
["改革の速度・進行方式","段階的な改革","短期間での大規模改革"],
["政治的対立への対応","妥協・異なる立場との共存","対立勢力の区分・方針の統一"],
["規律維持と強制措置","強制措置を必要最小限に制限","広範な強制措置を容認"],
["行政権限の集中・分散","地方分権","中央集権"],
["情報収集・管理の集中度","情報管理の分散","情報の中央集約・一元管理"],
["対外的な実力行使","交渉・協力を優先","圧力・強制力を伴う実力行使を容認"],
["政治的適応性","従来の立場・協力関係を維持","状況に応じて政策・協力関係を変更"],
["基本理念の一貫性","基本理念を柔軟に見直す","基本理念を堅持"],
["政治的影響力の形成経路","個人的人脈・非公式交渉","公的役職・制度・公開発信"],
["公的権限と私的利益","公的権限の私的利用を抑制","公的権限を自身の権力基盤にも活用"]
];
const GROUPS = [
["第Ⅰ領域：組織の基本理念・構造",0,6],
["第Ⅱ領域：組織の意思決定制度",6,9],
["第Ⅲ領域：組織運営・危機対応",9,15],
["第Ⅳ領域：指導者の行動・権力観",15,19]
];
// [axisIndex, question, A, B]
const QUESTIONS = [
[0,"組織で長年使われてきた運営制度が、現在の環境に合わなくなってきた。どちらの対応を優先するか。","既存の制度を基本的に維持し、問題のある部分だけを修正する。","既存の制度の枠組みを見直し、新しい仕組みに作り替える。"],
[0,"複数の部門で同じ問題が繰り返し発生している。どちらの対応を選ぶか。","各部門の既存の仕組みを維持し、それぞれの部門で改善する。","問題の根本的な解決を目指し、組織全体の構造を再編する。"],
[0,"新しい運営方針を導入する際、どちらの考え方を重視するか。","これまでの組織構造との連続性を重視する。","従来の組織構造にとらわれず、必要な制度を新たに設ける。"],
[1,"組織の最高責任者を選ぶ際、どちらを重視するか。","従来の規則や、継承されてきた地位に基づいて選ぶ。","メンバーの意思を確認する手続きに基づいて選ぶ。"],
[1,"組織の基本方針を変更する際、どちらを重視するか。","従来から権限を持つ者や、既存の規則による承認を重視する。","メンバーの意思を反映した正式な承認を重視する。"],
[1,"長年の慣習とメンバーの多数意見が対立した場合、どちらを優先するか。","長年維持されてきた慣習や権威を優先する。","メンバーの意思を確認し、その結果を優先する。"],
[2,"組織の正式な方針に反する意見を持つメンバーが、独自の判断で活動を続けたいと考えている。どちらを優先するか。","組織の方針と異なる考えや活動も、個人の裁量として広く認める。","組織全体の方針との一貫性を保つため、個人の活動を一定の範囲に制限する。"],
[2,"組織全体の方針と、個々のメンバーが望む活動方針が対立した場合、どちらを優先するか。","メンバーが自らの判断で活動できる余地を広く認める。","組織全体の方針に沿った活動を優先させる。"],
[2,"組織全体の効率を高めるため、メンバーの活動方法を統一する案が出された。どちらを支持するか。","個々のメンバーが、それぞれの判断や方法で活動できることを尊重する。","組織全体の効率と統一性を優先し、共通の方法を採用する。"],
[3,"長年の経験や家柄を理由に、一部のメンバーが特別な地位を与えられている。どちらを支持するか。","従来の地位や序列を基本的に維持する。","地位を固定せず、能力や実績に応じて見直す。"],
[3,"組織内の重要な役職に就く人を選ぶ際、どちらを重視するか。","従来の地位や序列、所属上の資格を重視する。","出身や既存の地位にかかわらず、能力や実績を重視する。"],
[3,"特定の地位にあるメンバーだけが、重要な意思決定への参加や特別な権限を認められている。どちらを支持するか。","従来の地位に基づく特別な権限を維持する。","地位にかかわらず、すべてのメンバーに同等の権利を認める。"],
[4,"組織が長年掲げてきた基本方針が、現在の環境では十分な成果を上げられなくなっている。どちらを優先するか。","成果が低下しても、基本方針を維持する。","成果を改善するため、基本方針そのものを変更する。"],
[4,"組織の基本方針を実行しても、当初想定していた成果が得られないことが明らかになった。どちらを支持するか。","成果が不十分でも、基本理念は維持する。","成果を改善するため、基本理念も見直す。"],
[4,"従来の基本方針を維持する案と、短期的な成果の大幅な改善が見込まれる新しい方針が対立している。どちらを支持するか。","長期的な一貫性を重視し、従来の方針を維持する。","短期的な成果を重視し、新しい方針を採用する。"],
[5,"各部門が保有する資金や物資の使い道について、どちらを支持するか。","各部門が独自の判断で管理・配分する。","中央本部が組織全体の計画に基づいて管理・配分する。"],
[5,"組織内で各部門が自由に物資を売買している。組織全体として、価格や取引にどの程度介入すべきか。","各部門の取引や価格決定の自由を基本的に維持する。","組織全体の計画に基づき、価格や取引方法にも一定の統制を設ける。"],
[5,"一部の部門に資源が集中する一方、別の部門では資源不足が深刻になっている。どちらを優先するか。","各部門が保有する資源を、自主的に管理することを尊重する。","組織全体の必要性に基づき、資源を再配分する。"],
[6,"組織全体に影響する重要な方針を決める際、どの範囲のメンバーに参加資格を認めるか。","一定の役職や専門資格を持つメンバーに限定する。","原則として、すべてのメンバーに参加資格を認める。"],
[6,"地方支部の代表者を選ぶ際、どちらを支持するか。","経験や役職に基づいて選ばれた者だけに、選出への参加を認める。","支部のメンバー全体に、代表者の選出への参加資格を認める。"],
[6,"組織の基本規則を改定する際、どちらを支持するか。","上層部や専門委員会のメンバーに、参加者を限定する。","一般のメンバーにも、広く参加資格を認める。"],
[7,"組織全体に影響する重要事項を決定する際、どちらを重視するか。","選出された代表者や専門機関に判断を委ねる。","メンバー全体の意思を直接確認して決定する。"],
[7,"緊急時に重要な方針変更が必要になった。どちらを支持するか。","代表者や責任者が迅速に決定できる仕組みを優先する。","時間がかかっても、メンバーの意思を直接確認して決定する。"],
[8,"最高責任者が長期間にわたって組織を運営している。どちらを支持するか。","運営の継続性を重視し、最高責任者の交代を限定する。","任期や定期的な選任制度を設け、最高責任者が交代する機会を確保する。"],
[8,"最高責任者の判断に重大な問題があると疑われた。どちらを支持するか。","責任者の判断を尊重し、交代や介入は例外的な場合に限る。","独立した監督機関が判断を検証し、必要に応じて責任者を交代させられるようにする。"],
[9,"組織全体の制度を大幅に変更する必要が生じた。どちらを支持するか。","小さな変更を段階的に積み重ねていく。","複数の制度を同時に変更し、短期間で改革を進める。"],
[9,"新しい制度を導入する際、どちらを重視するか。","一部の部門で試験的に導入し、効果を確認してから対象を広げる。","組織全体で一斉に導入し、早期の制度統一を目指す。"],
[10,"組織内で複数のグループが異なる方針を主張し、対立が続いている。どちらを優先するか。","異なる立場のグループが組織内で共存できるようにし、合意できる範囲で協力する。","正式な決定手続きで方針を確定し、組織全体の方針統一を図る。"],
[10,"組織の正式な決定に反対するグループが、決定後も独自の主張や政治活動を続けている。どちらを支持するか。","正式な決定に反対する活動も、組織内の正当な意見表明として認める。","組織の方針を実行するため、正式な決定に反する組織的な活動を制限する。"],
[11,"一部のメンバーが組織の規則に繰り返し違反している。どちらを支持するか。","処分は必要最小限にとどめ、本人の事情や権利を重視する。","組織の秩序を維持するため、厳格な処分を積極的に適用する。"],
[11,"組織の活動を妨害する行為が発生した。どちらを支持するか。","強制的な対応は必要最小限にとどめ、交渉や調停による解決を優先する。","組織の活動を守るため、必要な範囲で強制的な措置を積極的に用いる。"],
[12,"地方支部ごとに事情が異なり、中央本部の統一方針では対応が難しくなっている。どちらを支持するか。","各地方支部に、幅広い独自の決定権を認める。","中央本部が統一的に方針を決定する。"],
[12,"複数の部門にまたがる問題が発生した。どちらの運営方式を支持するか。","各部門がそれぞれの判断で対応し、必要に応じて相互に調整する。","中央本部が各部門の対応を一元的に調整・指示する。"],
[13,"各地方支部が独自に情報を管理しているため、組織全体の状況を把握しにくくなっている。どちらを支持するか。","情報管理は各支部に委ね、中央本部への報告は必要な範囲に限定する。","各支部の情報を中央本部に集約し、一元的に管理する。"],
[13,"組織全体の人員・資金・活動状況を把握する必要がある。どちらを支持するか。","各部門が必要な情報を管理し、中央本部は概要のみを把握する。","組織全体の情報を定期的に中央本部へ報告させる。"],
[14,"外部組織が自組織の活動を妨げている。どちらを優先するか。","交渉や協力関係の構築を優先する。","組織が持つ資源や実力を活用し、相手に圧力をかける。"],
[14,"外部組織との対立が深まり、交渉だけでは自組織の安全や利益を守れない可能性が生じている。どちらを支持するか。","実力行使をできる限り避け、交渉による解決を優先する。","自組織の安全や利益を守るため、必要に応じて強制力を伴う実力行使を認める。"],
[15,"組織を取り巻く環境が大きく変化した。どちらを支持するか。","従来の協力関係や方針を基本的に維持する。","新しい環境に合わせて、協力関係や方針を積極的に変更する。"],
[15,"以前は協力関係にあったグループが、現在では異なる利害を持つようになった。どちらを支持するか。","過去の協力関係を重視し、従来の関係を維持する。","現在の利害に応じて、協力する相手を見直す。"],
[16,"組織の基本理念を維持すると、短期的には不利益が生じることが分かった。どちらを支持するか。","基本理念を見直し、状況に合わせて変更する。","短期的な不利益を受け入れても、基本理念を維持する。"],
[16,"組織の基本方針に対して、周囲から強い批判が寄せられている。どちらを支持するか。","批判や環境の変化を踏まえ、基本理念を再検討する。","外部からの批判や圧力にかかわらず、基本理念を維持する。"],
[17,"組織内で新しい方針を実現したい場合、どちらの方法を重視するか。","個人的な人脈や非公式な交渉を通じて、影響力を形成する。","正式な役職や制度上の権限を通じて、影響力を形成する。"],
[17,"組織内で自分の政治的な主張を広めたい場合、どちらの方法を重視するか。","限られた関係者との個別の交渉や協議を重視する。","公開の場で主張を発信し、幅広いメンバーから支持を得ることを重視する。"],
[18,"あなたが組織の責任者となり、組織の資金や人員を活用できる立場になった場合、自身の地位や影響力を維持するために、それらをどの程度活用するか。","自身の地位や影響力の維持には活用せず、組織全体の目的に沿って使用する。","組織運営に支障のない範囲であれば、自身の地位や影響力の維持にも活用する。"],
[18,"あなたが組織の責任者となり、資金や役職の配分を決定できる立場になった場合、自身を支持するメンバーとの関係をどの程度考慮するか。","個人的な支持関係とは切り離し、共通の基準や組織全体の必要性に基づいて配分する。","組織運営への協力関係を重視し、自身を支持するメンバーを優先することもある。"]
];
const PEOPLE = [
["ルイ16世","旧制度下のフランス国王。改革と王権の維持のはざまで革命に直面しました。"],
["ロベスピエール","ジャコバン派を代表する政治家。共和政と革命理念を掲げ、公安委員会で中心的な役割を担いました。"],
["ダントン","革命期の政治家。共和国の防衛に関わり、後には政治的対立の緩和を求めました。"],
["サン＝ジュスト","国民公会議員・革命政府の政治家。共和主義の理念と厳格な政治姿勢で知られます。"],
["ラファイエット","アメリカ独立戦争にも参加した将軍。立憲主義と自由の理念を重視しました。"],
["カルノー","革命政府の戦争遂行を支えた政治家・技術者。軍事組織と動員に手腕を発揮しました。"],
["エベール","急進的な革命派ジャーナリスト。民衆への呼びかけと強硬な革命的言説で知られます。"],
["フーシェ","革命から帝政期まで活動した政治家。警察行政と政治的適応で知られます。"],
["タレーラン","革命・帝政・王政復古期を通じて活動した外交官。交渉と政治的適応で影響力を持ちました。"],
["バラス","総裁政府の有力政治家。政権運営や人的ネットワークを背景に政治的影響力を持ちました。"],
["シエイエス","第三身分と国民主権を論じた政治思想家。新しい政治制度の設計に関わりました。"],
["ミラボー","革命初期の政治家・雄弁家。改革と立憲君主制の両立を模索しました。"],
["オランプ・ド・グージュ","女性の権利を主張した劇作家・思想家。『女性および女性市民の権利宣言』で知られます。"],
["カミーユ・デムーラン","革命期のジャーナリスト。共和派として活動し、後に寛容と対立緩和を訴えました。"],
["ナポレオン","軍人から皇帝となった統治者。行政・法制度を再編し、対外的な軍事拡大を進めました。"],
["ロラン夫人","革命期の政治活動家。ジロンド派周辺で人的交流と文筆を通して政治的影響力を持ちました。"],
["ルイ18世","王政復古期の国王。憲章に基づく王政の再建を進めました。"],
["シャルル10世","王政復古期の国王。伝統的秩序と王権の維持を重視しました。"]
];
// Historical model matrix: rows are axes 1-19, columns are PEOPLE 1-18.
const SCORE_ROWS = [
[-2,2,1,2,1,1,2,1,1,1,2,1,1,2,1,1,-2,-2],
[-2,2,2,2,1,2,2,0,1,1,2,1,1,2,-1,2,-2,-2],
[1,2,-1,2,-2,2,2,2,-1,2,1,-1,-2,-2,2,-1,1,2],
[-2,2,1,2,1,1,2,0,0,1,2,1,2,1,0,1,-1,-2],
[0,2,2,2,1,2,1,2,2,2,2,2,1,2,2,1,0,0],
[-1,1,0,2,-1,1,2,0,-1,0,-1,-1,0,0,0,-1,-1,-1],
[-2,2,2,1,1,1,2,-1,1,0,0,1,2,2,-1,0,-2,-2],
[-1,2,0,0,-2,-2,2,-2,-2,-2,-2,-2,0,1,-2,-2,-2,-2],
[-2,1,0,1,2,2,1,0,1,0,1,0,2,1,-2,2,-1,-2],
[-2,1,1,2,-1,1,2,1,-1,1,2,-1,1,1,1,-1,-2,-2],
[0,2,0,2,-1,0,2,2,-2,2,0,-2,-2,-2,2,-1,-1,2],
[0,2,1,2,0,1,2,2,-1,2,0,0,-2,-2,2,-1,1,2],
[1,1,1,2,0,2,0,2,0,2,2,1,0,0,2,0,1,1],
[0,1,0,2,0,2,0,2,0,1,0,0,0,-1,2,0,1,1],
[1,0,2,1,1,2,2,1,-1,1,0,1,-2,1,2,1,1,1],
[1,-1,2,1,1,1,2,2,-1,1,0,1,1,2,1,1,1,-1],
[1,2,-1,-1,2,2,1,-2,2,0,2,-1,2,1,1,2,1,2],
[1,2,2,2,2,2,2,2,1,-1,0,2,2,2,2,-2,1,1],
[0,-2,1,-1,0,-1,0,1,2,1,0,2,0,0,1,0,1,1]
];
const personVectors = PEOPLE.map((_,j)=>SCORE_ROWS.map(row=>row[j]));
const $=id=>document.getElementById(id);
let answers=Array(45).fill(null);
try{const saved=JSON.parse(sessionStorage.getItem("fr-answer-v1")||"null");if(Array.isArray(saved)&&saved.length===45){answers=saved.map(v=>[-2,-1,0,1,2].includes(v)?v:null)}}catch(_error){}
let cursor=0;
let lastResult=null;
function showPage(page){document.querySelectorAll(".screen").forEach(e=>e.classList.toggle("active",e.id===page));window.scrollTo(0,0)}
function renderQuestion(){
const q=QUESTIONS[cursor];$("progress-label").textContent=`QUESTION ${String(cursor+1).padStart(2,"0")} / 45`;
$("answered-label").textContent=`回答済み ${answers.filter(a=>a!==null).length} / 45`;
$("progress-fill").style.width=((cursor+1)/45*100)+"%";
$("question-text").textContent=q[1];
$("statement-a").textContent=q[2];
$("statement-b").textContent=q[3];
const container=$("options");container.replaceChildren();
const opts=[[-2,"Aに強く近い"],[-1,"Aにやや近い"],[0,"どちらともいえない"],[1,"Bにやや近い"],[2,"Bに強く近い"]];
for(const [value,label] of opts){
const button=document.createElement("button");button.type="button";button.className="option"+(answers[cursor]===value?" selected":"");button.setAttribute("aria-pressed",answers[cursor]===value?"true":"false");
const mark=document.createElement("span");mark.className="option-mark";mark.textContent=answers[cursor]===value?"✓":"";
const name=document.createElement("span");name.className="option-name";name.textContent=label;
button.append(mark,name);button.addEventListener("click",()=>{answers[cursor]=value;try{sessionStorage.setItem("fr-answer-v1",JSON.stringify(answers))}catch(_){}renderQuestion()});container.append(button)
}
$("previous").disabled=cursor===0;$("next").disabled=answers[cursor]===null;$("next").textContent=cursor===44?"結果を見る →":"次の質問 →";
}
function axisScores(){return AXES.map((_,axis)=>{const matching=answers.filter((_,i)=>QUESTIONS[i][0]===axis);return matching.reduce((sum,value)=>sum+value,0)/matching.length})}
function magnitude(v){return Math.hypot(...v)}
function distance(x,p,lambda=0.25){const xn=magnitude(x),pn=magnitude(p);if(xn<1e-12||pn<1e-12)return Infinity;let dot=0;for(let i=0;i<x.length;i++)dot+=x[i]*p[i];return 1-dot/(xn*pn)+lambda*Math.log(xn/pn)**2}
function rankings(x,lambda=.25,omit=-1){return personVectors.map((p,i)=>({i,d:distance(omit<0?x:x.filter((_,j)=>j!==omit),omit<0?p:p.filter((_,j)=>j!==omit),lambda)})).sort((a,b)=>a.d-b.d||a.i-b.i)}
function signed(v){return (v>0?"+":"")+v.toFixed(2)}
function fixed(v){return Number.isFinite(v)?v.toFixed(4):"判定不能"}
function renderRanks(target,entries,max,min){const parent=$(target);parent.replaceChildren();entries.forEach(({i,d},idx)=>{
const line=document.createElement("div");line.className="rank"+(entries[0].rankBase===1&&idx===0?" first":"");const order=document.createElement("span");order.className="no";order.textContent=String(entries[0].rankBase+idx).padStart(2,"0");const name=document.createElement("span");name.className="name";name.textContent=PEOPLE[i][0];const track=document.createElement("div");track.className="rank-track";const bar=document.createElement("div");bar.className="rank-bar";bar.style.width=(max===min?100:Math.max(4,100-(d-min)/(max-min)*90)).toFixed(1)+"%";track.append(bar);const number=document.createElement("span");number.className="number";number.textContent=fixed(d);line.append(order,name,track,number);parent.append(line)})}
function makeAxisGroups(x){const parent=$("axis-groups");parent.replaceChildren();for(const [label,start,end] of GROUPS){const details=document.createElement("details");details.className="fold";if(start===0)details.open=true;const summary=document.createElement("summary");summary.textContent=label;details.append(summary);const content=document.createElement("div");content.className="fold-content";for(let i=start;i<end;i++){
const block=document.createElement("div");block.className="axis";const header=document.createElement("div");header.className="axis-header";const title=document.createElement("span");title.textContent=String(i+1).padStart(2,"0")+"  "+AXES[i][0];const value=document.createElement("span");value.className="axis-value";value.textContent=signed(x[i]);header.append(title,value);const band=document.createElement("div");band.className="bipolar";const needle=document.createElement("div");needle.className="needle";needle.style.left=(50+25*x[i])+"%";band.append(needle);const ends=document.createElement("div");ends.className="ends";for(const [side,text] of [["−",AXES[i][1]],["＋",AXES[i][2]]]){const e=document.createElement("span");e.textContent=side+" "+text;ends.append(e)}block.append(header,band,ends);content.append(block)}details.append(content);parent.append(details)}}
function avg(x,indices){return indices.reduce((sum,i)=>sum+x[i],0)/indices.length}
function phrase(val,low,mid,high){return val<-.35?low:val>.35?high:mid}
function evaluationTexts(x){return [
["制度・政治体制への考え方",phrase(avg(x,[0,1,3,6,8]),"既存制度や継承された権威の安定性を比較的重視します。","制度の継続性と改革の必要性を両立して考える傾向があります。","組織の改革、参加の拡大、メンバーの意思による正統性を比較的重視します。")],
["統治・行政への考え方",phrase(avg(x,[2,5,12,13]),"個人・部門の裁量や情報管理の分散を比較的重視します。","組織の統一性と各部門の裁量の両方を考慮します。","組織の統一性、行政権限や情報の中央集約を比較的重視します。")],
["外交・政治的対立への考え方",phrase(avg(x,[10,11,14]),"対立する相手との妥協・共存、交渉による解決を重視する傾向があります。","対立の調整と強制的な対応を状況に応じて考える傾向があります。","対立時の方針統一や強制力を伴う対応を比較的認める傾向があります。")],
["権力と個人の関係",phrase(avg(x,[8,16,17]),"政治的影響力には継続性や非公式の関係も意味があると捉える傾向があります。","公的な制度・個人的な関係・理念の一貫性をバランスよく捉える傾向があります。","公的制度を通じた影響力形成や理念の一貫性を比較的重視します。")+" 公的権限の私的利用については「"+(x[18]<-.33?AXES[18][1]:x[18]>.33?AXES[18][2]:"抑制と容認の中間")+"」寄りです。"]
]}
function renderEvaluation(x){const parent=$("evaluation");parent.replaceChildren();for(const [title,body] of evaluationTexts(x)){const card=document.createElement("div");card.className="eval-card";const heading=document.createElement("h3");heading.textContent=title;const paragraph=document.createElement("p");paragraph.textContent=body;card.append(heading,paragraph);parent.append(card)}}
function renderComparison(x,first){const p=personVectors[first.i];$("comparison-heading").textContent="あなたと"+PEOPLE[first.i][0]+"の比較";$("comparison-intro").textContent=PEOPLE[first.i][1];
const comparisons=x.map((v,i)=>({i,user:v,person:p[i],gap:Math.abs(v-p[i])})).sort((a,b)=>a.gap-b.gap||a.i-b.i);
// Describe agreement/disagreement in ordinary language, with no numerical scores in these paragraphs.
const commonText=o=>{
  const [axis,minus,plus]=AXES[o.i];
  if(Math.abs(o.user)<.4 && Math.abs(o.person)<.4)
    return `「${axis}」では、双方とも一方の考え方に大きく偏らない傾向が見られます。`;
  if(o.user>=0 && o.person>=0)
    return `「${axis}」では、双方とも「${plus}」という考え方を比較的重視しています。`;
  if(o.user<=0 && o.person<=0)
    return `「${axis}」では、双方とも「${minus}」という考え方を比較的重視しています。`;
  return `「${axis}」では、双方とも対立する二つの考え方の中間に近い立場です。`;
};
const differenceText=o=>{
  const [axis,minus,plus]=AXES[o.i];
  const direction=v=>v>.35?`「${plus}」`:v<-.35?`「${minus}」`:'両者の中間的な立場';
  if(Math.sign(o.user)!==Math.sign(o.person) && Math.abs(o.user)>.35 && Math.abs(o.person)>.35)
    return `「${axis}」では、あなたは${direction(o.user)}を重視する一方、この人物のモデルは${direction(o.person)}を重視しており、方向性が異なります。`;
  if(Math.abs(o.user-o.person)<.35)
    return `「${axis}」では、おおむね似た考え方ですが、重視する程度にわずかな違いがあります。`;
  if(Math.abs(o.user)>.35 && Math.abs(o.person)>.35 && Math.sign(o.user)===Math.sign(o.person))
    return `「${axis}」では、双方とも${direction(o.user)}寄りですが、${Math.abs(o.user)>Math.abs(o.person)?'あなたの方がこの考え方を強く重視します':'この人物のモデルの方がこの考え方を強く重視します'}。`;
  return `「${axis}」では、あなたは${direction(o.user)}を重視する傾向があり、この人物のモデルは${direction(o.person)}に近い傾向があります。`;
};
$("shared").textContent=comparisons.slice(0,3).map(commonText).join(" ");
$("different").textContent=[...comparisons].sort((a,b)=>b.gap-a.gap||a.i-b.i).slice(0,3).map(differenceText).join(" ");}
function renderQuality(x,ranked){const first=ranked[0],second=ranked[1];let preserved=0,valid=0;for(let i=0;i<19;i++){const changed=rankings(x,.25,i);if(Number.isFinite(changed[0].d)){valid++;if(changed[0].i===first.i)preserved++}}const cases=[0,.125,.25,.5].map(lambda=>{const result=rankings(x,lambda)[0];return `λ=${lambda}：${PEOPLE[result.i][0]}（${fixed(result.d)}）`});const m=$("quality-metrics");m.replaceChildren();for(const [number,label] of [[fixed(first.d),"1位の距離²"],[fixed(second.d-first.d),"1位と2位の距離差"],[`${preserved} / ${valid}`,"1軸除外後の1位維持"]]){const card=document.createElement("div");card.className="metric";const strong=document.createElement("b");strong.textContent=number;const desc=document.createElement("span");desc.textContent=label;card.append(strong,desc);m.append(card)}
$("quality-explanation").textContent=`距離の安定性：19軸のうち1軸ずつ除いて再計算した結果、${valid}回中${preserved}回、1位は変わりませんでした。感度分析：${cases.join(" ／ ")}。λは回答者と人物のスコア強度差の重みで、正式設定は0.25です。`}
function renderResult(){const x=axisScores();const ranked=rankings(x);if(!Number.isFinite(ranked[0].d)){alert("すべての軸の平均が0になったため、距離を定義できません。いくつかの回答を変更してください。");return false}lastResult={x,ranked};const first=ranked[0];$("person-name").textContent=PEOPLE[first.i][0];$("person-blurb").textContent=PEOPLE[first.i][1];const min=ranked[0].d,max=ranked[ranked.length-1].d;renderRanks("top-five",ranked.slice(0,5).map(o=>({...o,rankBase:1})),max,min);renderRanks("other-thirteen",ranked.slice(5).map(o=>({...o,rankBase:6})),max,min);makeAxisGroups(x);renderEvaluation(x);renderComparison(x,first);renderQuality(x,ranked);showPage("result");return true}
$("start").addEventListener("click",()=>{cursor=answers.findIndex(v=>v===null);if(cursor<0)cursor=0;renderQuestion();showPage("quiz")});
$("previous").addEventListener("click",()=>{if(cursor>0){cursor--;renderQuestion()}});
$("next").addEventListener("click",()=>{if(answers[cursor]===null)return;if(cursor<44){cursor++;renderQuestion();window.scrollTo(0,0)}else if(answers.every(v=>v!==null))renderResult()});
$("restart").addEventListener("click",()=>{answers.fill(null);try{sessionStorage.removeItem("fr-answer-v1")}catch(_){}cursor=0;renderQuestion();showPage("quiz")});
$("copy").addEventListener("click",async()=>{if(!lastResult)return;const first=lastResult.ranked[0];const text=`あなたをフランス革命期の人物に例えると：${PEOPLE[first.i][0]}\n距離²：${fixed(first.d)}\n${location.href}`;try{await navigator.clipboard.writeText(text);$("copy").textContent="コピーしました ✓"}catch(_){window.prompt("結果をコピーしてください",text)}});
$("print").addEventListener("click",()=>window.print());
renderQuestion();
