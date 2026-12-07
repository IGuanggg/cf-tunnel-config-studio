# CF 隧道节点配置生成器

一个纯前端的单页工具：把 Cloudflare Tunnel + VLESS WebSocket 节点的参数，即时生成成 **vless:// 分享链接** 和 **Clash / mihomo 配置片段**。所有计算都在浏览器里完成，不联网、不上传、不留存任何参数。

## 为什么做这个

自建 Cloudflare Tunnel 节点时，最容易出错的两处是：

1. **分享链接的参数拼错**。`security`、`type`、`host`、`sni`、`fp` 少一个或者值写错，客户端不报错，只是连不上，排查很久。
2. **Clash 和 vless 链接的字段名不一致**。链接里是 `security=tls`，Clash 里是 `tls: true` 加 `servername`；WS 的 Host 在链接里是 `host`，在 Clash 里要放进 `ws-opts.headers.Host`。手改一次错一次。

把这两件事做成表单，填完直接拿到两份可粘贴的结果，比对着文档抄字段省事。

## 功能

- 输入域名、端口、UUID、WS 路径、传输方式，实时生成 vless:// 链接
- 同步生成 Clash / mihomo 的 `proxies:` 片段，含 `client-fingerprint` 与 `ws-opts.headers.Host`
- WebSocket 与 gRPC 两种传输都支持
- 一键复制；页面无外部依赖、无统计脚本

## 关于优选 IP

Cloudflare 的优选 IP 用法是：**地址换成优选 IP，SNI 和 Host 保持原域名**。

工具里「域名 / 优选 IP」这一栏就是给这个用的——填优选 IP 时，生成的链接里 `sni` 和 `host` 会自动跟着填成同一个值。如果你的场景是「地址用 IP、SNI 用域名」，请把 SNI 单独改成域名再复制，这是唯一需要手动处理的地方。

## 本地运行

无需构建，起一个静态服务器即可：

```bash
npm start          # 等价于 python3 -m http.server 8000
# 打开 http://127.0.0.1:8000
```

跑自检：

```bash
npm test           # node test.mjs，检查页面骨架与生成逻辑是否完整
```

## 目录结构

```
.
├── index.html      # 单页应用：表单 + 生成逻辑 + 样式
├── package.json    # start / dev / test 脚本
├── test.mjs        # 11 条断言，覆盖标题、输入框、两个生成函数与输出字段
└── README.md
```

## 实现说明

生成逻辑没有引入框架：`buildLink()` 用 `URLSearchParams` 拼查询串，避免手写 `?a=b&c=d` 时漏转义；`buildYaml()` 按传输方式分支输出 `ws-opts` 或 `grpc-opts`。页面加载时先渲染一次默认值，方便直接对照格式。

## 许可

MIT
