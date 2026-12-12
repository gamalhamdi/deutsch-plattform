/* توليد PDF من محتوى الجزء — رسم على canvas ثم تغليفه في ملف PDF */
(function () {
  var W = 1240, H = 1754, M = 92;              /* A4 عند 150dpi */
  var PW = 595.28, PH = 841.89;                /* مقاس A4 بالنقاط */
  var INK = "#101418", MUTED = "#5d6a74", GOLD = "#8f6420", LINE = "#d7cfbd";
  var AR = "'Cairo','Segoe UI',sans-serif", DE = "'Lora',Georgia,serif";
  var BOTTOM = H - 132;
  function hasAr(s) { return /[\u0600-\u06FF]/.test(s); }

  function Writer() { this.pages = []; this.add(); }
  Writer.prototype.add = function () {
    var c = document.createElement("canvas");
    c.width = W; c.height = H;
    var x = c.getContext("2d");
    x.fillStyle = "#fffdfa"; x.fillRect(0, 0, W, H);
    x.fillStyle = "#101418"; x.fillRect(M, 58, 72, 5);
    x.fillStyle = "#9e3b24"; x.fillRect(M, 63, 72, 5);
    x.fillStyle = "#b07d2b"; x.fillRect(M, 68, 72, 5);
    var p = { c: c, x: x, y: 150 };
    this.pages.push(p);
    this.page = p;
    return p;
  };
  Writer.prototype.need = function (h) { if (this.page.y + h > BOTTOM) this.add(); };

  Writer.prototype.text = function (str, o) {
    o = o || {};
    var size = o.size || 20;
    var fam = o.fam || (hasAr(str) ? AR : DE);
    var weight = o.weight || 400;
    var lh = o.lh || Math.round(size * 1.55);
    var rtl = hasAr(str);
    var maxW = W - M * 2 - (o.indent || 0);
    var words = String(str).split(/\s+/), line = "", lines = [];
    var ctx = this.page.x;
    ctx.font = weight + " " + size + "px " + fam;
    for (var i = 0; i < words.length; i++) {
      var test = line ? line + " " + words[i] : words[i];
      if (ctx.measureText(test).width > maxW && line) { lines.push(line); line = words[i]; }
      else line = test;
    }
    if (line) lines.push(line);
    for (var k = 0; k < lines.length; k++) {
      if (this.page.y + lh > BOTTOM) this.add();
      var x = this.page.x;
      x.font = weight + " " + size + "px " + fam;
      x.fillStyle = o.color || INK;
      x.direction = rtl ? "rtl" : "ltr";
      x.textAlign = rtl ? "right" : "left";
      x.fillText(lines[k], rtl ? (W - M) : (M + (o.indent || 0)), this.page.y + size);
      this.page.y += lh;
    }
    this.page.y += (o.gap || 0);
  };

  Writer.prototype.rule = function (gap) {
    this.need(40);
    var x = this.page.x;
    x.strokeStyle = LINE; x.lineWidth = 1;
    x.beginPath(); x.moveTo(M, this.page.y + 6); x.lineTo(W - M, this.page.y + 6); x.stroke();
    this.page.y += 6 + (gap || 16);
  };
  Writer.prototype.space = function (h) { this.page.y += h; };

  function build(w, spec) {
    w.text(spec.levelLabel + " · " + spec.sectionLabel, { size: 17, weight: 600, color: GOLD, gap: 10 });
    w.text(spec.titleAr, { size: 40, weight: 800, lh: 60, gap: 4 });
    if (spec.titleDe) w.text(spec.titleDe, { size: 25, weight: 600, fam: DE, color: "#242c33", lh: 34, gap: 8 });
    if (spec.sub) w.text(spec.sub, { size: 17, color: MUTED, lh: 29 });
    w.rule(22);

    spec.blocks.forEach(function (b) {
      if (b.type === "h") {
        w.need(90);
        w.text(b.text, { size: 23, weight: 800, lh: 40, gap: 8 });
      } else if (b.type === "de") {
        w.text(b.text, { size: 21, fam: DE, lh: 34, gap: 2 });
      } else if (b.type === "ar") {
        w.text(b.text, { size: 17, color: MUTED, lh: 29, gap: 6 });
      } else if (b.type === "label") {
        w.need(46);
        w.text(b.text, { size: 16, weight: 700, color: GOLD, lh: 28, gap: 4 });
      } else if (b.type === "q") {
        w.need(100);
        w.text(b.n + ". " + b.de, { size: 19, weight: 600, fam: DE, lh: 30, gap: 2 });
        if (b.ar) w.text(b.ar, { size: 15, color: MUTED, lh: 25, gap: 3 });
        (b.options || []).forEach(function (op, i) {
          w.text((i === b.answer ? "✓  " : "·  ") + op, {
            size: 17, fam: DE, lh: 26, indent: 26, gap: 0,
            color: i === b.answer ? "#14503c" : "#3a424a"
          });
        });
        if (b.why) w.text("شرح: " + b.why, { size: 14, color: MUTED, lh: 23, gap: 2 });
        w.space(10);
      } else if (b.type === "kv") {
        w.need(56);
        w.text(b.k, { size: 18, weight: 600, fam: DE, lh: 27, gap: 1 });
        w.text(b.v, { size: 15, color: MUTED, lh: 24, gap: 8 });
      } else if (b.type === "rule") {
        w.rule(12);
      }
    });
  }

  function toBytes(canvas) {
    return new Promise(function (res) {
      canvas.toBlob(function (b) {
        var fr = new FileReader();
        fr.onload = function () { res(new Uint8Array(fr.result)); };
        fr.readAsArrayBuffer(b);
      }, "image/jpeg", 0.86);
    });
  }

  function assemble(images) {
    var enc = new TextEncoder(), parts = [], len = 0, offsets = [];
    function push(d) {
      var b = typeof d === "string" ? enc.encode(d) : d;
      parts.push(b); len += b.length;
    }
    push("%PDF-1.4\n%\xE2\xE3\xCF\xD3\n");
    var objs = [], nPages = images.length, kids = [], i;
    for (i = 0; i < nPages; i++) kids.push((3 + i * 3) + " 0 R");
    objs[1] = "<< /Type /Catalog /Pages 2 0 R >>";
    objs[2] = "<< /Type /Pages /Count " + nPages + " /Kids [" + kids.join(" ") + "] >>";
    for (i = 0; i < nPages; i++) {
      var pn = 3 + i * 3, cn = pn + 1, imn = pn + 2;
      objs[pn] = "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 " + PW + " " + PH + "] /Resources << /XObject << /Im0 " + imn + " 0 R >> >> /Contents " + cn + " 0 R >>";
      objs[cn] = { stream: "q " + PW + " 0 0 " + PH + " 0 0 cm /Im0 Do Q" };
      objs[imn] = { img: images[i] };
    }
    for (var k = 1; k < objs.length; k++) {
      offsets[k] = len;
      var o = objs[k];
      if (typeof o === "string") push(k + " 0 obj\n" + o + "\nendobj\n");
      else if (o.stream) push(k + " 0 obj\n<< /Length " + o.stream.length + " >>\nstream\n" + o.stream + "\nendstream\nendobj\n");
      else if (o.img) {
        push(k + " 0 obj\n<< /Type /XObject /Subtype /Image /Width " + o.img.w + " /Height " + o.img.h +
          " /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length " + o.img.data.length + " >>\nstream\n");
        push(o.img.data);
        push("\nendstream\nendobj\n");
      }
    }
    var xref = len, out = "xref\n0 " + objs.length + "\n0000000000 65535 f \n";
    for (var q = 1; q < objs.length; q++) out += ("0000000000" + offsets[q]).slice(-10) + " 00000 n \n";
    out += "trailer\n<< /Size " + objs.length + " /Root 1 0 R >>\nstartxref\n" + xref + "\n%%EOF";
    push(out);
    var total = 0; parts.forEach(function (p) { total += p.length; });
    var buf = new Uint8Array(total), pos = 0;
    parts.forEach(function (p) { buf.set(p, pos); pos += p.length; });
    return new Blob([buf], { type: "application/pdf" });
  }

  async function generate(spec) {
    if (document.fonts && document.fonts.ready) { try { await document.fonts.ready; } catch (e) {} }
    var w = new Writer();
    build(w, spec);
    var imgs = [], total = w.pages.length;
    for (var i = 0; i < total; i++) {
      var p = w.pages[i], x = p.x;
      x.font = "400 15px " + AR; x.fillStyle = "#8b959d";
      x.direction = "rtl"; x.textAlign = "right";
      x.fillText("Deutsch Komplett · صفحة " + (i + 1) + " من " + total, W - M, H - 62);
      x.direction = "ltr"; x.textAlign = "left";
      x.fillText("deutsch-komplett · " + spec.levelLabel + " " + spec.sectionLabel, M, H - 62);
      x.strokeStyle = LINE; x.beginPath(); x.moveTo(M, H - 90); x.lineTo(W - M, H - 90); x.stroke();
      imgs.push({ w: W, h: H, data: await toBytes(p.c) });
    }
    return assemble(imgs);
  }

  window.PdfGen = { generate: generate };
})();
