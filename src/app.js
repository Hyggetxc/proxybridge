(function () {
  var locale = "zh-CN";
  var messages = window.ProxyBridgeMessages[locale];
  var catalog = window.ProxyBridgeCatalog;
  var parser = window.ProxyBridgeParser;
  var yamlBuilder = window.ProxyBridgeYaml;

  var state = {
    rawInput: "",
    proxy: parser.buildDefaultProxy(),
    parseState: "empty",
    os: "macos",
    mode: "recommended",
    currentStep: "import",
    selections: {
      desktop: {},
      web: {},
      dev: {},
    },
    lastMode: "recommended",
  };

  var sampleInput = "socks5://demo_user_001:demo_pass_001@203.0.113.10:12001#us-demo-node";

  function getMessage(path) {
    return path.split(".").reduce(function (result, key) {
      return result && result[key];
    }, messages);
  }

  function initSelections() {
    ["desktop", "web", "dev"].forEach(function (group) {
      catalog[group].forEach(function (item) {
        state.selections[group][item.id] = item.defaultSelected;
      });
    });
  }

  function resetSelectionsToRecommended() {
    ["desktop", "web", "dev"].forEach(function (group) {
      catalog[group].forEach(function (item) {
        state.selections[group][item.id] = item.defaultSelected;
      });
    });
  }

  function resetSelectionsToEmpty() {
    ["desktop", "web", "dev"].forEach(function (group) {
      catalog[group].forEach(function (item) {
        state.selections[group][item.id] = false;
      });
    });
  }

  function applyMessages() {
    document.querySelectorAll("[data-i18n]").forEach(function (node) {
      var value = getMessage(node.dataset.i18n);
      if (typeof value === "string") {
        node.textContent = value;
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (node) {
      var placeholderValue = getMessage(node.dataset.i18nPlaceholder);
      if (typeof placeholderValue === "string") {
        node.setAttribute("placeholder", placeholderValue);
      }
    });
  }

  function getStepCompletion() {
    var validation = parser.validateNormalizedProxy(state.proxy, getMessage);
    return {
      import: validation.isValid,
      routing: validation.isValid,
      export: validation.isValid,
      guide: false,
    };
  }

  function syncStepPanelHeight() {
    var workflowShell = document.querySelector(".workflow-shell");
    var importPanel = document.querySelector('[data-step-panel="import"]');
    if (!workflowShell || !importPanel) return;

    if (window.innerWidth <= 720) {
      workflowShell.style.removeProperty("--step-panel-height");
      return;
    }

    var wasHidden = importPanel.hidden;
    var previousStyles = {
      position: importPanel.style.position,
      visibility: importPanel.style.visibility,
      pointerEvents: importPanel.style.pointerEvents,
      width: importPanel.style.width,
      zIndex: importPanel.style.zIndex,
    };

    if (wasHidden) {
      importPanel.hidden = false;
      importPanel.style.position = "absolute";
      importPanel.style.visibility = "hidden";
      importPanel.style.pointerEvents = "none";
      importPanel.style.zIndex = "-1";
      importPanel.style.width = workflowShell.clientWidth - 56 + "px";
    }

    var height = importPanel.offsetHeight;

    if (wasHidden) {
      importPanel.hidden = true;
      importPanel.style.position = previousStyles.position;
      importPanel.style.visibility = previousStyles.visibility;
      importPanel.style.pointerEvents = previousStyles.pointerEvents;
      importPanel.style.width = previousStyles.width;
      importPanel.style.zIndex = previousStyles.zIndex;
    }

    if (height > 0) {
      workflowShell.style.setProperty("--step-panel-height", height + "px");
    }
  }

  function setActiveStep(step) {
    state.currentStep = step;

    document.querySelectorAll("[data-step-panel]").forEach(function (panel) {
      var active = panel.dataset.stepPanel === step;
      panel.hidden = !active;
      panel.classList.toggle("active", active);
    });

    var completion = getStepCompletion();
    document.querySelectorAll("[data-step-target]").forEach(function (control) {
      var isActive = control.dataset.stepTarget === step;
      control.classList.toggle("active", isActive);
      if (control.classList.contains("step-tab")) {
        control.setAttribute("aria-selected", isActive ? "true" : "false");
        control.classList.toggle("completed", Boolean(completion[control.dataset.stepTarget]));
      }
    });
  }

  function setChoiceCardState(name) {
    document.querySelectorAll('input[name="' + name + '"]').forEach(function (input) {
      var option = input.closest(".selection-option");
      if (option) {
        option.classList.toggle("selected", input.checked);
      }
    });
  }

  function normalizeNameIfMissing(proxy) {
    if (proxy.name || !proxy.server || !proxy.port) return;
    proxy.name = "socks5-" + proxy.server + ":" + proxy.port;
  }

  function syncFormFields() {
    document.getElementById("field-name").value = state.proxy.name;
    document.getElementById("field-type").value = "S5";
    document.getElementById("field-server").value = state.proxy.server;
    document.getElementById("field-port").value = state.proxy.port;
    document.getElementById("field-username").value = state.proxy.username;
    document.getElementById("field-password").value = state.proxy.password;
    document.getElementById("field-udp").checked = Boolean(state.proxy.udp);
  }

  function updateParseStatus() {
    var badge = document.getElementById("parse-badge");
    var message = document.getElementById("parse-message");
    var statusMap = {
      empty: ["badge-neutral", getMessage("status.empty"), getMessage("status.emptyMessage")],
      success: ["badge-success", getMessage("status.success"), getMessage("status.successMessage")],
      partial: ["badge-warning", getMessage("status.partial"), getMessage("status.partialMessage")],
      error: ["badge-danger", getMessage("status.error"), getMessage("status.errorMessage")],
    };
    var tuple = statusMap[state.parseState];
    badge.className = "badge " + tuple[0];
    badge.textContent = tuple[1];
    message.textContent = tuple[2];
  }

  function renderSelectionGroup(groupKey, title) {
    var wrapper = document.createElement("section");
    wrapper.className = "routing-section routing-option-group";
    wrapper.innerHTML =
      "<h4>" +
      title +
      "</h4>" +
      '<div class="routing-row-body">' +
      '<div class="group-items"></div>' +
      "</div>";

    var itemsWrap = wrapper.querySelector(".group-items");
    catalog[groupKey].forEach(function (item) {
      var checked = shouldItemBeChecked(groupKey, item);
      var row = document.createElement("label");
      row.className = "selection-option item-row";
      row.innerHTML =
        '<input type="checkbox" data-group="' +
        groupKey +
        '" data-id="' +
        item.id +
        '"' +
        (checked ? " checked" : "") +
        ">" +
        '<span class="option-label item-label">' +
        item.label +
        "</span>";
      itemsWrap.appendChild(row);
    });

    return wrapper;
  }

  function renderSelectionGroups() {
    var root = document.getElementById("selection-groups");
    var globalNote = document.getElementById("routing-global-note");
    root.innerHTML = "";

    if (state.mode === "global") {
      root.hidden = true;
      globalNote.hidden = false;
      return;
    }

    root.hidden = false;
    globalNote.hidden = true;
    root.appendChild(renderSelectionGroup("desktop", "桌面应用"));
    root.appendChild(renderSelectionGroup("web", "AI 网站 / API"));
    root.appendChild(renderSelectionGroup("dev", "开发工具"));

    root.querySelectorAll('input[type="checkbox"]').forEach(function (input) {
      input.addEventListener("change", function () {
        state.selections[input.dataset.group][input.dataset.id] = input.checked;
        state.mode = "custom";
        var customMode = document.querySelector('input[name="mode"][value="custom"]');
        customMode.checked = true;
        setChoiceCardState("mode");
        renderSelectionGroups();
        renderOutput();
      });
    });
  }

  function shouldItemBeChecked(groupKey, item) {
    if (state.mode === "recommended") return item.defaultSelected;
    if (state.mode === "global") return item.defaultSelected;
    return Boolean(state.selections[groupKey][item.id]);
  }

  function getSelectedItems(groupKey) {
    return catalog[groupKey].filter(function (item) {
      return shouldItemBeChecked(groupKey, item);
    });
  }

  function getSummaryRows(validation) {
    var selectedCount = getSelectedItems("desktop").length + getSelectedItems("web").length + getSelectedItems("dev").length;
    return [
      [getMessage("summary.client"), getMessage("labels.clientName")],
      [getMessage("summary.os"), state.os === "macos" ? "macOS" : "Windows"],
      [
        getMessage("summary.mode"),
        state.mode === "global"
          ? getMessage("labels.globalMode")
          : state.mode === "recommended"
            ? getMessage("labels.recommendedMode")
            : getMessage("labels.customMode"),
      ],
      [getMessage("summary.node"), state.proxy.name || "—"],
      [getMessage("summary.selected"), selectedCount + " 项"],
      ["校验状态", validation.isValid ? "已通过" : validation.errors[0]],
    ];
  }

  function buildExportModel(validation) {
    return {
      targetClient: "clash-verge-rev",
      os: state.os,
      mode: state.mode,
      selectedDesktop: getSelectedItems("desktop"),
      selectedWeb: getSelectedItems("web"),
      selectedDev: getSelectedItems("dev"),
      forcedTargets: catalog.forcedTargets,
      proxy: {
        name: state.proxy.name,
        server: state.proxy.server,
        port: state.proxy.port,
        username: state.proxy.username,
        password: state.proxy.password,
        udp: state.proxy.udp,
      },
      validation: validation,
    };
  }

  function renderGuide() {
    var guideGrid = document.getElementById("guide-grid");
    guideGrid.innerHTML = "";
    messages.guide.items.forEach(function (item, index) {
      var card = document.createElement("article");
      card.className = "guide-card";
      card.innerHTML =
        '<span class="guide-index">' +
        (index + 1) +
        "</span>" +
        "<h4>" +
        item.title +
        "</h4>" +
        "<p>" +
        item.body +
        "</p>" +
        "<ul>" +
        item.bullets
          .map(function (bullet) {
            return "<li>" + bullet + "</li>";
          })
          .join("") +
        "</ul>";
      guideGrid.appendChild(card);
    });
  }

  function renderOutput() {
    normalizeNameIfMissing(state.proxy);
    syncFormFields();
    updateParseStatus();

    var validation = parser.validateNormalizedProxy(state.proxy, getMessage);
    var exportModel = buildExportModel(validation);
    var yaml = validation.isValid
      ? yamlBuilder.buildYaml(exportModel)
      : [
          "# ProxyBridge",
          "# 请先补全以下字段后再导出：",
        ]
          .concat(validation.errors.map(function (error) {
            return "# - " + error;
          }))
          .join("\n");

    document.getElementById("yaml-preview").textContent = yaml;

    var badge = document.getElementById("validation-badge");
    badge.className = "badge " + (validation.isValid ? "badge-success" : "badge-warning");
    badge.textContent = validation.isValid ? getMessage("export.preview.valid") : getMessage("export.preview.invalid");

    var summary = document.getElementById("summary-list");
    summary.innerHTML = "";
    getSummaryRows(validation).forEach(function (row) {
      var item = document.createElement("div");
      var key = document.createElement("span");
      var value = document.createElement("strong");
      item.className = "summary-item";
      key.className = "summary-key";
      value.className = "summary-value";
      key.textContent = row[0];
      value.textContent = row[1];
      item.appendChild(key);
      item.appendChild(value);
      summary.appendChild(item);
    });

    document.getElementById("copy-yaml").disabled = !validation.isValid;
    document.getElementById("download-yaml").disabled = !validation.isValid;
    document.getElementById("copy-yaml").dataset.yaml = yaml;
    document.getElementById("download-yaml").dataset.yaml = yaml;

    var importMeta = document.getElementById("step-import-meta");
    if (importMeta) {
      importMeta.textContent = validation.isValid ? "字段已齐，可以进入下一步设置规则。" : validation.errors[0];
    }

    document.querySelectorAll(".step-tab").forEach(function (tab) {
      var completion = getStepCompletion();
      tab.classList.toggle("completed", Boolean(completion[tab.dataset.stepTarget]));
    });

    syncStepPanelHeight();
  }

  function updateFromRawInput(value) {
    state.rawInput = value;
    var parsed = parser.parseRawInput(value);
    state.proxy = Object.assign(parser.buildDefaultProxy(), parsed.proxy);
    state.parseState = parsed.parseState;
    renderOutput();
  }

  function bindEvents() {
    document.getElementById("raw-input").addEventListener("input", function (event) {
      updateFromRawInput(event.target.value);
    });

    document.getElementById("fill-sample").addEventListener("click", function () {
      document.getElementById("raw-input").value = sampleInput;
      updateFromRawInput(sampleInput);
    });

    document.getElementById("clear-raw").addEventListener("click", function () {
      document.getElementById("raw-input").value = "";
      updateFromRawInput("");
    });

    document.getElementById("normalized-form").addEventListener("input", function () {
      state.proxy = {
        name: document.getElementById("field-name").value.trim(),
        type: "socks5",
        server: document.getElementById("field-server").value.trim(),
        port: document.getElementById("field-port").value.trim(),
        username: document.getElementById("field-username").value.trim(),
        password: document.getElementById("field-password").value.trim(),
        udp: document.getElementById("field-udp").checked,
        source: state.proxy.source,
      };
      state.parseState = parser.parseRawInput(document.getElementById("raw-input").value).parseState;
      renderOutput();
    });

    document.querySelectorAll('input[name="os"]').forEach(function (input) {
      input.addEventListener("change", function () {
        state.os = input.value;
        setChoiceCardState("os");
        renderOutput();
      });
    });

    document.querySelectorAll('input[name="mode"]').forEach(function (input) {
      input.addEventListener("change", function () {
        var previousMode = state.mode;
        state.mode = input.value;
        if (state.mode === "recommended" && previousMode !== "recommended") {
          resetSelectionsToRecommended();
        }
        if (state.mode === "custom" && previousMode !== "custom") {
          resetSelectionsToEmpty();
        }
        state.lastMode = previousMode;
        setChoiceCardState("mode");
        renderSelectionGroups();
        renderOutput();
      });
    });

    document.querySelectorAll("[data-step-target]").forEach(function (control) {
      control.addEventListener("click", function () {
        setActiveStep(control.dataset.stepTarget);
      });
    });

    document.querySelectorAll("[data-step-next]").forEach(function (control) {
      control.addEventListener("click", function () {
        setActiveStep(control.dataset.stepNext);
      });
    });

    document.querySelectorAll("[data-step-prev]").forEach(function (control) {
      control.addEventListener("click", function () {
        setActiveStep(control.dataset.stepPrev);
      });
    });

    document.getElementById("copy-yaml").addEventListener("click", function (event) {
      var yaml = event.currentTarget.dataset.yaml;
      if (!navigator.clipboard) {
        alert(getMessage("actions.copiedFallback"));
        return;
      }
      navigator.clipboard.writeText(yaml).then(function () {
        alert(getMessage("actions.copied"));
      });
    });

    document.getElementById("download-yaml").addEventListener("click", function (event) {
      var yaml = event.currentTarget.dataset.yaml;
      var blob = new Blob([yaml], { type: "text/yaml;charset=utf-8" });
      var url = URL.createObjectURL(blob);
      var anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = "proxybridge-clash-verge.yaml";
      anchor.click();
      URL.revokeObjectURL(url);
      alert(getMessage("actions.downloaded"));
    });

    window.addEventListener("resize", syncStepPanelHeight);
  }

  function init() {
    initSelections();
    applyMessages();
    setChoiceCardState("os");
    setChoiceCardState("mode");
    renderSelectionGroups();
    renderGuide();
    renderOutput();
    setActiveStep(state.currentStep);
    bindEvents();
  }

  init();
})();
