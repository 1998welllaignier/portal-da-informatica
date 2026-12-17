(() => {
  const anel = (pct, r) => { const c = 2 * Math.PI * r; return `<svg viewBox="0 0 ${2 * r + 16} ${2 * r + 16}"><circle class="fundo" cx="${r + 8}" cy="${r + 8}" r="${r}"/><circle class="cheio" cx="${r + 8}" cy="${r + 8}" r="${r}" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - pct / 100)}"/></svg>`; };
  function vira() { document.querySelectorAll(".pp-st-sinais:not(.bento-p)").forEach(box => { box.classList.add("bento-p");
    const bs = [...box.querySelectorAll(".pp-st-s")];
    bs.forEach(b => { const t = b.textContent.trim(); const m = t.match(/^(\S+)\s+(.*)$/u); if (!m) return; const ic = m[1], resto = m[2]; let rot = resto, val = "";
      const dp = resto.indexOf(":"); if (dp > 0) { rot = resto.slice(0, dp); val = resto.slice(dp + 1).trim(); } else { const p = resto.split(" · "); rot = p[0]; val = p.slice(1).join(" · ") || "✔"; }
      const dn = /^Dentro agora/.test(rot) && val.match(/(\d+) de (\d+)/);
      if (dn) { const pct = +dn[2] ? Math.round(dn[1] / dn[2] * 100) : 0; b.classList.add("grande");
        b.innerHTML = `<span class="anel">${anel(pct, 45)}<span class="meio"><b>${pct}%</b></span></span><span class="tx"><small>👥 Dentro agora</small><b>${dn[1]} <span style="font-size:1.2rem">de ${dn[2]}</span></b><em>${val.replace(/^\d+ de \d+\s*·?\s*/, "") || "alunos com o portal aberto"}</em></span>`;
        box.prepend(b); }
      else { if (val.length > 14) b.classList.add("longo"); b.innerHTML = `<i>${ic}</i><small>${rot}</small><b>${val.charAt(0).toUpperCase() + val.slice(1)}</b>`; } }); }); }
  setInterval(vira, 200);
})();
