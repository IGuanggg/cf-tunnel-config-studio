import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('./index.html', import.meta.url), 'utf8');

// 页面骨架
assert.match(html, /<title>CF 隧道节点配置生成器<\/title>/, '标题缺失');
assert.match(html, /id="host"/, '缺少域名输入框');
assert.match(html, /id="uuid"/, '缺少 UUID 输入框');
assert.match(html, /id="path"/, '缺少 WS 路径输入框');

// 生成逻辑
assert.match(html, /function buildLink\(\)/, '缺少 vless 链接生成函数');
assert.match(html, /function buildYaml\(\)/, '缺少 Clash 配置生成函数');
assert.match(html, /vless:\/\/'\+uuid\+'@'/, 'vless 链接拼接不符合预期');
assert.match(html, /type: vless/, 'Clash 输出缺少 vless 类型');
assert.match(html, /ws-opts/, 'Clash 输出缺少 ws-opts');
assert.match(html, /client-fingerprint: chrome/, 'Clash 输出缺少指纹');

// 纯静态，不应有外部请求或统计脚本
assert.doesNotMatch(html, /<script[^>]+src=/, '不应依赖外部脚本');
assert.doesNotMatch(html, /google-analytics|baidu\.com\/hm\.js/, '不应带统计脚本');

console.log('ok: 11 assertions passed');
