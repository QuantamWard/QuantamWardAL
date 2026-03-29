(function () {
  var step = 0;
  var pills = document.querySelectorAll(".wizard-step-pill");
  var panels = document.querySelectorAll(".wizard-panel-step");
  var btnPrev = document.getElementById("wiz-prev");
  var btnNext = document.getElementById("wiz-next");

  function showStep(i) {
    step = Math.max(0, Math.min(i, panels.length - 1));
    pills.forEach(function (p, idx) {
      p.classList.remove("active", "done");
      if (idx < step) p.classList.add("done");
      if (idx === step) p.classList.add("active");
    });
    panels.forEach(function (p, idx) {
      p.hidden = idx !== step;
    });
    if (btnPrev) btnPrev.disabled = step === 0;
    if (btnNext) btnNext.textContent = step === panels.length - 1 ? "Finish" : "Next";
    if (step === panels.length - 1) updateCommands();
  }

  function updateCommands() {
    var base =
      typeof window.QW_LAB_BASE !== "undefined"
        ? window.QW_LAB_BASE
        : "https://raw.githubusercontent.com/QuantamWard/QuantamWardAL/main";
    var installUrl = base + "/install.sh";

    var curlInstall =
      'mkdir -p qw-assessment-lab && cd qw-assessment-lab && curl -fsSL "' +
      installUrl +
      '" -o install.sh && chmod +x install.sh && ./install.sh';

    var el = document.getElementById("cmd-generated");
    if (el) el.textContent = curlInstall;

    var envHint = document.getElementById("env-hint");
    if (envHint) {
      var provider = (document.getElementById("wiz-llm") || {}).value || "openai";
      var keys = {
        openai: "OPENAI_API_KEY=your_key_here",
        anthropic: "ANTHROPIC_API_KEY=your_key_here",
        ollama: "OLLAMA_SERVER_URL=http://host.docker.internal:11434",
      };
      envHint.textContent = keys[provider] || keys.openai;
    }
  }

  document.querySelectorAll(".copy-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var id = btn.getAttribute("data-copy");
      var el = id ? document.getElementById(id) : btn.nextElementSibling;
      var text = el ? el.textContent : "";
      if (el && el.querySelector && el.querySelector("pre")) text = el.querySelector("pre").textContent;
      navigator.clipboard.writeText(text.trim()).then(function () {
        btn.classList.add("copied");
        btn.textContent = "Copied";
        setTimeout(function () {
          btn.classList.remove("copied");
          btn.textContent = "Copy";
        }, 1600);
      });
    });
  });

  if (btnPrev) {
    btnPrev.addEventListener("click", function () {
      showStep(step - 1);
    });
  }
  if (btnNext) {
    btnNext.addEventListener("click", function () {
      if (step < panels.length - 1) showStep(step + 1);
    });
  }

  var osSel = document.getElementById("wiz-os");
  var llmSel = document.getElementById("wiz-llm");
  if (osSel) osSel.addEventListener("change", updateCommands);
  if (llmSel) llmSel.addEventListener("change", updateCommands);

  document.querySelectorAll(".platform-tab").forEach(function (tab) {
    tab.addEventListener("click", function () {
      var plat = tab.getAttribute("data-platform");
      tab.parentElement.querySelectorAll(".platform-tab").forEach(function (t) {
        t.classList.toggle("active", t === tab);
      });
      document.querySelectorAll(".platform-block").forEach(function (b) {
        b.classList.toggle("active", b.getAttribute("data-platform") === plat);
      });
    });
  });

  showStep(0);
})();
