(() => {
  "use strict";

  const previewObject = document.querySelector("[data-preview-object]");
  const previewPhoto = document.querySelector("[data-preview-photo]");
  const previewStoryTitle = document.querySelector("[data-preview-story-title]");
  const previewStoryCopy = document.querySelector("[data-preview-story-copy]");
  const previewName = document.querySelector("[data-preview-name]");
  const previewFormat = document.querySelector("[data-preview-format]");
  const previewStatus = document.querySelector("[data-preview-status]");
  const uploadPreview = document.querySelector("[data-upload-preview]");
  const uploadZone = document.querySelector("[data-upload-zone]");
  const photoInput = document.querySelector("[data-photo-input]");
  const storyInput = document.querySelector("[data-story-input]");
  const priceOutput = document.querySelector("[data-price]");
  const layerRange = document.querySelector("[data-layer-range]");
  const materialName = document.querySelector("[data-material-name]");
  const form = document.querySelector("[data-studio-form]");
  const toast = document.querySelector("[data-toast]");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const state = {
    product: "frame",
    size: "M",
    material: "oak",
    materialLabel: "自然木",
    materialColor: "#a9784a",
    price: 129,
    story: "她最喜欢窗边的下午",
    imageSrc: "assets/cat.jpg",
    imageAlt: "待定制的示例照片",
    customPhoto: false
  };

  const products = {
    frame: { name: "留一层相框", base: 129, format: "OAK FRAME" },
    portrait: { name: "它的肖像", base: 159, format: "PET PORTRAIT" },
    box: { name: "故事层礼盒", base: 239, format: "MEMORY BOX" }
  };

  const sizeAdds = { S: 0, M: 30, L: 70 };
  const materialAdds = { oak: 0, walnut: 20, cream: 10 };

  const notify = (message) => {
    if (window.showToast) {
      window.showToast(message);
      return;
    }
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(window.__studioToastTimer);
    window.__studioToastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2600);
  };

  const safeStory = () => state.story.trim() || "留一句只属于你们的话";

  const updateCopy = () => {
    if (previewStoryTitle) previewStoryTitle.textContent = safeStory();
    if (previewStoryCopy) {
      previewStoryCopy.textContent = `${state.customPhoto ? "你的照片" : "示例照片"} · ${state.size} 号\n照片只在本地预览`;
    }
    if (previewName) previewName.textContent = `${state.product === "portrait" ? "MY PET" : "MOMO"} / ${state.size}`;
    if (previewFormat) previewFormat.textContent = products[state.product].format;
  };

  const updatePrice = () => {
    state.price = products[state.product].base + sizeAdds[state.size] + materialAdds[state.material];
    if (priceOutput) priceOutput.textContent = String(state.price);
  };

  const setProduct = (product, shouldFocus = false) => {
    if (!products[product]) return;
    state.product = product;
    if (previewObject) previewObject.dataset.product = product;
    document.querySelectorAll("[data-product-option]").forEach((button) => {
      const selected = button.dataset.productOption === product;
      button.classList.toggle("is-active", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
    updatePrice();
    updateCopy();
    if (shouldFocus) {
      document.querySelector(`[data-product-option="${product}"]`)?.focus({ preventScroll: true });
    }
  };

  const setSize = (size) => {
    if (!(size in sizeAdds)) return;
    state.size = size;
    document.querySelectorAll("[data-size]").forEach((button) => {
      const selected = button.dataset.size === size;
      button.classList.toggle("is-active", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
    updatePrice();
    updateCopy();
  };

  const setMaterial = (material, label, color) => {
    if (!(material in materialAdds)) return;
    state.material = material;
    state.materialLabel = label;
    state.materialColor = color;
    document.querySelectorAll("[data-material]").forEach((button) => {
      const selected = button.dataset.material === material;
      button.classList.toggle("is-active", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
    previewObject?.style.setProperty("--material-color", color);
    if (materialName) materialName.textContent = label;
    updatePrice();
  };

  const setSpread = (value) => {
    if (!previewObject) return;
    const ratio = Math.max(0, Math.min(1, Number(value) / 100));
    previewObject.style.setProperty("--layer-back-x", `${8 + ratio * 54}px`);
    previewObject.style.setProperty("--layer-back-y", `${-(3 + ratio * 30)}px`);
    previewObject.style.setProperty("--layer-story-x", `${4 + ratio * 35}px`);
    previewObject.style.setProperty("--layer-story-y", `${-(2 + ratio * 26)}px`);
    previewObject.style.setProperty("--layer-frame-x", `${-(3 + ratio * 15)}px`);
    previewObject.style.setProperty("--layer-frame-y", `${2 + ratio * 14}px`);
  };

  const setPhoto = (source, alt, isCustom = false) => {
    state.imageSrc = source;
    state.imageAlt = alt;
    state.customPhoto = isCustom;
    if (previewPhoto) {
      previewPhoto.src = source;
      previewPhoto.alt = alt;
    }
    if (uploadPreview) {
      uploadPreview.src = source;
      uploadPreview.alt = "";
    }
    if (previewStatus) previewStatus.textContent = isCustom ? "你的照片 · 仅在本地" : "示例照片";
    updateCopy();
  };

  document.querySelectorAll("[data-product-option]").forEach((button) => {
    button.addEventListener("click", () => setProduct(button.dataset.productOption));
  });

  document.querySelectorAll("[data-size]").forEach((button) => {
    button.addEventListener("click", () => setSize(button.dataset.size));
  });

  document.querySelectorAll("[data-material]").forEach((button) => {
    button.addEventListener("click", () => {
      setMaterial(button.dataset.material, button.textContent.trim(), button.dataset.color);
    });
  });

  storyInput?.addEventListener("input", () => {
    state.story = storyInput.value;
    updateCopy();
  });

  layerRange?.addEventListener("input", () => setSpread(layerRange.value));
  if (layerRange) setSpread(layerRange.value);

  const sampleImages = {
    cat: ["assets/cat.jpg", "黑白猫的示例照片"],
    dog: ["assets/dog.jpg", "叼着花的金毛犬示例照片"],
    memory: ["assets/memory.jpg", "朋友在海边合照的示例照片"]
  };

  document.querySelectorAll("[data-studio-sample]").forEach((button) => {
    button.addEventListener("click", () => {
      const sample = sampleImages[button.dataset.studioSample];
      if (!sample) return;
      setPhoto(sample[0], sample[1], false);
      document.querySelectorAll("[data-studio-sample]").forEach((item) => {
        item.classList.toggle("is-active", item === button);
      });
    });
  });

  const readPhoto = (file) => {
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      notify("请选择 JPG、PNG 或 WebP 图片");
      return;
    }
    if (file.size > 15 * 1024 * 1024) {
      notify("图片请控制在 15 MB 以内");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== "string") return;
      setPhoto(reader.result, "你上传的本地照片", true);
      document.querySelectorAll("[data-studio-sample]").forEach((item) => item.classList.remove("is-active"));
      notify("照片已在本地载入，没有上传到服务器");
    };
    reader.onerror = () => notify("照片读取失败，请换一张试试");
    reader.readAsDataURL(file);
  };

  photoInput?.addEventListener("change", () => readPhoto(photoInput.files?.[0]));

  ["dragenter", "dragover"].forEach((type) => {
    uploadZone?.addEventListener(type, (event) => {
      event.preventDefault();
      uploadZone.classList.add("is-dragging");
    });
  });

  ["dragleave", "drop"].forEach((type) => {
    uploadZone?.addEventListener(type, (event) => {
      event.preventDefault();
      uploadZone.classList.remove("is-dragging");
    });
  });

  uploadZone?.addEventListener("drop", (event) => {
    readPhoto(event.dataTransfer?.files?.[0]);
  });

  const previewTilt = document.querySelector("[data-preview-tilt]");
  if (previewTilt && previewObject && !reducedMotion.matches) {
    previewTilt.addEventListener("pointermove", (event) => {
      if (event.pointerType === "touch") return;
      const rect = previewTilt.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      previewObject.style.setProperty("--preview-tilt-x", `${-2 - y * 7}deg`);
      previewObject.style.setProperty("--preview-tilt-y", `${5 + x * 8}deg`);
    });
    previewTilt.addEventListener("pointerleave", () => {
      previewObject.style.setProperty("--preview-tilt-x", "-2deg");
      previewObject.style.setProperty("--preview-tilt-y", "5deg");
    });
  }

  const loadImage = (src) =>
    new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = reject;
      image.src = src;
    });

  const drawCover = (ctx, image, x, y, width, height) => {
    const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight);
    const sourceWidth = width / scale;
    const sourceHeight = height / scale;
    const sourceX = (image.naturalWidth - sourceWidth) / 2;
    const sourceY = (image.naturalHeight - sourceHeight) / 2;
    ctx.drawImage(image, sourceX, sourceY, sourceWidth, sourceHeight, x, y, width, height);
  };

  const wrapText = (ctx, text, maxWidth, maxLines = 2) => {
    const lines = [];
    let line = "";
    for (const character of text) {
      const test = line + character;
      if (ctx.measureText(test).width > maxWidth && line) {
        lines.push(line);
        line = character;
        if (lines.length === maxLines - 1) break;
      } else {
        line = test;
      }
    }
    if (line && lines.length < maxLines) lines.push(line);
    return lines;
  };

  const drawPreviewImage = async () => {
    const canvas = document.createElement("canvas");
    canvas.width = 1400;
    canvas.height = 1700;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas unavailable");

    ctx.fillStyle = "#e8e0d3";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = "rgba(28,29,25,.08)";
    ctx.lineWidth = 1;
    for (let x = 0; x < canvas.width; x += 54) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
      ctx.stroke();
    }
    for (let y = 0; y < canvas.height; y += 54) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }

    ctx.fillStyle = "#dc593b";
    ctx.beginPath();
    ctx.arc(1150, 350, 310, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(250,247,241,.35)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(1150, 350, 220, 0, Math.PI * 2);
    ctx.stroke();

    ctx.save();
    ctx.translate(710, 850);
    ctx.rotate(-0.055);
    ctx.shadowColor = "rgba(42,33,22,.22)";
    ctx.shadowBlur = 55;
    ctx.shadowOffsetY = 28;

    if (state.product === "portrait") {
      ctx.fillStyle = "#f9f4e9";
      ctx.fillRect(-430, -520, 860, 1040);
      ctx.shadowColor = "transparent";
      const image = await loadImage(state.imageSrc);
      drawCover(ctx, image, -386, -476, 772, 890);
      ctx.strokeStyle = "rgba(28,29,25,.15)";
      ctx.strokeRect(-430, -520, 860, 1040);
      ctx.fillStyle = "#1c1d19";
      ctx.font = "500 30px 'Songti SC', serif";
      ctx.textAlign = "center";
      ctx.fillText(`${safeStory()} · ${state.size}`, 0, 470);
    } else {
      const image = await loadImage(state.imageSrc);
      const border = state.product === "box" ? 34 : 42;
      ctx.fillStyle = state.materialColor;
      ctx.fillRect(-430, -520, 860, 1040);
      ctx.shadowColor = "transparent";
      drawCover(ctx, image, -430 + border, -520 + border, 860 - border * 2, 1040 - border * 2);
      ctx.strokeStyle = "rgba(255,255,255,.34)";
      ctx.lineWidth = 2;
      ctx.strokeRect(-430 + border - 10, -520 + border - 10, 860 - border * 2 + 20, 1040 - border * 2 + 20);
    }
    ctx.restore();

    ctx.save();
    ctx.translate(1030, 1070);
    ctx.rotate(0.055);
    ctx.shadowColor = "rgba(42,33,22,.16)";
    ctx.shadowBlur = 40;
    ctx.shadowOffsetY = 18;
    ctx.fillStyle = "#fbf7ed";
    ctx.fillRect(-300, -270, 600, 540);
    ctx.shadowColor = "transparent";
    ctx.fillStyle = "#77786f";
    ctx.font = "16px Consolas, monospace";
    ctx.textAlign = "left";
    ctx.fillText("STORY CARD / 忆层", -245, -208);
    ctx.fillStyle = "#1c1d19";
    ctx.font = "500 45px 'Songti SC', serif";
    const lines = wrapText(ctx, safeStory(), 500, 2);
    lines.forEach((line, index) => ctx.fillText(line, -245, -105 + index * 60));
    ctx.fillStyle = "#77786f";
    ctx.font = "22px 'Songti SC', serif";
    ctx.fillText("照片与故事，只在你的生活里继续。", -245, 126);
    ctx.strokeStyle = "rgba(28,29,25,.15)";
    ctx.strokeRect(-300, -270, 600, 540);
    ctx.restore();

    ctx.fillStyle = "#1c1d19";
    ctx.font = "18px Consolas, monospace";
    ctx.textAlign = "left";
    ctx.fillText("YICENG / MEMORY LAYERS", 80, 90);
    ctx.fillStyle = "#595b52";
    ctx.fillText(`${products[state.product].name} · ${state.size} · ${state.materialLabel}`, 80, 126);
    ctx.fillText("LOCAL PREVIEW / 效果参考", 80, canvas.height - 92);

    return new Promise((resolve, reject) => {
      canvas.toBlob((blob) => {
        if (blob) resolve(blob);
        else reject(new Error("Export failed"));
      }, "image/png");
    });
  };

  document.querySelector("[data-download]")?.addEventListener("click", async (event) => {
    const button = event.currentTarget;
    button.disabled = true;
    const original = button.innerHTML;
    button.textContent = "正在生成…";
    try {
      const blob = await drawPreviewImage();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `yiceng-preview-${state.product}-${state.size}.png`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1500);
      notify("效果图已生成并下载");
    } catch (error) {
      console.error(error);
      notify("效果图生成失败，请刷新页面后重试");
    } finally {
      button.disabled = false;
      button.innerHTML = original;
    }
  });

  document.querySelector("[data-copy-order]")?.addEventListener("click", async () => {
    const brief = [
      "【忆层定制需求】",
      `款式：${products[state.product].name}`,
      `尺寸：${state.size}`,
      `材质：${state.materialLabel}`,
      `文字：${safeStory()}`,
      `当前示例价格：¥${state.price} 起（不含运费）`,
      `照片：${state.customPhoto ? "我方已有照片，待通过私密渠道发送" : "尚未上传照片"}`,
      "",
      "备注：请人工确认最终排版、材料、价格、制作周期和收货信息。"
    ].join("\n");

    try {
      await navigator.clipboard.writeText(brief);
      notify("定制需求已复制，可粘贴给店主确认");
    } catch {
      const helper = document.createElement("textarea");
      helper.value = brief;
      helper.style.position = "fixed";
      helper.style.opacity = "0";
      document.body.appendChild(helper);
      helper.select();
      document.execCommand("copy");
      helper.remove();
      notify("定制需求已复制，可粘贴给店主确认");
    }
  });

  form?.addEventListener("submit", (event) => event.preventDefault());

  const requestedProduct = new URLSearchParams(window.location.search).get("product");
  if (requestedProduct && products[requestedProduct]) setProduct(requestedProduct);
  updatePrice();
  updateCopy();
})();
