(function () {
  function uniqueRules(rules) {
    var seen = new Set();
    return rules.filter(function (item) {
      var key = item.join("|");
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }

  function buildDesktopRules(selectedItems, os) {
    return selectedItems.flatMap(function (item) {
      return item.rules[os].map(function (ruleValue) {
        return [item.ruleType, ruleValue, "AI_TOOLS"];
      });
    });
  }

  function buildDomainRules(selectedItems) {
    return selectedItems.flatMap(function (item) {
      return item.rules.map(function (rule) {
        return [rule.type, rule.value, "AI_TOOLS"];
      });
    });
  }

  function formatRule(parts) {
    return "  - " + parts.join(",");
  }

  function yamlEscape(value) {
    var stringValue = String(value == null ? "" : value);
    return JSON.stringify(stringValue);
  }

  function buildYaml(config) {
    var proxyName = config.proxy.name || "ProxyBridge 节点";
    var runtimeMode = config.mode === "global" ? "global" : "rule";
    var domainRules = buildDomainRules(config.selectedWeb.concat(config.selectedDev));
    var desktopRules = buildDesktopRules(config.selectedDesktop, config.os);
    var baseRules = [
      ["DOMAIN-SUFFIX", "local", "DIRECT"],
      ["IP-CIDR", "127.0.0.0/8", "DIRECT", "no-resolve"],
      ["IP-CIDR", "10.0.0.0/8", "DIRECT", "no-resolve"],
      ["IP-CIDR", "172.16.0.0/12", "DIRECT", "no-resolve"],
      ["IP-CIDR", "192.168.0.0/16", "DIRECT", "no-resolve"],
    ];
    var forcedRules = config.forcedTargets.map(function (target) {
      return [target.type, target.value, target.target];
    });
    var finalRule = config.mode === "global" ? ["MATCH", "PROXY"] : ["MATCH", "DIRECT"];
    var allRules = uniqueRules(baseRules.concat(forcedRules, domainRules, desktopRules, [finalRule]));

    return [
      "mixed-port: 7890",
      "allow-lan: false",
      "mode: " + runtimeMode,
      "log-level: info",
      "",
      "proxies:",
      "  - name: " + yamlEscape(proxyName),
      "    type: socks5",
      "    server: " + yamlEscape(config.proxy.server),
      "    port: " + Number(config.proxy.port),
      config.proxy.username ? "    username: " + yamlEscape(config.proxy.username) : null,
      config.proxy.password ? "    password: " + yamlEscape(config.proxy.password) : null,
      "    udp: " + (config.proxy.udp ? "true" : "false"),
      "",
      "proxy-groups:",
      "  - name: PROXY",
      "    type: select",
      "    proxies:",
      "      - " + yamlEscape(proxyName),
      "      - DIRECT",
      "  - name: AI_TOOLS",
      "    type: select",
      "    proxies:",
      "      - PROXY",
      "      - " + yamlEscape(proxyName),
      "      - DIRECT",
      "",
      "rules:",
    ]
      .concat(allRules.map(formatRule))
      .filter(Boolean)
      .join("\n");
  }

  window.ProxyBridgeYaml = {
    buildYaml: buildYaml,
  };
})();
