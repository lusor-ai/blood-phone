# blood-phone

<p align="center">
  <a href="https://github.com/lusor-ai/blood-phone/actions/workflows/ci.yml"><img src="https://github.com/lusor-ai/blood-phone/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://www.npmjs.com/package/blood-phone"><img src="https://badgen.net/npm/v/blood-phone" alt="npm version"></a>
  <a href="LICENSE"><img src="https://badgen.net/badge/license/MIT/blue" alt="License: MIT"></a>
  <a href="https://blood-lang.org"><img src="https://badgen.net/badge/written%20in/Blood/B91C1C" alt="Written in Blood"></a>
</p>

<p align="center">
  <a href="https://x.com/lusor_ai"><img src="https://shieldcn.dev/badge/Follow_on_X-000000.svg?size=sm&logoColor=fff&logo=x" alt="Follow on X"></a>
  <a href="https://discord.gg/9tET4gQPV4"><img src="https://shieldcn.dev/badge/Join_the_Discord-5865F2.svg?size=sm&logoColor=fff&logo=discord" alt="Join the Discord"></a>
  <a href="https://lusor.ai"><img src="https://shieldcn.dev/badge/Visit_lusor.ai-111111.svg?size=sm&logoColor=fff" alt="Visit lusor.ai"></a>
</p>

<p align="center">
  <a href="#快速开始">快速开始</a> ·
  <a href="#与-appium-410-对比">Appium 对比</a> ·
  <a href="#cli-命令">命令列表</a> ·
  <a href="#mcp-服务器">MCP 配置</a> ·
  <a href="#性能基准">性能基准</a>
</p>

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/lusor-ai/blood-phone) | 
[English](README.md) | 
[Español](https://zdoc.app/es/lusor-ai/blood-phone) | 
[Français](https://zdoc.app/fr/lusor-ai/blood-phone) | 
[日本語](https://zdoc.app/ja/lusor-ai/blood-phone) | 
[한국어](README.ko.md) | 
[Português](https://zdoc.app/pt/lusor-ai/blood-phone) | 
[Русский](https://zdoc.app/ru/lusor-ai/blood-phone) | 
**简体中文**

![blood-phone: 在终端控制 iPhone 和 Android 手机](.github/assets/blood-phone-hero.jpg)

首个使用 Blood 语言编写的手机控制工具。体积仅 1.53 MiB 的纯 Blood 单一二进制文件，支持通过终端或 MCP 控制 Android 与 iPhone 设备，在 iOS 27+ 上无需 Xcode。

`blood-phone` 不依赖任何第三方 Blood 包，不含 `std.Unsafe`，不含 C FFI，也不包含 Blood TLS 或加密代码。它使用 Blood `0.0.22` 编译为单一原生可执行文件，冷启动中位数 1.17 ms，提供代际 `{ ref, seq }` 快照引用、Markdown 屏幕输出以及内置 stdio JSON-RPC 2.0 MCP 服务器。

- **二进制体积:** 精简后 1.53 MiB (`1,605,008` 字节，Linux x86_64)
- **冷启动时间:** 中位数 1.17 ms (`--version`，25 次运行)
- **依赖情况:** 0 个外部 Blood 包、0 处 `std.Unsafe`、0 处 C FFI、0 行 Blood TLS
- **支持协议:** 固定参数本地 Android `adb` (手机、平板、Android TV、Fire TV、Wear OS)、免 Xcode 的 iOS 27+ 配套 `phone` 助手 (USB、Wi-Fi、Tailscale)、原生 `vphone` 3.x (`3.6.0`) / `vphone-blood` Unix 域套接字 (`~/.vphone/machines/*/vphone.sock`、`--vphone-sock`、`VPHONE_SOCK`)、本地回环 HTTP iPhone WebDriverAgent (`--wda-url`) 以及 stdio JSON-RPC 2.0 MCP (12 个工具)

### 与 Appium 4.1.0 对比

| 指标 | Appium 4.1.0 (`xcuitest` + `uiautomator2`) | `blood-phone` 0.4.0 | 差异 |
| --- | ---: | ---: | ---: |
| 安装体积 | 142 MiB (15,419 个文件) | 1.53 MiB (1 个二进制) | 小 93 倍 |
| `--version` 冷启动 (25 次中位数) | 621 ms | 1.17 ms | 快 500 倍以上 |
| 外部依赖包 | 205 个包 | 0 个包 | 零依赖 |

在 Linux x86_64 (AMD EPYC 7F72, Node 22.23.4) 上使用 `npm i --omit=dev --ignore-scripts appium appium-xcuitest-driver appium-uiautomator2-driver` 实测。Appium 是支持多种驱动的完整 WebDriver 服务器；`blood-phone` 在 Android 上使用 `adb`，在免 Xcode 的 iOS 27+ 上使用配套 `phone` 助手，在 iOS 27 之前或模拟器上使用本地回环 WebDriverAgent。启动耗时测量的是 `--version` 进程冷启动时间，并非点击延迟。

> Blood `0.0.22` 目前仍处于 pre-alpha 阶段。如需浏览器 CDP、本地 Live View、录制、应用地图或可选云手机，请使用 Rust 版 [phone-cli](https://github.com/lusor-ai/phone-cli) 或 [lusor.ai](https://lusor.ai)。

## 快速开始

使用 `curl` 安装预编译二进制 (若 `PATH` 中尚未安装 `phone`，同时会自动下载并按 SHA-256 校验配套 `phone` 助手至 `~/.blood-phone/bin/phone`；设置 `BLOOD_PHONE_NO_IOS_HELPER=1` 可跳过)：

```sh
curl -fsSL https://raw.githubusercontent.com/lusor-ai/blood-phone/main/install.sh | sh
```

也可以直接通过 `npx` 运行 (首次连接设备时自动下载并按 SHA-256 校验对应平台的二进制与配套 iOS 27+ 助手)：

```sh
npx -y blood-phone devices
npx -y blood-phone doctor
npx -y blood-phone read -i
```

或安装 MIT 协议的 Pi 扩展与技能 (`pi-blood-phone`，包含 11 个 `blood_phone_*` 工具与 `/blood-phone` 命令)：

```sh
pi install npm:pi-blood-phone
```

检查本地环境并读取手机屏幕：

```bash
blood-phone doctor
blood-phone devices
blood-phone snapshot -i
blood-phone read -i
```

## 从源码构建

需要 Blood `0.0.22` 工具链 (`blood` 位于 `PATH` 中)。

```bash
blood --all-errors check
blood lint
blood test
blood build --release -o ./blood-phone
```

## CLI 命令

![blood-phone 控制 Android 和 iPhone 的终端输出](.github/assets/blood-phone-demo.png)

所有命令默认输出紧凑文本，`read` 默认输出 Markdown。你可以在参数列表任意位置传入 `--format compact`、`--format markdown` (别名 `md`) 或 `--format json` (或 `--json`)。

```bash
# 查看已连接手机与本地驱动状态
blood-phone --version
blood-phone devices --json
blood-phone doctor

# 使用代际 seq 与 e0..eN 引用读取屏幕
blood-phone snapshot -i
blood-phone snapshot --format md
blood-phone read -i

# 按快照引用、坐标或 0 起始实时选择器执行点击或长按
blood-phone tap e4 --seq 1
blood-phone tap 540 659
blood-phone tap --text "Network & internet" --index 0
blood-phone long-tap e4 --seq 1 --ms 800

# 直接指定本地 vphone 3.x 或 vphone-blood Unix 套接字
blood-phone --vphone-sock ~/.vphone/machines/ios27/vphone.sock devices
blood-phone --vphone-sock ~/.vphone/machines/ios27/vphone.sock apps --filter running
blood-phone --vphone-sock ~/.vphone/machines/ios27/vphone.sock apps --bundle-id com.apple.Preferences
blood-phone --vphone-sock ~/.vphone/machines/ios27/vphone.sock snapshot -i

# 向聚焦输入框或指定目标元素输入文本
blood-phone type "wifi"
blood-phone type "wifi" --ref e2 --seq 2 --clear --submit

# 滑动、滚动、按键、打开应用或 URL 以及保存 PNG 截图
blood-phone swipe up --ms 250
blood-phone swipe 540 1600 540 600 --ms 300
blood-phone scroll down --amount 0.4
blood-phone press back
blood-phone press home
blood-phone open com.android.settings
blood-phone open https://example.com
blood-phone screenshot ./screen.png
blood-phone screenshot --base64 --json

# 启动内置纯 Blood stdio MCP 服务器
blood-phone mcp

# 确定性离线 XML 格式化
blood-phone format --file bench/fixtures/medium_feed.xml --format default
blood-phone format --file bench/fixtures/medium_feed.xml --format compact
blood-phone format --file bench/fixtures/medium_feed.xml --format markdown --seq 1
```

### Markdown 输出

`blood-phone read` 与 `blood-phone snapshot --format markdown` 输出整洁的 Markdown，并在多轮操作间保留带编号的 `eN` 引用：

```markdown
# com.android.settings

> seq: 1 | screen: 1080x2400

- [e0] text "Settings"
- **[e1]** button "Network & internet"
```

可交互控件使用加粗引用标签 (`**[e1]**`)，不可交互节点使用普通引用标签 (`[e0]`)。

### 全局参数

| 参数 | 说明 |
| --- | --- |
| `-d`, `--device <id-or-name>` | 当连接多台设备时，按 Android 序列号、iOS 27+ UDID 或设备名、`vphone:<vm>` ID 或本地回环 WDA URL 指定目标设备。 |
| `--vphone-sock <path>` | 指定本地 `vphone` 3.x 或 `vphone-blood` Unix 域套接字 (`vphone.sock`，也支持环境变量 `VPHONE_SOCK`)。 |
| `--wda-url <url>` | 指定 iPhone WebDriverAgent 本地回环 `http://` 地址 (`127.0.0.1`、`localhost` 或 `[::1]`)。 |
| `--session`, `--id <name>` | 跨轮次快照持久化的会话名称 (默认按设备自动分配)。 |
| `--format <fmt>` | 输出格式：`compact`、`markdown` (别名 `md`) 或 `json`。 |
| `--json` | 为所有命令与错误在 stdout 输出严格 JSON。 |
| `-V`, `--version` | 打印版本号。 |
| `-h`, `--help` | 打印根命令或子命令帮助信息。 |

### 命令参考

| 命令 | 摘要 |
| --- | --- |
| `devices` | 列出本地 Android (`adb`)、免 Xcode iOS 27+ (原生助手)、本地 `vphone.sock` 与本地回环 iPhone (WDA) 设备，附带 `formFactor` 与 `deviceOs` 元数据 (`ios`、`ipados`、`tvos`、`watchos`、`visionos`、`android`、`android-tv`、`fire-tv`、`wear-os`)。 |
| `doctor` | 检查 Blood 运行时、Android `adb`、免 Xcode iOS 27+ 助手、本地 `vphone.sock` 与本地回环 iPhone WDA 就绪状态。 |
| `snapshot` (`tree`) | 读取 UI 树并分配单调递增的 `seq` 与 `e0..eN` 引用。传入 `-i` 仅输出可交互元素 (可恢复 Android 嵌套子元素、整行容器与同边界兄弟覆盖层标签，不改动边界框且不产生重复引用)。 |
| `read` | 以附带 `seq` 和 `e0..eN` 引用的 Markdown 格式读取 UI 树。传入 `-i` 仅输出可交互元素。 |
| `tap` | 按快照引用 (`e0 --seq 1`)、坐标 (`x y`) 或 0 起始实时选择器 (`--text`、`--desc`、`--res`、`--index`) 点击。传入 `--long [--ms <50..10000>]` 可执行长按。 |
| `long-tap` | 按快照引用、坐标或 0 起始实时选择器长按 (`--ms 50..10000`，默认 `600`)。 |
| `type` | 向聚焦输入框或目标元素输入 ASCII 或 Unicode 文本 (`--ref`、`--seq`、`--clear`、`--submit`)。在 Android 上会前置拒绝水平制表符 (`\t`)，使用带节奏的 12 字符 `input text` 分段，并在 16 字符以上 ASCII 行中优先使用适配 SDK 版本的剪贴板粘贴且支持自动分段回退。 |
| `swipe` | 按基本方向 (`up`、`down`、`left`、`right`) 或坐标 (`x1 y1 x2 y2`) 搭配 `--ms` 执行滑动。 |
| `scroll` | 按指定方向滚动内容，`--amount` 取值范围为 `[0.05, 0.95]`。 |
| `press` | 发送手机、电视或手表遥控按键 (`home`、`back`、`enter`、`backspace`、`tab`、`space`、`escape`、`up`、`down`、`left`、`right`、`dpad-center`、`menu`、`recent`、`search`、`volume-up`、`volume-down`、`mute`、`power`、`play-pause`、`media-play`、`media-pause`、`media-next`、`media-prev`、`rewind`、`fast-forward`、`channel-up`、`channel-down`、`captions`、`guide`、`info`、`stem-primary`、`stem-1`、`stem-2`、`stem-3`、`sleep`、`wakeup`)。 |
| `open` | 打开应用别名、Android 包名或 iOS Bundle ID，或经校验的 URL。 |
| `apps` | 列出 `vphone` 会话上的访客应用 (`--filter all\|user\|system\|running`，支持 `3.6.0` 服务端 `--bundle-id <id>` 查询并兼容 `3.5.x` 自动回退)。 |
| `screenshot` | 将 PNG 截图保存到磁盘或以 RFC 4648 base64 (`--base64`) 输出。 |
| `mcp` | 启动基于换行符分隔的 stdio JSON-RPC 2.0 MCP 服务器。 |
| `format` | 离线解析并格式化 Android `uiautomator dump` XML 文件。 |

## MCP 服务器

`blood-phone mcp` 运行纯 Blood 实现的 stdio JSON-RPC 2.0 MCP 服务器 (`protocolVersion` `2025-03-26`)。它使用 `std.io.StdinLineReader` 读取按行分隔的请求，通过 `std.io.StdoutWriter` 为每个请求输出单行响应并在每条消息后立即刷新缓冲，绝不向 stdout 打印调试日志。

可添加到 Claude Code、Cursor、Codex 或任意 stdio MCP 客户端：

```json
{
  "mcpServers": {
    "blood-phone": {
      "command": "npx",
      "args": ["-y", "blood-phone", "mcp"]
    }
  }
}
```

如果你通过 `install.sh` 安装了原生二进制，将配置设为 `"command": "blood-phone"` 与 `"args": ["mcp"]` 即可彻底省去 Node 启动开销。

### 提供的 MCP 工具

| 工具 | 参数 | 说明 |
| --- | --- | --- |
| `phone_devices` | `vphoneSock?`, `wdaUrl?` | 列出本地 Android、免 Xcode iOS 27+、`vphone.sock` 与本地回环 iPhone 设备及 `formFactor`、`deviceOs`。 |
| `phone_doctor` | `vphoneSock?`, `wdaUrl?` | 检查本地驱动就绪状态。 |
| `phone_snapshot` | `interactive?`, `format?` (`compact`, `markdown`, `json`), `device?`, `vphoneSock?`, `wdaUrl?`, `session?` | 捕获代际 UI 快照。 |
| `phone_read` | `interactive?`, `device?`, `vphoneSock?`, `wdaUrl?`, `session?` | 以整洁 Markdown 格式捕获屏幕。 |
| `phone_tap` | `ref?`, `seq?`, `x?`, `y?`, `text?`, `desc?`, `res?`, `index?`, `long?`, `ms?`, `durationMs?`, `device?`, `vphoneSock?`, `wdaUrl?`, `session?` | 按引用、坐标或 0 起始实时选择器点击 (设置 `long: true` 或 `ms` 时执行长按)。 |
| `phone_long_tap` | `ref?`, `seq?`, `x?`, `y?`, `text?`, `desc?`, `res?`, `index?`, `ms?`, `durationMs?`, `device?`, `vphoneSock?`, `wdaUrl?`, `session?` | 按引用、坐标或 0 起始实时选择器长按 (`50..10000` ms，默认 `600`)。 |
| `phone_type` | `text`, `ref?`, `seq?`, `targetText?`, `desc?`, `res?`, `index?`, `clear?`, `submit?`, `device?`, `vphoneSock?`, `wdaUrl?`, `session?` | 向聚焦输入框或目标元素输入文本。 |
| `phone_swipe` | `direction?`, `x1?`, `y1?`, `x2?`, `y2?`, `ms?`, `device?`, `vphoneSock?`, `wdaUrl?`, `session?` | 按方向或坐标滑动。 |
| `phone_scroll` | `direction`, `amount?`, `device?`, `vphoneSock?`, `wdaUrl?`, `session?` | 滚动当前屏幕。 |
| `phone_press` | `key`, `device?`, `vphoneSock?`, `wdaUrl?`, `session?` | 发送手机、电视或手表遥控按键。 |
| `phone_open` | `target`, `device?`, `vphoneSock?`, `wdaUrl?`, `session?` | 打开应用别名、包名/Bundle ID 或 URL。 |
| `phone_screenshot` | `device?`, `vphoneSock?`, `wdaUrl?`, `session?` | 捕获 PNG 截图并作为内联 MCP `image` 块返回 (不向宿主机写入文件)。 |

发生 `stale_ref` 时，`tools/call` 会返回 `isError: true`，并在 `content` 中给出可读的最新屏幕文本、在 `structuredContent` 中给出完整最新快照对象 (`expectedSeq`、`currentSeq`、`screen`)，便于调用方在单轮内选用新引用并重试。

## Pi 扩展包

可直接通过 npm 安装 MIT 协议的 Pi 扩展及内置技能 (`pi-blood-phone`)：

```sh
pi install npm:pi-blood-phone
```

`pi-blood-phone` 封装了 `blood-phone` 二进制，提供 11 个扁平 `blood_phone_*` 工具 (`blood_phone_devices`、`blood_phone_doctor`、`blood_phone_snapshot`、`blood_phone_read`、`blood_phone_tap`、`blood_phone_type`、`blood_phone_swipe`、`blood_phone_scroll`、`blood_phone_press`、`blood_phone_open` 以及返回内联 PNG 的 `blood_phone_screenshot`)、`/blood-phone [devices|doctor|snapshot|read]` 命令，并与 `pi-phone-cli` 和 `@lusor/pi-phone-use` 完全避免工具名冲突。

## 架构与安全边界

- **Android (`src/adb_socket.blood`, `src/adb.blood`, `src/uiautomator.blood`)。** 通过 `std.sys.Net` 与 `std.sys.Poll` 原生直连本地 ADB 守护进程 TCP 端口 (`127.0.0.1:5037`，遵循 `ADB_SERVER_SOCKET` 与 `ANDROID_ADB_SERVER_PORT`)，直接收发 `host:devices-l`、`host:transport:<serial>`、`shell:<cmd>` 与 `exec:<cmd>` (零临时文件的内存级原始 PNG 截图)。当守护进程不可达时自动回退至 `std.sys.Process` 固定参数 `adb`。完整支持 Wi-Fi (`adb connect` 与无线调试)、USB `adb` 与 Android 模拟器。文本输入层面具备前置制表符 (`\t`) 拒绝、带节奏 12 字符 ASCII 分段、16 字符以上 SDK 感知剪贴板粘贴 (API 33+ 使用 `Ctrl+V`，更早版本使用 `KEYCODE_PASTE`) 及分段回退、防止剪贴板写入失败导致误粘贴旧内容的 Binder `Failure calling service` 检测、`uiautomator dump` 空闲状态可操作提示，以及 `snapshot -i` 嵌套子元素、按钮/行与同边界兄弟覆盖层标签恢复。对传入 `adb shell am start` 的 URL 严格校验 RFC 3986 协议头并使用 POSIX 单引号转义。
- **纯 Blood Apple 底层协议基础 (`src/plist.blood`, `src/usbmuxd.blood`, `src/apple_wire.blood`)。** 实现了 XML plist 1.0 与二进制 plist (`bplist00`) 编解码器、原生 `usbmuxd` 客户端 (macOS 与 Linux 上通过 `std.sys.Unix` 访问 `AF_UNIX` `/var/run/usbmuxd`，Windows 上通过 `std.sys.Net` 访问 TCP `127.0.0.1:27015`)、`lockdownd` 4 字节大端 plist 分帧与免认证探测、`CDTunnel` 与 IPv6 分帧、HTTP/2、RemoteXPC、RSD 以及 DTX/DVT-AX 分帧。原生 `usbmuxd` 设备发现已接入 `blood-phone devices` 与 `blood-phone doctor`。Blood `0.0.22` 在 mTLS、CoreDevice 隧道与 DVT-AX 方面的就绪矩阵请参阅 [WIRE_PROTOCOLS.md](WIRE_PROTOCOLS.md)。
- **免 Xcode 的 iPhone iOS 27+ (`src/ios_native.blood`)。** 与原生 `usbmuxd` 发现并存，通过固定参数 `std.sys.Process` 调用 (30 秒超时，无 shell 拼接) 调度来自 [phone-cli](https://github.com/lusor-ai/phone-cli) (`0.7.3` 默认锁定版本) 的配套 `phone` 二进制处理实时 mTLS/CoreDevice iOS 27+ 控制。查找顺序为 `BLOOD_PHONE_IOS_HELPER` (若指向缺失或不可执行路径则直接报错)、`~/.blood-phone/bin/phone`、`PATH` 中的 `phone` 以及 `PATH` 中的 `phone-cli`。无需 Xcode 与 WebDriverAgent 即可覆盖 USB、Wi-Fi 与 Tailscale，同时保留 `blood-phone` 自身的 `~/.blood-phone/sessions/` 引用存储、`stale_ref` 处理、Markdown 输出与 12 工具 stdio MCP 服务器。设置 `BLOOD_PHONE_NO_IOS_HELPER=1` 可在 `install.sh` 与 `npx blood-phone` 中关闭助手自动下载。
- **本地 `vphone` Unix 域套接字 (`src/vphone.blood`)。** 自动发现 `~/.vphone/machines/*/vphone.sock` (支持显式 `--vphone-sock <path>` 或 `VPHONE_SOCK`，通过 `lstat` 与 POSIX 套接字模式校验拒绝符号链接与非套接字文件)，无需外部二进制、无 `std.Unsafe` 且无 C FFI。在有界 `AF_UNIX` 流 (`std.sys.Unix` 与 `std.sys.Poll`) 上同时支持 `vphone` 3.x (已验证至 `3.6.0`，包含 `apps.list` 定向 `bundle_id` 查询与 `3.5.x` 回退) 换行分隔 RPC (`{"t":"ping"}`、`{"t":"rpc",...}`) 与 `vphone-blood` (`3.6.0` ABI) JSON-RPC 2.0，面向虚拟 iOS、iPadOS、tvOS、watchOS 与 visionOS 访客，且跨轮次会话连续性绑定到套接字路径。
- **iPhone iOS 27 之前与模拟器 (`src/wda.blood`)。** 使用 `std.sys.Net` 与 `std.sys.Poll` 通过本地回环 TCP (`http://127.0.0.1:8100`、`http://localhost:8100` 或 `http://[::1]:8100`) 发送明文 HTTP/1.1。支持经由本地隔离隧道 (`--wda-url`)、USB `iproxy` 或 iOS 模拟器连接 WebDriverAgent，拒绝 `https://`、内嵌凭据、查询参数与非本地回环主机。
- **类型化副作用 (`src/interact.blood`, `src/mcp.blood`)。** 将设备 I/O 建模为 Blood `service DeviceTransport` 效应，将 MCP 分发建模为 `service McpExecutor`，使所有交互、过期引用连续性与 JSON-RPC 分发测试均可在类型化伪层上无宿主机 I/O 运行。
- **隔离会话状态 (`src/session.blood`)。** 在 `~/.blood-phone/sessions/` (或 `BLOOD_PHONE_SESSION_DIR` / `PHONE_CLI_SESSION_DIR`) 下原子持久化跨轮次快照，强制执行 `0700` 目录权限、`0600` 文件权限、非阻塞独占建议锁、`lstat` 符号链接拒绝与设备不匹配时 fail-closed 保护。
- **Blood 安全不变量。** 零 `std.Unsafe`、零 C FFI、零第三方包、零 Blood TLS 或加密代码。

## 性能基准

在 Linux x86_64 (AMD EPYC 7F72、Blood `0.0.22`、`rustc 1.94.1`、`bun 1.4.4`、`node v22.23.4`) 上测得。完整测试方法、SHA-256 一致性校验与说明见 [BENCHMARKS.md](BENCHMARKS.md)。

| 指标 | TypeScript (Bun / Node) | Rust (`phone` / `lusor-format`) | Blood (`blood-phone`) |
| --- | ---: | ---: | ---: |
| 精简发布版二进制大小 | 102.34 MiB (Bun 运行时) | 6.60 MiB `phone` / 0.53 MiB bench | 1.45 MiB |
| `--version` 冷启动 (25 次中位数 / p95) | 13.24 / 15.02 ms (Bun), 45.48 / 53.42 ms (Node 包装器) | 1.76 / 2.68 ms (`phone`), 1.32 / 2.09 ms (bench) | 1.17 / 1.68 ms |
| 单次 CLI 格式化 (`medium_feed.xml`, 中位数 / p95) | 30.61 / 35.55 ms | 1.48 / 2.20 ms | 1.92 / 2.58 ms |
| 进程内 `large_catalog.xml` default (中位数 / p95) | 5,957.5 / 8,583.8 us | 763.5 / 947.9 us | 1,547.9 / 2,091.1 us |
| 进程内 `large_catalog.xml` compact (中位数 / p95) | 3,494.2 / 4,820.5 us | 496.2 / 561.0 us | 990.3 / 1,350.7 us |
| 3 份 XML 样本与 269 条基准用例输出字节一致性 | 基线 | 完全一致 | 完全一致 |

## 需要浏览器 CDP、Live View 或托管云手机？

`blood-phone` 专注于零 Blood TLS、零第三方 Blood 包的确定性本地 Android (`adb`)、免 Xcode iOS 27+ (经由配套 `phone` 助手) 与本地回环 iPhone (WebDriverAgent) 控制。

- **浏览器 CDP、Live View、录制与应用地图:** 请使用 [phone-cli](https://github.com/lusor-ai/phone-cli) (`npx phone-cli`)。其 Rust 二进制提供 Safari 与 Chrome CDP、本地浏览器 Live View、录制与离线 watch 分析流水线、应用地图以及 `phone wda` Xcode 一键配置。
- **无人值守或并发云手机:** 请使用 [Lusor](https://lusor.ai) 托管 Cloud iPhone 与 Cloud Android，提供 Live View、回放、代理以及 `phone-cli` 的 `--cloud` 支持。

## 开源协议

MIT。请参阅 [LICENSE](LICENSE) 与 [NOTICE](NOTICE)。
