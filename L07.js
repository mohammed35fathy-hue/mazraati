 
(function(){
"use strict";
if(window.MZP1CAP)return;window.MZP1CAP=1;
try{
var CSS="figure.ph-fig figcaption.ph-long{display:-webkit-box!important;-webkit-line-clamp:3!important;-webkit-box-orient:vertical!important;overflow:hidden!important;cursor:pointer}figure.ph-fig.cap-open figcaption.ph-long{display:block!important;-webkit-line-clamp:unset!important;overflow:visible!important}.ph-more{display:block;font-size:11px;color:#2b6;margin-top:2px;font-weight:600;cursor:pointer}";
var st=document.createElement("style");st.id="mzp1cap";st.textContent=CSS;document.head.appendChild(st);
function deco(){
 var figs=document.querySelectorAll("figure.ph-fig");var n=0;
 for(var i=0;i<figs.length;i++){
  var f=figs[i];if(f.getAttribute("data-cap"))continue;var c=f.querySelector("figcaption");
  if(!c)continue;f.setAttribute("data-cap","1");
  if((c.textContent||"").length<160)continue;
  if(c.className.indexOf("ph-long")<0)c.className=(c.className?c.className+" ":"")+"ph-long";
  if(!f.querySelector(".ph-more")){var s=document.createElement("span");s.className="ph-more";s.textContent="المزيد ‹";c.parentNode.insertBefore(s,c.nextSibling);}
  n++;
 }
 return n;
}
document.addEventListener("click",function(e){
 var t=e.target;if(!t||!t.closest)return;
 if(t.closest("a"))return;
 var hit=t.closest(".ph-more")||t.closest("figure.ph-fig figcaption.ph-long");
 if(!hit)return;
 var fig=hit.closest("figure.ph-fig");if(!fig)return;
 e.preventDefault();e.stopPropagation();
 var open=fig.classList.toggle("cap-open");
 var hint=fig.querySelector(".ph-more");if(hint)hint.textContent=open?"أقل ‹":"المزيد ‹";
},true);
var tm=null;
function soon(){if(tm)clearTimeout(tm);tm=setTimeout(deco,250);}
function boot(){deco();try{var mo=new MutationObserver(soon);mo.observe(document.body,{childList:true,subtree:true});}catch(e){}}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot();
setTimeout(deco,1200);setTimeout(deco,3500);
}catch(e){}
})();

;

 
(function(){
"use strict";
if(window.P2)return;
var NF='<span class="nf">غير متوفر</span>';
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
var CSS=[
".p2box{border:1px solid var(--line,#dde);border-radius:10px;padding:8px 10px;margin:8px 0;background:var(--surf,#fff)}",
".p2box h4{margin:0 0 6px;font-size:13.5px}",
".p2chips{display:flex;flex-wrap:wrap;gap:6px}",
".p2chips button{min-height:38px;padding:4px 11px;border-radius:9px;border:1px solid var(--line,#ccd);background:transparent;color:inherit;font:inherit;font-size:12.5px}",
".p2chips button[aria-pressed=true]{background:#1f5a3f;color:#fff;border-color:#1f5a3f}",
".p2band{display:inline-block;font-size:12px;padding:2px 9px;border-radius:8px;background:var(--warn);color:var(--ink);font-weight:700}",
".p2b3{background:#e6f4ea;color:#1e6b34}.p2b2{background:#e8f1fb;color:#1b4f80}.p2b1{background:var(--warn);color:var(--ink)}.p2b0{background:#fdecec;color:#8f2222}",
".p2uncal{font-size:11.5px;color:var(--ink);background:var(--warn);border:1px dashed var(--line);border-radius:8px;padding:5px 8px;margin-top:6px;line-height:1.65}",
".p2sect{font-size:12.5px;font-weight:700;margin:8px 0 4px;color:#2e5d34}",
".p2li{font-size:12.5px;line-height:1.75}",
".p2src{font-size:11px;color:#666;line-height:1.6;word-break:break-word}",
".p2src a{color:#2e5d34}"
].join("");
var st0=document.createElement("style");st0.id="p2-css";st0.textContent=CSS;document.head.appendChild(st0);

 
var part="";
var PARTS=["أوراق","ثمار","ساق وأفرع","جذور"];
var PARTKEY={"أوراق":"leaf","ثمار":"fruit","ساق وأفرع":"stem","جذور":"root"};
function cfBand(cf){
  if(!isFinite(cf)||cf<=0)return {t:"لم تُذكر درجة توافق",c:"p2b0"};
  if(cf>=80)return {t:"توافق عالٍ في وصف الحالة",c:"p2b3"};
  if(cf>=60)return {t:"توافق متوسط",c:"p2b2"};
  if(cf>=40)return {t:"توافق منخفض",c:"p2b1"};
  return {t:"توافق ضعيف",c:"p2b0"};
}
function bandHTML(cf){
  var b=cfBand(cf);
  return '<div style="margin-top:6px"><span class="p2band '+b.c+'">'+esc(b.t)+'</span>'+
  '<div class="p2uncal">التقدير جاي من خدمة تحليل الصورة، <b>غير معاير</b>، ومفيش قياس دقة معلن وراه. ما يتقريش كنسبة احتمال إصابة، ولا كتأكيد إن المرض موجود.</div></div>';
}
function cardFor(issue,crop){
  try{
    if(!issue)return null;
    var src=(crop?DATA.filter(function(c){return c.n===crop}):[]);
    if(!src.length)src=DATA;
    for(var i=0;i<src.length;i++){
      var x=src[i].d.find(function(d){return d.n===issue});
      if(x)return {x:x,c:src[i].n};
    }
    for(var j=0;j<DATA.length;j++){
      var y=DATA[j].d.find(function(d){return d.n===issue});
      if(y)return {x:y,c:DATA[j].n};
    }
    return null;
  }catch(e){return null}
}
function diffBlock(j){
  var f=cardFor(j&&j.detectedIssue,(j&&j.crop)||(typeof st!=="undefined"?st.dxc:""));
  var h='<div class="p2box"><h4>التفريق والتأكيد</h4>';
  if(!f){
    h+='<div class="p2li">'+NF+': مفيش بطاقة مطابقة في الدليل للنتيجة دي، فمش هنضيف تفريق ولا فحوص من عندنا.</div></div>';
    return h;
  }
  var m=(window.MZP1&&window.MZP1.norm)?window.MZP1.norm(f.x):null;
  var sim=m?(m.sim||[]).join(" "):"";
  var tests=[];
  try{(f.x.f||[]).forEach(function(p){var t=String(p[1]||"");if(/فحص|تحليل|معمل|اختبار|عينة|مزرعة/.test(t))tests.push(t)})}catch(e){}
  h+='<div class="p2sect">الفرق عن الأمراض المشابهة</div><div class="p2li">'+(sim?esc(sim):NF+' — البطاقة مش فيها حقل «الأمراض المشابهة وكيفية التفريق».')+'</div>';
  h+='<div class="p2sect">فحوص للتأكيد</div><div class="p2li">'+(tests.length?esc(tests.slice(0,2).join(" ")):NF+' — مفيش سطر فحص موثّق في البطاقة، ومش هنخترع واحد.')+'</div>';
  h+='<div class="p2src">من بطاقة: '+esc(f.c)+' — '+esc(f.x.n)+'</div></div>';
  return h;
}
var _dxApi=dxApiView;
dxApiView=function(j){
  var h=_dxApi.apply(null,arguments);
  try{
    var cf=Number(j&&j.confidenceLevel);
    h=h.replace(/<span class="pct">[^<]{0,16}<\/span>/g,"");
    h=h.replace(/<div class="bar"><i style="width:[^"]{0,16}"><\/i><\/div>/g,"");
    h=h.replace(/<p class="note" style="margin:2px 0 0">درجة الثقة في التشخيص<\/p>/g,"");
    h=h.replace(/(<div class="sec d"><b>الجرعة<\/b>)[\s\S]{0,240}?(<\/div>)/g,'$1<span class="nf">لا تُعرض جرعة من تحليل صورة</span>$2');
    h=h.replace(/(<h3 style="font-size:19px;margin:2px 0 0">[\s\S]{0,300}?<\/h3>)/,function(mm){return mm+bandHTML(cf)});
    if(h.indexOf("p2band")<0)h=bandHTML(cf)+h;
    if(h.indexOf('class="p2box"')<0)h+=diffBlock(j);
    return h;
  }catch(e){return h}
};
var _dxText=dxText;
dxText=function(fb){
  _dxText.apply(null,arguments);
  try{
    var key=PARTKEY[part];if(!key)return;
    var r=st.dxr;if(!r||!r.list||!r.list.length)return;
    var M=window.MZP1&&window.MZP1.norm;if(!M)return;
    var hit=function(a){try{var m=M(a.x);return !!(m[key]&&m[key].length)}catch(e){return false}};
    var yes=r.list.filter(hit),no=r.list.filter(function(a){return !hit(a)});
    r.list=yes.concat(no);r.top=r.list[0]||r.top;r.part=part;r.partHits=yes.length;
    if(typeof render==="function")render();
  }catch(e){}
};
var _card=card;
card=function(x,crop,m){
  var h=_card.apply(null,arguments);
  try{
    if(m==null)return h;
    h=h.replace(/<div class="bar"><i style="width:[^"]{0,16}"><\/i><\/div>/g,"");
    var t=Number(m)>=60?"تشابه قوي في الكلمات":Number(m)>=35?"تشابه متوسط في الكلمات":"تشابه ضعيف في الكلمات";
    h=h.replace(/(<div class="tt">[\s\S]{0,400}?<\/div>)/,function(mm){return mm+'<div class="p2src">'+t+' — درجة كلمات، غير معايرة، ومش احتمال إصابة</div>'});
    return h;
  }catch(e){return h}
};
function partPanel(){
  if(typeof tab==="undefined"||tab!=="dx")return;
  var a=document.getElementById("app");if(!a)return;
  if(a.querySelector("#p2-part"))return;
  var box=document.createElement("div");box.className="p2box";box.id="p2-part";
  box.innerHTML='<h4>الجزء المصاب (لترتيب الاحتمالات)</h4><div class="p2chips">'+
    PARTS.map(function(p){return '<button type="button" aria-pressed="'+(part===p)+'" onclick="P2.partSet(\''+p+'\')">'+p+'</button>'}).join("")+
    '</div><div class="p2li" style="margin-top:6px">'+(part?'الجزء المحدد: <b>'+esc(part)+'</b> — الاحتمالات اللي عندها حقل موثّق للجزء ده بتتقدم، والباقي بيفضل ظاهر.':'اختياري. مش بيغيّر النتيجة، بيرتّبها بس.'+'</div>');
  var anchor=a.querySelector(".p1dxb");
  if(anchor&&anchor.parentNode)anchor.parentNode.insertBefore(box,anchor.nextSibling);
  else a.insertBefore(box,a.firstChild);
}
window.P2={partSet:function(k){part=(part===k?"":k);if(typeof render==="function")render()},part:function(){return part}};

 
var SRC_FAO56='<a href="https://www.fao.org/4/x0490e/x0490e0b.htm" target="_blank" rel="noopener">FAO-56، الفصل 6، معادلة 58</a>';
var SRC_FAO29='<a href="https://www.fao.org/4/t0234e/T0234E03.htm" target="_blank" rel="noopener">FAO-29، 2.4.2، معادلة 9 (Rhoades 1974)</a>';
var SRC_PSU='<a href="https://extension.psu.edu/how-much-phosphorus-and-potassium-are-really-in-your-fertilizer" target="_blank" rel="noopener">Penn State Extension</a>';
var SRC_PURDUE='<a href="https://vegcropshotline.org/article/fertilizer-compatibility/" target="_blank" rel="noopener">Purdue Vegetable Crops Hotline</a>';
var SRC_HAIFA='<a href="https://www.haifa-group.com/haifa-blog/interaction-among-fertilizers-compatibility" target="_blank" rel="noopener">Haifa Group</a>';

var F2=["يوريا (46% نيتروجين)","نترات نشادر (33.5% نيتروجين)","سلفات نشادر (21% نيتروجين)","نترات كالسيوم (15.5% نيتروجين)","نترات كالسيوم (19.4% كالسيوم)","سوبر فوسفات ثلاثي (46% P2O5)","سوبر فوسفات أحادي (15.5% P2O5)","DAP (46% P2O5)","MAP (52% P2O5)","فوسفات أحادي البوتاسيوم MKP (52% P2O5)","سلفات بوتاسيوم (50% K2O)","كلوريد بوتاسيوم (60% K2O)","نترات بوتاسيوم (44% K2O)","سلفات ماغنسيوم إبسوم (9.6% ماغنسيوم)","كبريتات زنك أحادية الماء (35% زنك)"];
function fkind(n){
  var s=String(n||"");
  if(/كالسيوم/.test(s))return "ca";
  if(/فوسفات/.test(s))return "ph";
  if(/سلفات|كبريتات/.test(s))return "so";
  if(/ماغنسيوم/.test(s))return "mg";
  return "other";
}
var P2CALCS=[
{id:"p2etc",n:"احتياج مياه الري (ETc)",t:"من ETo ومعامل المحصول Kc إلى عمق الماء وحجمه اليومي والأسبوعي للفدان.",f:[
{k:"eto",l:"البخر-نتح المرجعي ETo",u:"مم/يوم",d:5},{k:"kc",l:"معامل المحصول Kc",u:"بلا وحدة",d:1},
{k:"a",l:"المساحة",u:"فدان",d:1},{k:"ef",l:"كفاءة نظام الري",u:"%",d:85}],
o:v=>{var etc=v.kc*v.eto,net=etc*4.2*v.a,gr=v.ef>0?net/(v.ef/100):0;return[["الاستهلاك المائي ETc",etc,"مم/يوم"],["صافي الماء المطلوب",net,"م³/يوم"],["إجمالي الماء المطلوب (بعد كفاءة الري)",gr,"م³/يوم"],["إجمالي أسبوعي",gr*7,"م³/أسبوع"]]},
nt:["المعادلة: ETc = Kc × ETo — "+SRC_FAO56+".",
"الوحدة: ETo وETc بالمليمتر/يوم، والتحويل: 1 مم ماء على فدان واحد = 4.2 م³ (فدان = 4200 م²).",
"الإجمالي = الصافي ÷ (كفاءة الري ÷ 100). 85% قيمة افتراضية شائعة للتنقيط، وعدّلها حسب نظامك.",
"التطبيق مش بيحمل قيم Kc موثقة لكل محصول ومرحلة، فمش بيقترحها: خُد Kc من جدول المحصول/المرحلة في مصدرك.",
"النتيجة تقدير مائي، مش قياس رطوبة تربة ولا جدول ري جاهز."]},

{id:"p2sal",n:"تقييم ملوحة مياه الري",t:"احسب نسبة الغسيل المطلوبة LR من ملوحة الماء وتحمّل المحصول للملوحة.",f:[
{k:"ecw",l:"ملوحة مياه الري ECw",u:"dS/m",d:1.2},{k:"ece",l:"ملوحة التربة المسموحة للمحصول ECe",u:"dS/m",d:1.7}],
o:v=>{var den=5*v.ece-v.ecw,lr=den>0?v.ecw/den:0,extra=lr<1?100*lr/(1-lr):0;
var cls=v.ece<1.3?"حساس":v.ece<3?"حساس إلى حد ما":v.ece<6?"متوسط التحمل":v.ece<10?"متحمل":"غير مناسب لمعظم المحاصيل";
return[["نسبة الغسيل المطلوبة LR",lr*100,"% من ماء الري"],["ماء إضافي لكل 100 مم استهلاك",extra,"مم"],["تحمّل المحصول حسب ECe المدخلة",cls,"—"]]},
nt:["المعادلة: LR = ECw ÷ (5 × ECe − ECw) — "+SRC_FAO29+". النتيجة نسبة غسيل دنيا بنظام ري سطحي.",
"المثال في المصدر: ECw = 1.2 وECe = 2.5 dS/m → LR ≈ 10.6%.",
"تصنيف التحمل من جدول FAO-29: حساس أقل من 1.3 dS/m، حساس إلى حد ما 1.3–3.0، متوسط 3.0–6.0، متحمل 6.0–10.0، غير مناسب أعلى من 10.",
"ECe مش قياس جاهز في التطبيق: خُدها من جدول تحمّل المحصول في FAO-29 (جدول 4) أو تحليل تربة. مفيش قيمة افتراضية موثوقة لكل محصول.",
"لو 5×ECe أصغر من أو يساوي ECw، المعادلة مش صالحة والماء غالبًا غير صالح للري بدون غسيل وصرف كافيين."]},

{id:"p2ox",n:"تحويل الأكسيد إلى عنصر",t:"من P₂O₅ وK₂O في التوصية أو السماد إلى الفوسفور والبوتاسيوم الفعليين.",f:[
{k:"p",l:"كمية P₂O₅",u:"كجم",d:46},{k:"k",l:"كمية K₂O",u:"كجم",d:50}],
o:v=>[["الفوسفور الفعلي P",v.p*0.44,"كجم P"],["البوتاسيوم الفعلي K",v.k*0.83,"كجم K"]],
nt:["المعاملات: %P₂O₅ × 0.44 = %P، و%K₂O × 0.83 = %K — "+SRC_PSU+".",
"الوحدة: كجم عنصر فعلي. استخدمها لما مصدرك يكتب التوصية بأكسيد والتطبيق أو تحليلك يكتب بالعنصر.",
"التحويل في الاتجاه العكسي: كجم P × 2.29 = كجم P₂O₅، وكجم K × 1.20 = كجم K₂O (مقلوب المعامل نفسه).",
"المعاملات تحويل حسابي بين صيغتين للتعبير، ومش بتغيّر كمية العنصر اللي النبات بياخدها."]},

{id:"p2conc",n:"تركيز التسميد في شبكة الري",t:"من كمية السماد وحجم الماء إلى تركيز الملجم/لتر وزمن الضخ.",f:[
{k:"kg",l:"كمية السماد",u:"كجم",d:5},{k:"m3",l:"حجم ماء التسميد",u:"م³",d:10},{k:"q",l:"تصريف الشبكة",u:"لتر/ساعة",d:2000}],
o:v=>{var ppm=v.m3>0?v.kg*1000/v.m3:0;return[["التركيز الناتج",ppm,"ملجم/لتر (ppm)"],["التركيز بالجرام لكل 1000 لتر",ppm,"جم/1000 لتر"],["زمن ضخ المحلول",v.q>0?(v.m3*1000/v.q):0,"ساعة"]]},
nt:["المعادلة: التركيز (ملجم/لتر) = كمية السماد (كجم) × 1000 ÷ حجم الماء (م³). لأن 1 كجم في 1 م³ = 1000 ملجم/لتر.",
"الوحدات: ملجم/لتر = ppm = جم/م³. وزمن الضخ = حجم الماء (لتر) ÷ تصريف الشبكة (لتر/ساعة).",
"التطبيق مش بيحمل حدًا أقصى موثّقًا للتركيز لكل سماد ونظام ري، فمش بيحكم إن كان التركيز آمنًا: راجع مصدرك/الملصق وابدأ باختبار جرة.",
"التركيز العالي أو الخلط غير المتوافق بيرسّب ويقصّف النقاطات."]},

{id:"p2comp",n:"توافق خلط الأسمدة والترسيب",t:"هل ينفع خلط السمادين في خزان واحد؟ قاعدة الترسيب + اختبار الجرة.",f:[
{k:"f1",l:"السماد الأول",tx:1,sel:F2,d:"نترات كالسيوم (15.5% نيتروجين)"},
{k:"f2",l:"السماد الثاني",tx:1,sel:F2,d:"سوبر فوسفات ثلاثي (46% P2O5)"}],
o:(v,r)=>{var a=fkind(r.f1),b=fkind(r.f2),out=[];
var pair=function(x,y){return (a===x&&b===y)||(a===y&&b===x)};
if(pair("ca","ph"))out.push(["النتيجة","لا تُخلط — ترسيب فوسفات كالسيوم","—"]);
else if(pair("ca","so"))out.push(["النتيجة","لا تُخلط — ترسيب كبريتات كالسيوم (جبس)","—"]);
else if(pair("ca","mg"))out.push(["النتيجة","لا تُخلط — ترسيب بين الكالسيوم والماغنسيوم","—"]);
else if(pair("ph","mg"))out.push(["النتيجة","لا تُخلط — احتمال ترسيب","—"]);
else out.push(["النتيجة","مفيش تعارض معروف في القاعدة دي — اعمل اختبار جرة قبل الخلط","—"]);
out.push(["الخطوة الواجبة","اختبار جرة بنفس تركيز الحقل","—"]);
return out},
nt:["القاعدة: الكالسيوم مع الفوسفات أو الكبريتات أو الماغنسيوم بيرسّب أملاح غير ذائبة تقفل النقاطات — "+SRC_PURDUE+" و"+SRC_HAIFA+".",
"الحكم هنا على نوع السماد فقط، ومش على كل مستحضر: نفس الاسم التجاري قد يختلف. اختبار الجرة هو المرجع.",
"اختبار الجرة: اخلط نفس النسب بنفس تركيز الحقل في إناء شفاف، واستنى، وشوف ترسيب أو عكارة أو حرارة.",
"لو فيه ترسيب: افصل الضخ (حقن متبادل) أو غيّر السماد، ومتشغّلش الخلطة."]},

{id:"p2nut",n:"احتياجات المحصول السمادية",t:"من المحصول المتوقع ومعامل امتصاص موثّق إلى كجم عنصر للفدان.",f:[
{k:"y",l:"المحصول المتوقع",u:"طن/فدان",d:10},{k:"n",l:"معامل امتصاص النيتروجين",u:"كجم N/طن",d:0},
{k:"p",l:"معامل امتصاص الفوسفور P₂O₅",u:"كجم P₂O₅/طن",d:0},{k:"k",l:"معامل امتصاص البوتاسيوم K₂O",u:"كجم K₂O/طن",d:0}],
o:v=>[["النيتروجين المطلوب",v.y*v.n,"كجم N/فدان"],["الفوسفور المطلوب",v.y*v.p,"كجم P₂O₅/فدان"],["البوتاسيوم المطلوب",v.y*v.k,"كجم K₂O/فدان"]],
nt:["المعادلة: احتياج العنصر (كجم/فدان) = المحصول المتوقع (طن/فدان) × معامل الامتصاص (كجم عنصر/طن محصول).",
"المعاملات مش موجودة في التطبيق ومش هنجيبها بالتخمين: خُدها من تحليل تربة أو توصية موثقة لمحصولك ومنطقتك.",
"المعادلة دي حساب سحب المحصول، ومش بتعوّض تحليل التربة ولا رصيد العناصر في التربة ولا الفواقد.",
"لو المعاملات صفر، النتيجة صفر — ده مش معناه إن المحصول مش محتاج سماد."]},

{id:"p2cost",n:"تكلفة الإنتاج للفدان",t:"اجمع بنود التكلفة واعرف تكلفة الفدان ونسبة كل بند.",f:[
{k:"a",l:"المساحة",u:"فدان",d:1},{k:"sd",l:"البذور والشتلات",u:"جنيه",d:0},{k:"ft",l:"الأسمدة",u:"جنيه",d:0},
{k:"ch",l:"المبيدات",u:"جنيه",d:0},{k:"lb",l:"العمالة",u:"جنيه",d:0},{k:"ir",l:"الري والكهرباء",u:"جنيه",d:0},{k:"ot",l:"بنود أخرى",u:"جنيه",d:0}],
o:v=>{var t=v.sd+v.ft+v.ch+v.lb+v.ir+v.ot;return[["إجمالي التكلفة",t,"جنيه"],["تكلفة الفدان",v.a>0?t/v.a:0,"جنيه/فدان"],["نسبة الأسمدة",t>0?100*v.ft/t:0,"%"]]},
nt:["المعادلة: الإجمالي = بذور + أسمدة + مبيدات + عمالة + ري + أخرى. وتكلفة الفدان = الإجمالي ÷ المساحة.",
"الوحدة: الجنيه المصري. الأرقام من واقع فاتورتك، والتطبيق مش بيقترح أسعارًا.",
"النسب بتساعدك تشوف أكبر بند، ومش تقدير ربح."]},

{id:"p2ret",n:"تقدير المحصول والعائد",t:"من المحصول المتوقع والسعر والتكلفة إلى العائد والصافي.",f:[
{k:"a",l:"المساحة",u:"فدان",d:1},{k:"y",l:"المحصول المتوقع",u:"طن/فدان",d:10},
{k:"pr",l:"سعر الطن",u:"جنيه/طن",d:0},{k:"co",l:"تكلفة الفدان",u:"جنيه/فدان",d:0}],
o:v=>{var tons=v.a*v.y,rev=tons*v.pr,cost=v.co*v.a;return[["إجمالي المحصول",tons,"طن"],["العائد الإجمالي",rev,"جنيه"],["إجمالي التكلفة",cost,"جنيه"],["الصافي",rev-cost,"جنيه"],["الصافي للفدان",v.a>0?(rev-cost)/v.a:0,"جنيه/فدان"]]},
nt:["المعادلة: العائد = المحصول (طن) × السعر (جنيه/طن). والصافي = العائد − التكلفة.",
"المحصول الكلي = المساحة × المحصول للفدان. الوحدة: طن وجنيه مصري.",
"ده تقدير بمدخلاتك، مش تنبؤ ولا ضمان سعر. السعر والتكلفة انت اللي بتدخلهم."]}
];
try{CALCS.push.apply(CALCS,P2CALCS)}catch(e){}

 
try{
  var _r2=render;
  render=function(){var out=_r2.apply(null,arguments);try{partPanel()}catch(e){}return out};
}catch(e){}
try{setTimeout(function(){try{render()}catch(e){}},900)}catch(e){}
function p2selftest(){
  var t={calcs:0,newCalcs:0,dxBand:false,doseHidden:false,srcCited:0};
  try{
    t.calcs=CALCS.length;t.newCalcs=P2CALCS.length;
    P2CALCS.forEach(function(c){if(c.nt.join(" ").indexOf("http")>=0)t.srcCited++});
    var h=dxApiView({detectedIssue:"اللفحة المتأخرة",crop:"الطماطم",confidenceLevel:72,treatment:{dose:"2 جم/لتر"},symptoms:["بقع"]});
    t.dxBand=h.indexOf("p2band")>=0&&h.indexOf('class="pct"')<0;
    t.doseHidden=h.indexOf("لا تُعرض جرعة من تحليل صورة")>=0;
  }catch(e){t.err=String(e&&e.message||e)}
  return t;
}
window.P2.selftest=p2selftest;
window.P2.done=true;
})();

;

 
(function(){
"use strict";
if(window.P3&&window.P3.done)return;
window.P3=window.P3||{};
var NF='<span class="p3nf">غير متوفر</span>';
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function nCards(){try{return DATA.reduce(function(a,c){return a+(c.d?c.d.length:0)},0)}catch(e){return 0}}
function nLogs(){try{var f=JSON.parse(localStorage.getItem("farm_v2")||"{}");return (f.logs||[]).length}catch(e){return 0}}
function nTools(){try{var p=document.getElementById("mz-tools-panel");if(!p)return 0;return [].slice.call(p.querySelectorAll("details")).filter(function(d){return d.parentNode===p}).length}catch(e){return 0}}
var CSS=[
".p3home{padding:10px 12px 90px}",
".p3h{margin:6px 0 2px;font-size:19px}",
".p3sub{margin:0 0 10px;font-size:12.5px;opacity:.75}",
".p3grid{display:grid;grid-template-columns:1fr 1fr;gap:8px}",
".p3c{display:flex;flex-direction:column;gap:3px;text-align:right;align-items:flex-start;padding:10px;border:1px solid var(--line,#dde);border-radius:12px;background:var(--surf,#fff);color:inherit;font:inherit;min-height:86px;cursor:pointer}",
".p3c:active{transform:scale(.985)}",
".p3i{font-size:19px;line-height:1}",
".p3t{font-size:14px;font-weight:700}",
".p3s{font-size:11.5px;line-height:1.5;opacity:.8}",
".p3nf{color:var(--ink);background:var(--warn);border-radius:6px;padding:0 5px;font-size:11px}",
".p3p{margin:12px 0 0;border:1px solid var(--line,#dde);border-radius:10px;padding:8px 10px;font-size:12.5px;line-height:1.7}",
".p3p summary{cursor:pointer;font-weight:700}",
".p3pd{margin-top:6px;opacity:.9}",
"nav button[data-t=\"tools\"]{display:none!important}"
].join("");
function css(){if(document.getElementById("p3-css"))return;var s=document.createElement("style");s.id="p3-css";s.textContent=CSS;(document.head||document.body).appendChild(s)}
function openTool(match){
  try{var tb=document.querySelector('nav button[data-t="tools"]');if(tb){tb.click()}else{tab="tools";render()}scrollTo(0,0)}catch(e){return}
  var n=0,iv=setInterval(function(){
    var p=document.getElementById("mz-tools-panel");
    var d=null;
    if(p){var all=[].slice.call(p.querySelectorAll("details"));for(var i=0;i<all.length;i++){var s=all[i].querySelector("summary");if(s&&s.textContent.indexOf(match)>=0){d=all[i];break}}}
    if(d){clearInterval(iv);try{d.open=true;d.scrollIntoView({block:"center"})}catch(e){}}
    else if(++n>60)clearInterval(iv);
  },100);
}
function go(k){
  if(k==="lib"||k==="dx"||k==="calc"||k==="farm"){tab=k;render();scrollTo(0,0);return}
  if(k==="tools"){try{var tb=document.querySelector('nav button[data-t="tools"]');if(tb){tb.click()}else{tab="tools";render()}scrollTo(0,0)}catch(e){}return}
  if(k==="wx"){openTool("الطقس");return}
  if(k==="student"){openTool("الطالب");return}
  if(k==="prog"){var e=document.getElementById("p3-prog");if(e){e.open=!e.open;try{e.scrollIntoView({block:"nearest"})}catch(x){}}return}
}
window.P3.go=go;
function card(k,ic,t,sub,nf){
  return '<button type="button" class="p3c" onclick="P3.go(\''+k+'\')"><span class="p3i">'+ic+'</span><span class="p3t">'+t+'</span><span class="p3s">'+(nf?NF+" ":"")+esc(sub)+'</span></button>';
}
function home(){
  var cards=nCards(),logs=nLogs(),tools=nTools();
  return '<div class="p3home"><h2 class="p3h">الرئيسية</h2><p class="p3sub">8 أقسام — اختار اللي محتاجه</p><div class="p3grid">'+
    card("lib","📚","المكتبة",cards+" مرض وآفة في "+DATA.length+" محصول")+
    card("dx","🔍","التشخيص","بالصورة أو بالأعراض — احتمال وليس تشخيصًا مؤكدًا")+
    card("calc","🧮","الحاسبة",CALCS.length+" أداة حساب")+
    card("farm","🧾","مزرعتي",(logs?logs+" سجل رش":"لسه مفيش سجلات")+" — وتقرير زيارة")+
    card("wx","🌦️","الطقس والإنذارات","توقعات 7 أيام وتحذيرات أمراض بالمصادر")+
    card("prog","🌱","البرامج الزراعية",(window.P4&&P4.programs&&P4.programs.length?(P4.programs.filter(function(p){return p.ready}).length+" من 73 محاصيل ببرنامج موثّق بمصدر"):"مفيش برنامج موثّق بمصدر للـ10 محاصيل لسه"),!(window.P4&&P4.programs&&P4.programs.length))+
    card("student","🎓","ركن الطالب","مراجعة وأسئلة ودليل دون إنترنت")+
    card("tools","🧰","الأدوات",(tools?tools+" أداة إضافية":"الأرباح والاستشارة والتقويم والقاموس"))+
    '</div><details class="p3p" id="p3-prog"><summary>البرامج الزراعية — ليه «غير متوفر»؟</summary><div class="p3pd">البرامج الزراعية (مواعيد وكميات لكل محصول على مدار الموسم) محتاجة مصدر موثّق لكل محصول. التطبيق مش بيحط جدول من غير مصدر، فالقسم ظاهر بحالة «غير متوفر» لحد ما يتحمّل مصدر معتمد للمحاصيل العشرة: القمح، الأرز، الذرة، القطن، البرسيم، الطماطم، البطاطس، الموالح، العنب، المانجو.</div></details><p class="p3sub" style="margin-top:14px;text-align:center;opacity:.75">إعداد: المهندس محمد فتحي شكر</p></div>';
}
function buildNav(){
  try{
    var nav=document.querySelector('nav[role="tablist"]');
    if(!nav)return;
    if(!nav.querySelector('button[data-t="home"]')){
      var b=document.createElement("button");
      b.setAttribute("role","tab");b.setAttribute("data-t","home");b.setAttribute("aria-selected","false");
      b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11.2 12 3l9 8.2V21h-6v-6H9v6H3z"></path></svg>الرئيسية';
      b.onclick=function(){tab="home";render();scrollTo(0,0)};
      var first=nav.querySelector('button[data-t="lib"]');
      if(first&&first.parentNode)first.parentNode.insertBefore(b,first);else nav.appendChild(b);
    }
  }catch(e){}
}
var _r3=render;
render=function(){
  if(tab==="home"){
    try{css()}catch(e){}
    try{app.innerHTML=home()}catch(e){}
    try{document.querySelectorAll("nav button").forEach(function(b){b.setAttribute("aria-selected",b.dataset.t===tab)})}catch(e){}
    return;
  }
  return _r3.apply(null,arguments);
};
window.P3.home=home;window.P3.selftest=function(){var h=home();return {cards:(h.match(/class="p3c"/g)||[]).length,hasNF:h.indexOf("غير متوفر")>=0,hasProg:h.indexOf("البرامج الزراعية")>=0,calcs:(typeof CALCS!=="undefined"?CALCS.length:-1),tools:nTools()}};
try{css();buildNav();tab="home";setTimeout(function(){try{buildNav();render()}catch(e){}},60)}catch(e){}
window.P3.done=true;
})();
