const fileInput = document.querySelector("#file-input");
const uploadZone = document.querySelector("#upload-zone");
const canvas = document.querySelector("#preview-canvas");
const context = canvas.getContext("2d");
const textInput = document.querySelector("#watermark-text");
const emptyState = document.querySelector("#empty-state");
const canvasWrap = document.querySelector("#canvas-wrap");
const downloadButton = document.querySelector("#download-button");
const toast = document.querySelector("#toast");

let sourceImage = null;
let sourceUrl = null;
let watermarkMode = "tile";
let toastTimer = null;

function notify(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("show"), 2400);
}

function loadImage(file) {
  if (!file || !file.type.startsWith("image/")) {
    notify("请选择有效的图片文件");
    return;
  }
  if (sourceUrl) URL.revokeObjectURL(sourceUrl);
  sourceUrl = URL.createObjectURL(file);
  const image = new Image();
  image.onload = () => {
    sourceImage = image;
    canvas.width = image.naturalWidth;
    canvas.height = image.naturalHeight;
    emptyState.hidden = true;
    canvasWrap.hidden = false;
    downloadButton.disabled = false;
    document.querySelector("#file-summary").hidden = false;
    document.querySelector("#file-name").textContent = file.name;
    document.querySelector("#file-dimensions").textContent = `${image.naturalWidth} × ${image.naturalHeight} · ${formatBytes(file.size)}`;
    document.querySelector("#file-thumb").style.backgroundImage = `url("${sourceUrl}")`;
    document.querySelector("#preview-dimensions").textContent = `${image.naturalWidth} × ${image.naturalHeight} px`;
    fileInput.value = "";
    renderPreview();
  };
  image.onerror = () => notify("图片无法读取，请换一张图片试试");
  image.src = sourceUrl;
}

function formatBytes(bytes) {
  return bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function renderPreview() {
  if (!sourceImage) return;
  context.clearRect(0, 0, canvas.width, canvas.height);
  context.drawImage(sourceImage, 0, 0);
  const text = textInput.value.trim();
  if (!text) return;

  const size = Number(document.querySelector("#font-size").value);
  const opacity = Number(document.querySelector("#opacity").value) / 100;
  const color = document.querySelector("#color").value;
  const angle = Number(document.querySelector("#rotation").value) * Math.PI / 180;
  const horizontalPosition = Number(document.querySelector("#position-x").value) / 100;
  const verticalPosition = Number(document.querySelector("#position-y").value) / 100;
  const x = canvas.width * (.5 + (horizontalPosition - .5));
  const y = canvas.height * (.5 + (verticalPosition - .5));
  const scale = Math.max(1, Math.min(canvas.width, canvas.height) / 520);
  const fontSize = size * scale;
  const fontFamily = '"Microsoft YaHei UI", "Microsoft YaHei", sans-serif';
  context.save();
  context.globalAlpha = opacity;
  context.fillStyle = color;
  context.font = `500 ${fontSize}px ${fontFamily}`;
  context.textBaseline = "middle";
  if (watermarkMode === "tile") {
    const textWidth = context.measureText(text).width;
    const stepX = Math.max(textWidth + fontSize * 3.2, canvas.width * .38);
    const stepY = Math.max(fontSize * 5.4, canvas.height * .2);
    context.translate(x, y);
    context.rotate(angle);
    const firstRow = -Math.ceil(y / stepY) - 2;
    const lastRow = Math.ceil((canvas.height - y) / stepY) + 2;
    const firstColumn = -Math.ceil(x / stepX) - 2;
    const lastColumn = Math.ceil((canvas.width - x) / stepX) + 2;
    for (let row = firstRow; row <= lastRow; row += 1) {
      for (let column = firstColumn; column <= lastColumn; column += 1) {
        const stagger = Math.abs(row % 2) * stepX / 2;
        context.fillText(text, column * stepX + stagger, row * stepY);
      }
    }
  } else {
    context.translate(x, y);
    context.rotate(angle);
    context.textAlign = "center";
    context.fillText(text, 0, 0);
  }
  context.restore();
}

fileInput.addEventListener("change", (event) => loadImage(event.target.files[0]));
for (const eventName of ["dragenter", "dragover"]) {
  uploadZone.addEventListener(eventName, (event) => {
    event.preventDefault();
    uploadZone.classList.add("dragover");
  });
}
for (const eventName of ["dragleave", "drop"]) {
  uploadZone.addEventListener(eventName, (event) => {
    event.preventDefault();
    uploadZone.classList.remove("dragover");
  });
}
uploadZone.addEventListener("drop", (event) => loadImage(event.dataTransfer.files[0]));

textInput.addEventListener("input", () => {
  document.querySelector("#character-count").textContent = textInput.value.length;
  renderPreview();
});
document.querySelector("#font-size").addEventListener("input", (event) => {
  document.querySelector("#font-size-value").textContent = `${event.target.value} px`;
  renderPreview();
});
document.querySelector("#opacity").addEventListener("input", (event) => {
  document.querySelector("#opacity-value").textContent = `${event.target.value}%`;
  renderPreview();
});
document.querySelector("#color").addEventListener("input", (event) => {
  document.querySelector("#color-value").textContent = event.target.value.toUpperCase();
  renderPreview();
});
document.querySelector("#rotation").addEventListener("input", (event) => {
  document.querySelector("#rotation-value").textContent = `${event.target.value}°`;
  renderPreview();
});
for (const axis of ["x", "y"]) {
  document.querySelector(`#position-${axis}`).addEventListener("input", (event) => {
    const value = Number(event.target.value);
    const offset = Math.abs(value - 50);
    const label = offset === 0 ? "居中" : `${axis === "x" ? value < 50 ? "左移" : "右移" : value < 50 ? "上移" : "下移"} ${offset}%`;
    document.querySelector(`#position-${axis}-value`).textContent = label;
    renderPreview();
  });
}
document.querySelectorAll(".segment").forEach((button) => {
  button.addEventListener("click", () => {
    watermarkMode = button.dataset.mode;
    document.querySelectorAll(".segment").forEach((item) => item.classList.toggle("active", item === button));
    renderPreview();
  });
});

document.querySelector("#remove-file").addEventListener("click", () => {
  if (sourceUrl) URL.revokeObjectURL(sourceUrl);
  sourceUrl = null;
  sourceImage = null;
  context.clearRect(0, 0, canvas.width, canvas.height);
  canvasWrap.hidden = true;
  emptyState.hidden = false;
  document.querySelector("#file-summary").hidden = true;
  document.querySelector("#preview-dimensions").textContent = "等待导入图片";
  document.querySelector("#preview-scale").textContent = "—";
  downloadButton.disabled = true;
});

downloadButton.addEventListener("click", () => {
  if (!sourceImage) return;
  canvas.toBlob((blob) => {
    if (!blob) {
      notify("图片导出失败，请重试");
      return;
    }
    const link = document.createElement("a");
    link.download = "签名水印.png";
    link.href = URL.createObjectURL(blob);
    link.click();
    URL.revokeObjectURL(link.href);
    notify("图片已导出");
  }, "image/png");
});

document.querySelector("#reset-button").addEventListener("click", () => {
  textInput.value = "仅供身份验证使用";
  document.querySelector("#character-count").textContent = textInput.value.length;
  document.querySelector("#font-size").value = 28;
  document.querySelector("#font-size-value").textContent = "28 px";
  document.querySelector("#opacity").value = 24;
  document.querySelector("#opacity-value").textContent = "24%";
  document.querySelector("#color").value = "#253345";
  document.querySelector("#color-value").textContent = "#253345";
  document.querySelector("#rotation").value = -20;
  document.querySelector("#rotation-value").textContent = "-20°";
  document.querySelector("#position-x").value = 50;
  document.querySelector("#position-y").value = 50;
  document.querySelector("#position-x-value").textContent = "居中";
  document.querySelector("#position-y-value").textContent = "居中";
  watermarkMode = "tile";
  document.querySelectorAll(".segment").forEach((item) => item.classList.toggle("active", item.dataset.mode === "tile"));
  renderPreview();
  notify("水印设置已重置");
});

document.querySelector("#help-button").addEventListener("click", () => notify("导入签名图片，调整水印样式，然后点击下载即可"));
window.addEventListener("resize", () => {
  if (!sourceImage) return;
  const stage = document.querySelector("#preview-stage");
  const scale = Math.min((stage.clientWidth - 52) / canvas.width, (stage.clientHeight - 52) / canvas.height, 1);
  document.querySelector("#preview-scale").textContent = `${Math.round(scale * 100)}% 显示`;
});

const resizeObserver = new ResizeObserver(() => {
  if (!sourceImage) return;
  const stage = document.querySelector("#preview-stage");
  const scale = Math.min((stage.clientWidth - 52) / canvas.width, (stage.clientHeight - 52) / canvas.height, 1);
  document.querySelector("#preview-scale").textContent = `${Math.round(scale * 100)}% 显示`;
});
resizeObserver.observe(document.querySelector("#preview-stage"));
