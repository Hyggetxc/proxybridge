# ProxyBridge

> 导入 Socks5 配置，一键生成 Clash 配置文件。

ProxyBridge 是一个本地优先的静态前端工具，面向 AI 与编程场景，把供应商提供的 Socks5 / SOCKS 配置解析、纠偏、规则化后，导出为可导入 Clash Verge Rev 的本地 YAML 文件。

## 在线访问

[https://hyggetxc.github.io/proxybridge/](https://hyggetxc.github.io/proxybridge/)

## 功能

- 支持 3 类输入
  - 编码链接
  - 明文 URI
  - 代理地址 / 端口 / 账号 / 密码文本
- 双栏解析与纠偏
  - 左侧粘贴原始配置
  - 右侧查看并修改标准化字段
- 支持按系统生成规则
  - macOS
  - Windows
- 支持 3 种代理模式
  - 全局代理
  - AI / 编程推荐
  - 自定义勾选
- 导出 Clash Verge Rev 本地 YAML
- 页面内置导入、验证与排障教程

## 使用方式

这是一个纯静态项目，不依赖构建工具。

直接打开 [`index.html`](./index.html)，或在本地启动简单静态服务：

```bash
python3 -m http.server 4173
```

然后访问：

```text
http://127.0.0.1:4173
```

## 页面流程

1. 导入原始 Socks5 配置
2. 查看解析结果并手动修正
3. 选择电脑系统与代理范围
4. 预览并下载 YAML
5. 按教程导入 Clash Verge Rev 并验证出口 IP

## 仓库结构

```text
.
├── index.html
├── src
│   ├── app.js
│   ├── styles.css
│   ├── data
│   │   ├── catalog.js
│   │   └── messages.js
│   └── lib
│       ├── parser.js
│       └── yaml.js
└── openspec
```

## 相关链接

- Clash Verge Rev: [github.com/clash-verge-rev/clash-verge-rev](https://github.com/clash-verge-rev/clash-verge-rev)
- OpenSpec change: [`openspec/changes/init-proxy-config-builder`](./openspec/changes/init-proxy-config-builder)
