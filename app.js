const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const photoArea=$("#photoArea"), paper=$("#paper");
let style="booth", selected=null, z=10, photos=[];
const backgrounds=[
 ["奶油粉","#f7e3df"],["天空藍","#dcecf2"],["薄荷綠","#e2eee2"],["薰衣草","#e9e2f2"],["奶茶色","#eee2d2"],["櫻花漸層","linear-gradient(135deg,#f8dce4,#f7eadb)"],["星夜藍","linear-gradient(135deg,#d6dff0,#e7e1f4)"]
];
const stickers=["♡","♥","☆","✦","✧","୨୧","❀","✿","☁","☾","☼","♔","♛","♕","♪","♫","🍓","🍒","🍰","🧁","🎀","🐈","🐾","☕","🫖","🌷","💌","🪽","✨","🪞"];
const frameNames=["細白框","粉色框","雙線框","圓角框","蕾絲感","虛線框","金色框","愛心角","星星角","粗白框","奶茶框","紫色框"];
const frameStyles=[
"border:8px solid #fff","border:8px solid #f1c8c9","border:5px double #c99d91","border:8px solid #fff;border-radius:18px",
"border:7px dotted #e4b8b2","border:5px dashed #d9aaa2","border:7px solid #c7a66c","border:7px solid #fff;box-shadow:inset 0 0 0 2px #e8b6b6",
"border:7px solid #fff;outline:2px solid #c9b8df","border:14px solid #fff","border:8px solid #d8c2a8","border:8px solid #d8c9e8"
];
const frameOverlay=$("#frameOverlay");
backgrounds.forEach((b,i)=>{let el=document.createElement("button");el.className="swatch"+(i===0?" active":"");el.title=b[0];el.style.background=b[1];el.onclick=()=>{ $$(".swatch").forEach(x=>x.classList.remove("active"));el.classList.add("active");photoArea.style.background=b[1];};$("#backgrounds").append(el)});
frameNames.forEach((n,i)=>{let el=document.createElement("button");el.className="frame-choice"+(i===0?" active":"");el.title=n;el.innerHTML="<span></span>";el.firstChild.style.cssText=frameStyles[i];el.onclick=()=>{$$(".frame-choice").forEach(x=>x.classList.remove("active"));el.classList.add("active");frameOverlay.style.cssText=frameStyles[i]+";inset:8px;";};$("#frames").append(el)});
stickers.forEach(s=>{let el=document.createElement("button");el.className="sticker";el.textContent=s;el.title="加入 "+s;el.onclick=()=>addSticker(s);$("#stickers").append(el)});
function addSticker(char){let el=document.createElement("div");el.className="sticker-element";el.textContent=char;el.style.cssText=`left:${35+Math.random()*180}px;top:${35+Math.random()*220}px;font-size:36px;z-index:${++z}`;photoArea.append(el);makeSelectable(el);select(el)}
function addPhoto(file){if(photos.length>=2){alert("最多放入 2 張照片，請先移除一張。");return}let url=URL.createObjectURL(file),img=new Image();img.onload=()=>{img.className="photo-element";img.dataset.kind="photo";img.dataset.name=file.name;img.style.cssText=`width:${Math.min(190,img.naturalWidth)}px;left:${photos.length?125:25}px;top:55px;z-index:${++z}`;photoArea.append(img);makeSelectable(img);photos.push({url,name:file.name,el:img});renderPhotoList();select(img);$("#status").textContent=`已加入 ${photos.length} 張照片`;};img.src=url}
$("#photoInput").addEventListener("change",e=>{[...e.target.files].forEach(addPhoto);e.target.value=""});
function renderPhotoList(){let box=$("#photoList");box.innerHTML="";if(!photos.length){box.innerHTML='<p class="muted">尚未加入照片</p>';return}photos.forEach((p,i)=>{let row=document.createElement("div");row.className="photo-item";let im=document.createElement("img");im.src=p.url;let name=document.createElement("span");name.textContent=p.name.length>19?p.name.slice(0,17)+"…":p.name;let del=document.createElement("button");del.textContent="移除";del.onclick=()=>{p.el.remove();photos=photos.filter(x=>x!==p);if(selected===p.el)select(null);renderPhotoList();$("#status").textContent=photos.length?`已加入 ${photos.length} 張照片`:"尚未加入照片"};row.append(im,name,del);box.append(row)})}
function makeSelectable(el){el.addEventListener("pointerdown",startDrag);el.addEventListener("click",e=>{e.stopPropagation();select(el)})}
function select(el){if(selected)selected.classList.remove("selected");selected=el;if(el)el.classList.add("selected");$("#selectedInfo").textContent=el?(el.dataset.kind==="photo"?"已選取照片":"已選取配件"):"選取照片或配件後可調整";let w=el?parseFloat(el.style.width)||parseFloat(getComputedStyle(el).fontSize)||100:100;$("#sizeRange").value=Math.max(30,Math.min(220,w));$("#rotateRange").value=el?(parseFloat(el.dataset.rotate)||0):0}
photoArea.addEventListener("pointerdown",e=>{if(e.target===photoArea)select(null)});
function startDrag(e){e.preventDefault();e.stopPropagation();select(e.currentTarget);let el=selected,startX=e.clientX,startY=e.clientY,left=parseFloat(el.style.left)||0,top=parseFloat(el.style.top)||0;el.setPointerCapture(e.pointerId);function move(ev){el.style.left=(left+ev.clientX-startX)+"px";el.style.top=(top+ev.clientY-startY)+"px"}function end(){el.removeEventListener("pointermove",move);el.removeEventListener("pointerup",end)}el.addEventListener("pointermove",move);el.addEventListener("pointerup",end)}
$("#sizeRange").oninput=e=>{if(!selected)return;if(selected.dataset.kind==="photo")selected.style.width=e.target.value+"px";else selected.style.fontSize=e.target.value+"px"};
$("#rotateRange").oninput=e=>{if(!selected)return;selected.dataset.rotate=e.target.value;selected.style.transform=`rotate(${e.target.value}deg)`};
$("#deleteBtn").onclick=()=>{if(!selected)return;let el=selected;el.remove();photos=photos.filter(p=>p.el!==el);renderPhotoList();select(null)};
$("#frontBtn").onclick=()=>{if(selected)selected.style.zIndex=++z};
$$(".style-card").forEach(btn=>btn.onclick=()=>{style=btn.dataset.style;$$(".style-card").forEach(x=>x.classList.toggle("active",x===btn));paper.className="photo-paper "+style;$("#caption").textContent=style==="maid"?"ご主人様♡ 今日もありがとう":"今日份的可愛回憶 ♡"});
$("#caption").addEventListener("click",()=>select(null));
$("#resetBtn").onclick=()=>{if(!confirm("確定清空目前作品？"))return;photoArea.innerHTML="";photos=[];renderPhotoList();select(null);$("#status").textContent="尚未加入照片";frameOverlay.style.cssText="";$("#caption").textContent="今日份的可愛回憶 ♡";paper.className="photo-paper "+style};
function roundedRect(ctx,x,y,w,h,r){ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.closePath()}
$("#downloadBtn").onclick=async()=>{const scale=3,canvas=document.createElement("canvas");canvas.width=350*scale;canvas.height=440*scale;const ctx=canvas.getContext("2d");ctx.scale(scale,scale);
let bg=getComputedStyle(photoArea).backgroundColor;ctx.fillStyle=getComputedStyle(paper).backgroundColor;ctx.fillRect(0,0,350,440);ctx.save();ctx.beginPath();ctx.rect(16,16,318,330);ctx.clip();ctx.fillStyle=bg;ctx.fillRect(16,16,318,330);
for(const el of [...photoArea.children]){let x=parseFloat(el.style.left)||0,y=parseFloat(el.style.top)||0;ctx.save();ctx.translate(x+(el.offsetWidth||40)/2,y+(el.offsetHeight||40)/2);ctx.rotate((parseFloat(el.dataset.rotate)||0)*Math.PI/180);
if(el.dataset.kind==="photo"){try{let im=await loadImage(el.src);let w=parseFloat(el.style.width)||im.width,h=w*im.height/im.width;ctx.drawImage(im,-w/2,-h/2,w,h)}catch(err){}}
else{ctx.font=`${parseFloat(el.style.fontSize)||36}px "Noto Sans TC", sans-serif`;ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText(el.textContent,0,0)}ctx.restore()}ctx.restore();
const cap=$("#caption").innerText;ctx.fillStyle=style==="maid"?"#956c60":"#725c54";ctx.font="17px serif";ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText(cap.slice(0,36),175,390);
const active=$(".frame-choice.active");if(active){let i=$$(".frame-choice").indexOf(active);let c=["#fff","#f1c8c9","#c99d91","#fff","#e4b8b2","#d9aaa2","#c7a66c","#fff","#fff","#fff","#d8c2a8","#d8c9e8"][i];ctx.strokeStyle=c;ctx.lineWidth=[8,8,5,8,7,5,7,7,7,14,8,8][i];ctx.strokeRect(4,4,342,432)}
let a=document.createElement("a");a.download="我的拍立得作品.png";a.href=canvas.toDataURL("image/png");a.click()};
function loadImage(src){return new Promise((resolve,reject)=>{let im=new Image();im.onload=()=>resolve(im);im.onerror=reject;im.src=src})}
