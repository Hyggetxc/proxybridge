(function () {
  function buildDefaultProxy() {
    return {
      name: "",
      type: "socks5",
      server: "",
      port: "",
      username: "",
      password: "",
      udp: false,
      source: "",
    };
  }

  function safeDecodeBase64(value) {
    try {
      return atob(value);
    } catch (error) {
      return "";
    }
  }

  function buildName(proxy, remarks) {
    if (proxy.name) return proxy.name;
    if (remarks) return decodeURIComponent(remarks.replace(/\+/g, " "));
    if (proxy.server && proxy.port) return "socks5-" + proxy.server + ":" + proxy.port;
    return "";
  }

  function parseStructuredText(raw) {
    var proxy = buildDefaultProxy();
    var lines = raw
      .split(/\n+/)
      .map(function (line) {
        return line.trim();
      })
      .filter(Boolean);

    var patterns = [
      { key: "server", regex: /^(?:代理地址|服务器|host|server)\s*[:：]\s*(.+)$/i },
      { key: "port", regex: /^(?:代理端口|端口|port)\s*[:：]\s*(\d+)$/i },
      { key: "username", regex: /^(?:代理账号|账号|用户名|user|username)\s*[:：]\s*(.+)$/i },
      { key: "password", regex: /^(?:代理密码|密码|pass|password)\s*[:：]\s*(.+)$/i },
      { key: "name", regex: /^(?:节点名称|备注|remarks|name)\s*[:：]\s*(.+)$/i },
    ];

    lines.forEach(function (line) {
      patterns.forEach(function (pattern) {
        var match = line.match(pattern.regex);
        if (match) proxy[pattern.key] = match[1].trim();
      });
    });

    if (!proxy.server && !proxy.port && !proxy.username && !proxy.password) {
      return null;
    }

    proxy.source = "structured-text";
    proxy.name = buildName(proxy);
    return proxy;
  }

  function parseDecodedPayload(decoded, meta) {
    var proxy = buildDefaultProxy();
    var atIndex = decoded.lastIndexOf("@");
    var credentialPart = atIndex > -1 ? decoded.slice(0, atIndex) : "";
    var endpointPart = atIndex > -1 ? decoded.slice(atIndex + 1) : decoded;
    var endpointIndex = endpointPart.lastIndexOf(":");

    if (endpointIndex === -1) return null;

    proxy.server = endpointPart.slice(0, endpointIndex).trim();
    proxy.port = endpointPart.slice(endpointIndex + 1).trim();

    if (credentialPart) {
      var credentialIndex = credentialPart.indexOf(":");
      if (credentialIndex > -1) {
        proxy.username = credentialPart.slice(0, credentialIndex);
        proxy.password = credentialPart.slice(credentialIndex + 1);
      }
    }

    proxy.source = meta.source;
    proxy.name = buildName(proxy, meta.remarks);
    return proxy;
  }

  function parseUri(raw) {
    var proxy = buildDefaultProxy();
    var match = raw.match(/^(socks5?|socks):\/\/([^?#]+)(?:\?([^#]+))?(?:#(.+))?$/i);

    if (!match) return null;

    var payload = match[2].trim();
    var query = new URLSearchParams(match[3] || "");
    var hashName = match[4] ? decodeURIComponent(match[4]) : "";
    var remarks = query.get("remarks") || query.get("remark") || "";

    if (payload && !payload.includes("@") && /^[A-Za-z0-9+/=._-]+$/.test(payload)) {
      var decoded = safeDecodeBase64(payload);
      if (decoded.includes("@") && decoded.includes(":")) {
        var decodedResult = parseDecodedPayload(decoded, {
          source: "encoded-uri",
          remarks: remarks || hashName,
        });
        if (decodedResult) return decodedResult;
      }
    }

    try {
      var url = new URL(raw.replace(/^socks:\/\//i, "http://").replace(/^socks5:\/\//i, "http://"));
      proxy.server = url.hostname;
      proxy.port = url.port;
      proxy.username = decodeURIComponent(url.username || "");
      proxy.password = decodeURIComponent(url.password || "");
      proxy.source = "plaintext-uri";
      proxy.name = buildName(proxy, remarks || hashName);
      return proxy;
    } catch (error) {
      return null;
    }
  }

  function summarizeState(proxy) {
    var hasServer = Boolean(proxy.server);
    var hasPort = Boolean(proxy.port);
    var hasCredentialPair = (!proxy.username && !proxy.password) || (proxy.username && proxy.password);

    if (hasServer && hasPort && hasCredentialPair) {
      return { state: "success", messageKey: "status.successMessage" };
    }

    if (hasServer || hasPort || proxy.username || proxy.password) {
      return { state: "partial", messageKey: "status.partialMessage" };
    }

    return { state: "error", messageKey: "status.errorMessage" };
  }

  function parseRawInput(raw) {
    if (!raw || !raw.trim()) {
      return {
        proxy: buildDefaultProxy(),
        parseState: "empty",
        messageKey: "status.emptyMessage",
      };
    }

    var structured = parseStructuredText(raw.trim());
    var parsed = structured || parseUri(raw.trim());

    if (!parsed) {
      return {
        proxy: buildDefaultProxy(),
        parseState: "error",
        messageKey: "status.errorMessage",
      };
    }

    var summary = summarizeState(parsed);
    return {
      proxy: parsed,
      parseState: summary.state,
      messageKey: summary.messageKey,
    };
  }

  function validateNormalizedProxy(proxy, getMessage) {
    var errors = [];
    var port = Number(proxy.port);

    if (!proxy.server.trim()) errors.push(getMessage("validation.missing"));
    if (!proxy.port || Number.isNaN(port) || port < 1 || port > 65535) {
      errors.push(getMessage("validation.invalidPort"));
    }

    var hasUsername = Boolean(proxy.username.trim());
    var hasPassword = Boolean(proxy.password.trim());
    if ((hasUsername || hasPassword) && !(hasUsername && hasPassword)) {
      errors.push(getMessage("validation.pairedCredentials"));
    }

    return {
      isValid: errors.length === 0,
      errors: Array.from(new Set(errors)),
    };
  }

  window.ProxyBridgeParser = {
    buildDefaultProxy: buildDefaultProxy,
    parseRawInput: parseRawInput,
    validateNormalizedProxy: validateNormalizedProxy,
  };
})();
