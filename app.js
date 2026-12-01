const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const photoArea = $("#photoArea"), paper = $("#paper");
let style = "booth", selected = null, z = 10, photos = [];

const backgrounds = [
  ["奶油粉", "#f7e3df"], ["天空藍", "#dcecf2"], ["薄荷綠", "#e2eee2"],
  ["薰衣草", "#e9e2f2"], ["奶茶色", "#eee2d2"],
  ["櫻花漸層", "linear-gradient(135deg,#f8dce4,#f7eadb)"],
  ["星夜藍", "linear-gradient(135deg,#d6dff0,#e7e1f4)"]
];

const stickers = [
  { name: "裝飾 1", src: "assets/decorations/1.png" },
  { name: "裝飾 2", src: "assets/decorations/2.png" },
  { name: "裝飾 3", src: "assets/decorations/3.png" },
  { name: "裝飾 4", src: "assets/decorations/4.png" },
  { name: "裝飾 5", src: "assets/decorations/5.png" },
  { name: "蝴蝶結", src: "assets/decorations/bow.png" },
  { name: "酷酷", src: "assets/decorations/cool.png" },
  { name: "可愛", src: "assets/decorations/cute.png" },
  { name: "青蛙", src: "assets/decorations/frog.png" },
  { name: "愛心", src: "assets/decorations/heart.png" },
  { name: "卡哇伊", src: "assets/decorations/kawaii.png" },
  { name: "閃亮亮", src: "assets/decorations/kira.png" },
  { name: "推角", src: "assets/decorations/oshi.png" },
  { name: "兔子", src: "assets/decorations/rabbit.png" },
  { name: "圓框／圓形", src: "assets/decorations/round.png" },
  { name: "小蝴蝶結", src: "assets/decorations/smallbow.png" },
  { name: "禁止／停止", src: "assets/decorations/stop.png" },
  { name: "草莓", src: "assets/decorations/strawberry.png" }
];

const frameNames = ["細白框", "粉色框", "雙線框", "圓角框", "蕾絲感", "虛線框", "金色框", "愛心角", "星星角", "粗白框", "奶茶框", "紫色框"];
const frameStyles = [
  "border:8px solid #fff", "border:8px solid #f1c8c9", "border:5px double #c99d91", "border:8px solid #fff;border-radius:18px",
  "border:7px dotted #e4b8b2", "border:5px dashed #d9aaa2", "border:7px solid #c7a66c", "border:7px solid #fff;box-shadow:inset 0 0 0 2px #e8b6b6",
  "border:7px solid #fff;outline:2px solid #c9b8df", "border:14px solid #fff", "border:8px solid #d8c2a8", "border:8px solid #d8c9e8"
];
const frameOverlay = $("#frameOverlay");

backgrounds.forEach((b, i) => {
  let el = document.createElement("button");
  el.className = "swatch" + (i === 0 ? " active" : "");
  el.title = b[0];
  el.style.background = b[1];
  el.onclick = () => {
    $$(".swatch").forEach(x => x.classList.remove("active"));
    el.classList.add("active");
    photoArea.style.background = b[1];
  };
  $("#backgrounds").append(el);
});

frameNames.forEach((n, i) => {
  let el = document.createElement("button");
  el.className = "frame-choice" + (i === 0 ? " active" : "");
  el.title = n;
  el.innerHTML = "<span></span>";
  el.firstChild.style.cssText = frameStyles[i];
  el.onclick = () => {
    $$(".frame-choice").forEach(x => x.classList.remove("active"));
    el.classList.add("active");
    frameOverlay.style.cssText = frameStyles[i] + ";inset:8px;";
  };
  $("#frames").append(el);
});

stickers.forEach(s => {
  let el = document.createElement("button");
  el.className = "sticker";
  el.title = "加入 " + s.name;
  el.innerHTML = `<img src="${s.src}" alt="${s.name}" style="width:28px;height:28px;object-fit:contain;pointer-events:none;">`;
  el.onclick = () => addSticker(s);
  $("#stickers").append(el);
});

function addSticker(sticker) {
  let el = document.createElement("img");
  el.src = sticker.src;
  el.alt = sticker.name;
  el.className = "sticker-element";
  el.dataset.kind = "sticker";
  $("#sizeRange").max = 440;
  el.style.cssText = `left:${35 + Math.random() * 140}px;top:${35 + Math.random() * 180}px;width:128px;z-index:${++z}`;
  photoArea.append(el);
  makeSelectable(el);
  select(el);
}

function addPhoto(file) {
  if (photos.length >= 2) {
    alert("最多放入 2 張照片，請先移除一張。");
    return;
  }
  let url = URL.createObjectURL(file), img = new Image();
  img.onload = () => {
    img.className = "photo-element";
    img.dataset.kind = "photo";
    img.dataset.name = file.name;
    $("#sizeRange").max = 440;
    const initW = Math.min(380, img.naturalWidth);
    img.style.cssText = `width:${initW}px;left:${photos.length ? 90 : 15}px;top:40px;z-index:${++z}`;
    photoArea.append(img);
    makeSelectable(img);
    photos.push({ url, name: file.name, el: img });
    renderPhotoList();
    select(img);
    $("#status").textContent = `已加入 ${photos.length} 張照片`;
  };
  img.src = url;
}

$("#photoInput").addEventListener("change", e => {
  [...e.target.files].forEach(addPhoto);
  e.target.value = "";
});

function renderPhotoList() {
  let box = $("#photoList");
  box.innerHTML = "";
  if (!photos.length) {
    box.innerHTML = '<p class="muted">尚未加入照片</p>';
    return;
  }
  photos.forEach((p, i) => {
    let row = document.createElement("div");
    row.className = "photo-item";
    let im = document.createElement("img");
    im.src = p.url;
    let name = document.createElement("span");
    name.textContent = p.name.length > 19 ? p.name.slice(0, 17) + "…" : p.name;
    let del = document.createElement("button");
    del.textContent = "移除";
    del.onclick = () => {
      p.el.remove();
      photos = photos.filter(x => x !== p);
      if (selected === p.el) select(null);
      renderPhotoList();
      $("#status").textContent = photos.length ? `已加入 ${photos.length} 張照片` : "尚未加入照片";
    };
    row.append(im, name, del);
    box.append(row);
  });
}

function makeSelectable(el) {
  el.addEventListener("pointerdown", startDrag);
  el.addEventListener("click", e => {
    e.stopPropagation();
    select(el);
  });
}

function select(el) {
  if (selected) selected.classList.remove("selected");
  selected = el;
  if (el) el.classList.add("selected");
  $("#selectedInfo").textContent = el ? (el.dataset.kind === "photo" ? "已選取照片" : "已選取配件") : "選取照片或配件後可調整";
  $("#sizeRange").max = 440;
  let w = el ? parseFloat(el.style.width) || 128 : 100;
  $("#sizeRange").value = Math.max(30, Math.min(440, w));
  $("#rotateRange").value = el ? (parseFloat(el.dataset.rotate) || 0) : 0;
}

photoArea.addEventListener("pointerdown", e => {
  if (e.target === photoArea) select(null);
});

function startDrag(e) {
  e.preventDefault();
  e.stopPropagation();
  select(e.currentTarget);
  let el = selected, startX = e.clientX, startY = e.clientY, left = parseFloat(el.style.left) || 0, top = parseFloat(el.style.top) || 0;
  el.setPointerCapture(e.pointerId);
  function move(ev) {
    el.style.left = (left + ev.clientX - startX) + "px";
    el.style.top = (top + ev.clientY - startY) + "px";
  }
  function end() {
    el.removeEventListener("pointermove", move);
    el.removeEventListener("pointerup", end);
  }
  el.addEventListener("pointermove", move);
  el.addEventListener("pointerup", end);
}

$("#sizeRange").oninput = e => {
  if (!selected) return;
  selected.style.width = e.target.value + "px";
};

$("#rotateRange").oninput = e => {
  if (!selected) return;
  selected.dataset.rotate = e.target.value;
  selected.style.transform = `rotate(${e.target.value}deg)`;
};

$("#deleteBtn").onclick = () => {
  if (!selected) return;
  let el = selected;
  el.remove();
  photos = photos.filter(p => p.el !== el);
  renderPhotoList();
  select(null);
};

$("#frontBtn").onclick = () => {
  if (selected) selected.style.zIndex = ++z;
};

$$(".style-card").forEach(btn => btn.onclick = () => {
  style = btn.dataset.style;
  $$(".style-card").forEach(x => x.classList.toggle("active", x === btn));
  paper.className = "photo-paper " + style;
  $("#caption").textContent = style === "maid" ? "ご主人様♡ 今日もありがとう" : "今日份的可愛回憶 ♡";
});

$("#caption").addEventListener("click", () => select(null));

$("#resetBtn").onclick = () => {
  if (!confirm("確定清空目前作品？")) return;
  photoArea.innerHTML = "";
  photos = [];
  renderPhotoList();
  select(null);
  $("#status").textContent = "尚未加入照片";
  frameOverlay.style.cssText = "";
  $("#caption").textContent = "今日份的可愛回憶 ♡";
  paper.className = "photo-paper " + style;
};

function roundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.closePath();
}

// 取得目前背景設定（支援純色與漸層）
function drawPhotoAreaBackground(ctx, x, y, w, h) {
  const activeSwatch = $(".swatch.active");
  const idx = activeSwatch ? $$(".swatch").indexOf(activeSwatch) : 0;
  const bgVal = backgrounds[idx] ? backgrounds[idx][1] : getComputedStyle(photoArea).backgroundColor;

  if (bgVal && bgVal.includes("linear-gradient(135deg,#f8dce4,#f7eadb)")) {
    const grad = ctx.createLinearGradient(x, y, x + w, y + h);
    grad.addColorStop(0, "#f8dce4");
    grad.addColorStop(1, "#f7eadb");
    ctx.fillStyle = grad;
  } else if (bgVal && bgVal.includes("linear-gradient(135deg,#d6dff0,#e7e1f4)")) {
    const grad = ctx.createLinearGradient(x, y, x + w, y + h);
    grad.addColorStop(0, "#d6dff0");
    grad.addColorStop(1, "#e7e1f4");
    ctx.fillStyle = grad;
  } else {
    ctx.fillStyle = getComputedStyle(photoArea).backgroundColor || "#f4e8e2";
  }
  ctx.fillRect(x, y, w, h);
}

$("#downloadBtn").onclick = async () => {
  const scale = 3, canvas = document.createElement("canvas");
  canvas.width = 350 * scale;
  canvas.height = 440 * scale;
  const ctx = canvas.getContext("2d");
  ctx.scale(scale, scale);

  // 拍立得底紙（邏輯尺寸 350 x 440）
  ctx.fillStyle = getComputedStyle(paper).backgroundColor || "#ffffff";
  ctx.fillRect(0, 0, 350, 440);

  // 照片區域（邏輯座標：left 16, top 16, width 318, height 330）
  const areaX = 16, areaY = 16, areaW = 318, areaH = 330;
  ctx.save();
  ctx.beginPath();
  ctx.rect(areaX, areaY, areaW, areaH);
  ctx.clip();
  drawPhotoAreaBackground(ctx, areaX, areaY, areaW, areaH);

  // 依照 z-index 由低到高繪製元素
  const elements = [...photoArea.children].sort((a, b) => (parseInt(a.style.zIndex) || 0) - (parseInt(b.style.zIndex) || 0));

  for (const el of elements) {
    if (el.tagName !== "IMG") continue;
    try {
      const im = await loadImage(el.src);
      const ratio = (im.naturalWidth && im.naturalHeight) ? (im.naturalHeight / im.naturalWidth) : 1;
      const w = parseFloat(el.style.width) || el.clientWidth || 128;
      const h = w * ratio;

      // 以 #photoArea 左上角為原點，加上 areaX/areaY 對應到整張拍立得畫布
      const x = areaX + (parseFloat(el.style.left) || 0);
      const y = areaY + (parseFloat(el.style.top) || 0);
      const deg = parseFloat(el.dataset.rotate) || 0;

      ctx.save();
      ctx.translate(x + w / 2, y + h / 2);
      ctx.rotate(deg * Math.PI / 180);
      ctx.drawImage(im, -w / 2, -h / 2, w, h);
      ctx.restore();
    } catch (err) {
      console.warn("圖片載入失敗:", el.src);
    }
  }
  ctx.restore();

  // 底部文字說明
  const cap = $("#caption").innerText.trim();
  ctx.fillStyle = style === "maid" ? "#956c60" : "#b36f79";
  ctx.font = '17px "Shippori Mincho", serif';
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(cap.slice(0, 36), 175, 390);

  // 邊框
  const active = $(".frame-choice.active");
  if (active) {
    let i = $$(".frame-choice").indexOf(active);
    let c = ["#fff", "#f1c8c9", "#c99d91", "#fff", "#e4b8b2", "#d9aaa2", "#c7a66c", "#fff", "#fff", "#fff", "#d8c2a8", "#d8c9e8"][i];
    ctx.strokeStyle = c;
    ctx.lineWidth = [8, 8, 5, 8, 7, 5, 7, 7, 7, 14, 8, 8][i];
    ctx.strokeRect(4, 4, 342, 432);
  }

  let a = document.createElement("a");
  a.download = "我的拍立得作品.png";
  a.href = canvas.toDataURL("image/png");
  a.click();
};

function loadImage(src) {
  return new Promise((resolve, reject) => {
    let im = new Image();
    im.crossOrigin = "anonymous";
    im.onload = () => resolve(im);
    im.onerror = reject;
    im.src = src;
  });
}
