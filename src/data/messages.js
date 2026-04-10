(function () {
  window.ProxyBridgeMessages = {
    "zh-CN": {
      brand: {
        title: "代理桥",
      },
      nav: {
        import: "导入配置",
        routing: "代理范围",
        export: "导出 YAML",
        guide: "导入教程",
      },
      workflow: {
        kicker: "Workflow",
        title: "按步骤完成配置生成",
        note: "当前只显示一个步骤，完成后切到下一步，不再需要长页面滚动。",
      },
      stepTabs: {
        import: "解析并纠偏",
        routing: "系统与勾选项",
        export: "预览并下载",
        guide: "导入与验证",
      },
      hero: {
        kicker: "本地处理，不上传你的代理配置",
        title: "导入 S5 / SOCKS 配置，一键生成 Clash Verge Rev 可用 YAML",
        description:
          "粘贴供应商给你的链接或参数，校对解析结果，勾选你要走代理的 AI 工具，然后下载本地 .yaml 文件。",
        primaryAction: "开始生成",
        secondaryAction: "查看教程",
      },
      trust: {
        local: "本地解析",
        correction: "双栏纠偏",
        yaml: "本地 YAML 下载",
      },
      sections: {
        import: {
          kicker: "Step 1",
          title: "原始输入 + 解析结果双栏",
          note: "左侧贴原始内容，右侧直接修正字段，所见即所得。",
        },
        routing: {
          kicker: "Step 2",
          title: "系统与代理范围",
          note: "桌面应用规则按操作系统生成，网站与 API 规则跨平台通用。",
        },
        export: {
          kicker: "Step 3",
          title: "导出 Clash Verge Rev 本地 YAML",
          note: "先预览，再复制或下载本地 .yaml 文件。",
        },
        guide: {
          kicker: "Step 4",
          title: "导入与验证教程",
          note: "导入 -> 启用 -> 验证 -> 排查，形成完整闭环。",
        },
      },
      import: {
        raw: {
          title: "原始输入",
          sample: "填入示例",
          clear: "清空",
          placeholder:
            "支持 socks://BASE64...?remarks=...\n支持 socks://user:pass@host:port\n支持 代理地址/端口/账号/密码 文本",
        },
        normalized: {
          title: "解析结果",
          caption: "支持手动修正",
        },
      },
      fields: {
        name: "IP 备注",
        type: "协议类型",
        server: "代理地址",
        port: "代理端口",
        username: "代理账号",
        password: "代理密码",
        udp: "UDP 转发",
        udpHint:
          "常见 AI 网页、API 和桌面应用场景不需要 UDP。只有服务商明确支持 UDP，或你有已知 UDP 场景时再开启。",
      },
      routing: {
        os: {
          title: "你的电脑系统",
        },
        mode: {
          title: "代理范围",
          global: {
            title: "全局代理",
            description: "所有未命中的流量也走代理，最省心。",
          },
          recommended: {
            title: "AI / 编程推荐",
            description: "默认选中主流 AI 工具，其他流量直连。",
          },
          custom: {
            title: "自定义",
            description: "自己勾选桌面应用、网站和 API。",
          },
        },
        hiddenHint: "系统会自动把 www.ipipseek.com 加入代理验证通道，用于导入后确认当前出口 IP。",
        globalHint: "当前为全局代理模式，所有未命中的流量也会走代理，因此无需继续勾选桌面应用、AI 网站或开发工具。",
        restore: "恢复推荐",
        selectAll: "全选当前分组",
        clearAll: "清空当前分组",
      },
      export: {
        summary: {
          title: "配置概览",
          hiddenTargetLabel: "系统保底验证目标",
        },
        actions: {
          copy: "复制 YAML",
          download: "下载 .yaml",
        },
        preview: {
          title: "YAML 预览",
          invalid: "待补全必填字段",
          valid: "可以导出",
        },
      },
      status: {
        empty: "等待输入",
        emptyMessage: "粘贴配置后会自动识别格式并显示解析状态。",
        success: "解析完成",
        successMessage: "关键字段已齐，可继续生成配置。",
        partial: "部分识别",
        partialMessage: "已识别部分字段，请补全缺失项后继续。",
        error: "识别失败",
        errorMessage: "当前内容无法完整识别，请检查原始格式或手动修正。",
      },
      validation: {
        missing: "请补全服务器与端口",
        invalidPort: "端口必须为 1-65535 的数字",
        pairedCredentials: "用户名和密码需同时填写，或同时留空",
      },
      summary: {
        client: "导出客户端",
        os: "目标系统",
        mode: "代理模式",
        node: "节点名称",
        selected: "已选目标",
        hidden: "隐藏系统规则",
      },
      guide: {
        items: [
          {
            title: "导入到 Clash Verge Rev",
            body: "打开 Profiles，导入本地 YAML 文件，然后选中刚下载的配置。",
            bullets: ["下载本页导出的 .yaml 文件", "在 Clash Verge Rev 中导入本地文件", "确认当前配置已切换到 ProxyBridge 生成的文件"],
          },
          {
            title: "启用配置",
            body: "导入后先确认当前模式，再按需开启系统代理或 TUN。",
            bullets: ["全局代理模式导出后会让所有流量走代理", "推荐 / 自定义模式请保持规则模式", "浏览器或系统没有接管时，可尝试开启系统代理或 TUN", "更新配置后，建议在 Clash Verge 中重新选中或刷新当前配置", "如果相关应用仍报旧错误，完全退出并重新打开 Clash Verge 与相关应用后再试"],
          },
          {
            title: "验证出口 IP",
            body: "打开 www.ipipseek.com，对照页面展示的代理 IP，确认出口地址已经切换。",
            bullets: ["系统已把 www.ipipseek.com 固定加入代理通道", "如果看到的出口 IP 不是目标 IP，先检查当前配置是否启用", "再检查系统代理或 TUN 是否已经打开", "如果 OpenAI 提示 unsupported_country_region_territory，先回到这里确认当前出口国家是否受支持"],
          },
          {
            title: "常见问题",
            body: "如果导入成功但没有生效，优先看下面这几项。",
            bullets: ["账号密码是否输错或漏填", "推荐 / 自定义模式下是否仍在规则模式", "浏览器网页没走代理时先去 ipipseek 验证出口 IP", "如果 OpenAI 报 unsupported_country_region_territory，通常表示当前出口地区不受支持或本次请求没有走到正确代理", "修改配置后如果 Codex 或 Clash Verge 仍报旧错误，完全退出并重新打开后再试", "桌面应用分流依赖系统环境，命中异常时先确认应用已在代理组中"],
          },
        ],
      },
      labels: {
        clientName: "Clash Verge Rev",
        globalMode: "全局代理",
        recommendedMode: "AI / 编程推荐",
        customMode: "自定义",
        hiddenRule: "www.ipipseek.com（固定）",
      },
      actions: {
        copied: "YAML 已复制到剪贴板",
        copiedFallback: "当前环境不支持自动复制，请手动复制预览内容",
        downloaded: "已生成本地 YAML 文件",
        toStep2: "继续到 Step 2",
        toStep3: "继续到 Step 3",
        toStep4: "继续到 Step 4",
        backToStep1: "返回 Step 1",
        backToStep2: "返回 Step 2",
        backToStep3: "返回 Step 3",
        restart: "回到 Step 1 重新生成",
      },
    },
  };
})();
