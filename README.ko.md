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
  <a href="#빠른-시작">빠른 시작</a> ·
  <a href="#appium-410과-비교">Appium 비교</a> ·
  <a href="#cli-명령어">명령어</a> ·
  <a href="#mcp-서버">MCP (원클릭)</a> ·
  <a href="#벤치마크">벤치마크</a>
</p>

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/lusor-ai/blood-phone) | 
[English](README.md) | 
[Español](https://zdoc.app/es/lusor-ai/blood-phone) | 
[Français](https://zdoc.app/fr/lusor-ai/blood-phone) | 
[日本語](https://zdoc.app/ja/lusor-ai/blood-phone) | 
**한국어** | 
[Português](https://zdoc.app/pt/lusor-ai/blood-phone) | 
[Русский](https://zdoc.app/ru/lusor-ai/blood-phone) | 
[简体中文](README.zh-CN.md)

![blood-phone: 터미널에서 iPhone과 Android 폰 제어](.github/assets/blood-phone-hero.jpg)

Blood로 만든 최초의 폰 제어 도구입니다. 터미널이나 MCP에서 Android와 iPhone을 제어하는 1.53 MiB 단일 순수 Blood 바이너리이며, iOS 27+ iPhone은 Xcode 없이 제어합니다.

`blood-phone`은 외부 Blood 패키지 0개, `std.Unsafe` 0건, C FFI 0건, Blood TLS 또는 암호화 코드 0건으로 구성됩니다. Blood `0.0.22`로 단일 네이티브 실행 파일로 컴파일되며, 중앙값 1.17 ms의 콜드 스타트, 세대별 `{ ref, seq }` 스냅샷 참조, Markdown 화면 출력, 내장 stdio JSON-RPC 2.0 MCP 서버를 제공합니다.

- **바이너리 크기.** 1.53 MiB stripped (`1,605,008` 바이트, Linux x86_64)
- **콜드 스타트.** 중앙값 1.17 ms (`--version`, 25회 실행)
- **의존성.** 외부 Blood 패키지 0개, `std.Unsafe` 0건, C FFI 0건, Blood TLS 0건
- **프로토콜.** 고정 인자 로컬 Android `adb` (폰, 태블릿, Android TV, Fire TV, Wear OS), Xcode 없는 iOS 27+ 컴패니언 `phone` 헬퍼 (USB, Wi-Fi, Tailscale), 네이티브 `vphone` 3.x (`3.6.0`) 및 `vphone-blood` Unix 도메인 소켓 (`~/.vphone/machines/*/vphone.sock`, `--vphone-sock`, `VPHONE_SOCK`), 루프백 HTTP iPhone WebDriverAgent (`--wda-url`), stdio JSON-RPC 2.0 MCP (12개 도구)

### Appium 4.1.0과 비교

| 항목 | Appium 4.1.0 (`xcuitest` + `uiautomator2`) | `blood-phone` 0.4.0 | 차이 |
| --- | ---: | ---: | ---: |
| 설치 용량 | 142 MiB (15,419개 파일) | 1.53 MiB (단일 바이너리) | 93배 작음 |
| 콜드 `--version` 실행 시간 (25회 중앙값) | 621 ms | 1.17 ms | 500배 이상 빠름 |
| 외부 패키지 | 205개 패키지 | 0개 패키지 | 의존성 없음 |

Linux x86_64 (AMD EPYC 7F72, Node 22.23.4)에서 `npm i --omit=dev --ignore-scripts appium appium-xcuitest-driver appium-uiautomator2-driver` 기준으로 측정했습니다. Appium은 여러 드라이버를 지원하는 전체 WebDriver 서버이며, `blood-phone`은 Android에 `adb`, Xcode 없는 iOS 27+에 컴패니언 `phone` 헬퍼, iOS 27 미만 또는 시뮬레이터에 루프백 WebDriverAgent를 사용합니다. 시작 시간은 탭 지연이 아니라 콜드 `--version` 프로세스 실행 시간입니다.

> Blood `0.0.22`는 프리알파 언어 및 컴파일러입니다. 브라우저 CDP, 로컬 Live View, 녹화, 앱 맵, 또는 선택형 클라우드 폰이 필요하면 Rust 기반 [phone-cli](https://github.com/lusor-ai/phone-cli) 또는 [lusor.ai](https://lusor.ai)를 사용하세요.

## 빠른 시작

`curl`로 사전 빌드 바이너리를 설치합니다 (`PATH`에 `phone`이 없으면 SHA-256 검증을 거친 컴패니언 iOS 27+ 헬퍼도 `~/.blood-phone/bin/phone`에 자동 설치됩니다. 건너뛰려면 `BLOOD_PHONE_NO_IOS_HELPER=1`을 설정하세요):

```sh
curl -fsSL https://raw.githubusercontent.com/lusor-ai/blood-phone/main/install.sh | sh
```

또는 `npx`로 바로 실행합니다 (첫 기기 실행 시 플랫폼 바이너리와 컴패니언 iOS 27+ 헬퍼를 내려받고 SHA-256을 검증합니다):

```sh
npx -y blood-phone devices
npx -y blood-phone doctor
npx -y blood-phone read -i
```

또는 MIT Pi 확장과 스킬(`pi-blood-phone`, `/blood-phone` 및 `blood_phone_*` 도구 11개)을 설치합니다:

```sh
pi install npm:pi-blood-phone
```

연결 환경을 확인하고 화면을 읽습니다:

```bash
blood-phone doctor
blood-phone devices
blood-phone snapshot -i
blood-phone read -i
```

## 소스에서 빌드

Blood `0.0.22` 툴체인(`PATH`의 `blood`)이 필요합니다.

```bash
blood --all-errors check
blood lint
blood test
blood build --release -o ./blood-phone
```

## CLI 명령어

![Android와 iPhone 제어를 위한 blood-phone 터미널 출력](.github/assets/blood-phone-demo.png)

모든 명령어는 기본적으로 간결한 텍스트를 출력하며 `read`는 Markdown을 출력합니다. 인자 목록 어디서나 `--format compact`, `--format markdown` (별칭 `md`), `--format json` (또는 `--json`)을 전달할 수 있습니다.

```bash
# 연결된 폰과 로컬 드라이버 상태 확인
blood-phone --version
blood-phone devices --json
blood-phone doctor

# 세대별 seq 및 e0..eN 참조로 화면 읽기
blood-phone snapshot -i
blood-phone snapshot --format md
blood-phone read -i

# 스냅샷 참조, 좌표, 또는 0-기반 실시간 선택자로 탭 및 길게 누르기
blood-phone tap e4 --seq 1
blood-phone tap 540 659
blood-phone tap --text "Network & internet" --index 0
blood-phone long-tap e4 --seq 1 --ms 800

# 로컬 vphone 3.x 또는 vphone-blood Unix 소켓 직접 지정
blood-phone --vphone-sock ~/.vphone/machines/ios27/vphone.sock devices
blood-phone --vphone-sock ~/.vphone/machines/ios27/vphone.sock apps --filter running
blood-phone --vphone-sock ~/.vphone/machines/ios27/vphone.sock apps --bundle-id com.apple.Preferences
blood-phone --vphone-sock ~/.vphone/machines/ios27/vphone.sock snapshot -i

# 포커스된 입력창 또는 대상 요소에 텍스트 입력
blood-phone type "wifi"
blood-phone type "wifi" --ref e2 --seq 2 --clear --submit

# 스와이프, 스크롤, 키 입력, 앱/URL 열기, PNG 스크린샷 저장
blood-phone swipe up --ms 250
blood-phone swipe 540 1600 540 600 --ms 300
blood-phone scroll down --amount 0.4
blood-phone press back
blood-phone press home
blood-phone open com.android.settings
blood-phone open https://example.com
blood-phone screenshot ./screen.png
blood-phone screenshot --base64 --json

# 내장 순수 Blood stdio MCP 서버 실행
blood-phone mcp

# 오프라인 결정적 XML 포매팅
blood-phone format --file bench/fixtures/medium_feed.xml --format default
blood-phone format --file bench/fixtures/medium_feed.xml --format compact
blood-phone format --file bench/fixtures/medium_feed.xml --format markdown --seq 1
```

### Markdown 출력

`blood-phone read`와 `blood-phone snapshot --format markdown`은 턴 간 유지되는 `eN` 참조가 포함된 깔끔한 Markdown을 출력합니다:

```markdown
# com.android.settings

> seq: 1 | screen: 1080x2400

- [e0] text "Settings"
- **[e1]** button "Network & internet"
```

상호작용 가능한 컨트롤은 굵은 참조 라벨(`**[e1]**`)을 사용하며, 비상호작용 노드는 일반 참조 라벨(`[e0]`)을 사용합니다.

### 전역 플래그

| 플래그 | 설명 |
| --- | --- |
| `-d`, `--device <id-or-name>` | 여러 기기가 연결된 경우 Android 시리얼, iOS 27+ UDID 또는 기기 이름, `vphone:<vm>` ID, 또는 루프백 WDA URL을 지정합니다. |
| `--vphone-sock <path>` | 로컬 `vphone` 3.x 또는 `vphone-blood` Unix 도메인 소켓(`vphone.sock`, `VPHONE_SOCK` 환경 변수 지원)을 지정합니다. |
| `--wda-url <url>` | iPhone WebDriverAgent 루프백 `http://` URL (`127.0.0.1`, `localhost`, `[::1]`)을 지정합니다. |
| `--session`, `--id <name>` | 턴 간 스냅샷 유지를 위한 세션 이름입니다 (기기별 자동 기본값 사용). |
| `--format <fmt>` | 출력 형식: `compact`, `markdown` (별칭 `md`), `json`. |
| `--json` | 모든 명령어와 오류를 엄격한 JSON으로 stdout에 출력합니다. |
| `-V`, `--version` | 버전을 출력합니다. |
| `-h`, `--help` | 루트 또는 명령어별 도움말을 출력합니다. |

### 명령어 목록

| 명령어 | 요약 |
| --- | --- |
| `devices` | 로컬 Android (`adb`), Xcode 없는 iOS 27+ (네이티브 헬퍼), 로컬 `vphone.sock`, 루프백 iPhone (WDA) 기기 목록과 `formFactor`, `deviceOs` 메타데이터를 표시합니다. |
| `doctor` | Blood 런타임, Android `adb`, Xcode 없는 iOS 27+ 헬퍼, 로컬 `vphone.sock`, 루프백 iPhone WDA 준비 상태를 확인합니다. |
| `snapshot` (`tree`) | 단조 증가 `seq`와 `e0..eN` 참조로 UI 트리를 읽습니다. `-i`는 상호작용 요소만 표시하며 Android 래퍼 자식, 행, 동일 경계 형제 오버레이 라벨을 좌표 변경이나 중복 참조 없이 복구합니다. |
| `read` | UI 트리를 `seq` 및 `e0..eN` 참조가 포함된 Markdown으로 읽습니다. |
| `tap` | 스냅샷 참조(`e0 --seq 1`), 좌표(`x y`), 또는 0-기반 실시간 선택자(`--text`, `--desc`, `--res`, `--index`)로 탭합니다. `--long [--ms <50..10000>]`으로 길게 누를 수 있습니다. |
| `long-tap` | 스냅샷 참조, 좌표, 또는 0-기반 실시간 선택자로 길게 누릅니다(`--ms 50..10000`, 기본값 `600`). |
| `type` | 포커스된 필드나 대상 요소에 ASCII 또는 Unicode 텍스트를 입력합니다(`--ref`, `--seq`, `--clear`, `--submit`). Android에서 탭 문자(`\t`)를 사전 거부하고, 12자 단위 간격 입력과 16자 이상 SDK 인식 클립보드 붙여넣기 폴백을 지원합니다. |
| `swipe` | 방향(`up`, `down`, `left`, `right`) 또는 좌표(`x1 y1 x2 y2`)와 `--ms`로 스와이프합니다. |
| `scroll` | 지정한 방향으로 `[0.05, 0.95]` 범위의 `--amount`만큼 스크롤합니다. |
| `press` | 모바일, TV, 워치 리모컨 키(`home`, `back`, `enter`, `backspace`, `tab`, `space`, `escape`, `up`, `down`, `left`, `right`, `dpad-center`, `menu`, `recent`, `search`, `volume-up`, `volume-down`, `mute`, `power`, `play-pause`, `media-play`, `media-pause`, `media-next`, `media-prev`, `rewind`, `fast-forward`, `channel-up`, `channel-down`, `captions`, `guide`, `info`, `stem-primary`, `stem-1`, `stem-2`, `stem-3`, `sleep`, `wakeup`)를 입력합니다. |
| `open` | 앱 별칭, Android 패키지 또는 iOS 번들 ID, 검증된 URL을 엽니다. |
| `apps` | `vphone` 세션의 게스트 앱 목록을 조회합니다(`--filter all\|user\|system\|running`, `3.6.0` `--bundle-id <id>` 조회 및 `3.5.x` 폴백 지원). |
| `screenshot` | PNG 스크린샷을 파일로 저장하거나 RFC 4648 base64 (`--base64`)로 출력합니다. |
| `mcp` | 개행 구분 stdio JSON-RPC 2.0 MCP 서버를 실행합니다. |
| `format` | Android `uiautomator dump` XML 파일을 오프라인에서 파싱하고 포매팅합니다. |

## MCP 서버

`blood-phone mcp`는 순수 Blood stdio JSON-RPC 2.0 MCP 서버(`protocolVersion` `2025-03-26`)를 실행합니다. `std.io.StdinLineReader`로 개행 구분 요청을 읽고, `std.io.StdoutWriter`로 요청당 한 줄 응답을 쓴 뒤 디버그 로그 없이 즉시 flush합니다.

Claude Code 또는 Codex에 한 줄로 설치합니다:

```sh
claude mcp add blood-phone -- npx -y blood-phone mcp
codex mcp add blood-phone -- npx -y blood-phone mcp
```

또는 [Cursor](https://cursor.com/en/install-mcp?name=blood-phone&config=eyJjb21tYW5kIjoibnB4IiwiYXJncyI6WyIteSIsImJsb29kLXBob25lIiwibWNwIl19)나 [VS Code](https://insiders.vscode.dev/redirect/mcp/install?name=blood-phone&config=%7B%22type%22%3A%22stdio%22%2C%22command%22%3A%22npx%22%2C%22args%22%3A%5B%22-y%22%2C%22blood-phone%22%2C%22mcp%22%5D%7D)에서 원클릭으로 설치하세요.

직접 설정할 경우 모든 stdio MCP 호스트에 아래 구성을 추가합니다:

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

`install.sh`로 네이티브 바이너리를 설치했다면 `"command": "blood-phone"`, `"args": ["mcp"]`로 지정해 Node 시작 오버헤드를 없앨 수 있습니다.

### 제공 MCP 도구 (12개)

| 도구 | 파라미터 | 설명 |
| --- | --- | --- |
| `phone_devices` | `vphoneSock?`, `wdaUrl?` | 로컬 Android, Xcode 없는 iOS 27+, `vphone.sock`, 루프백 iPhone 기기 목록 조회. |
| `phone_doctor` | `vphoneSock?`, `wdaUrl?` | 로컬 드라이버 준비 상태 확인. |
| `phone_snapshot` | `interactive?`, `format?` (`compact`, `markdown`, `json`), `device?`, `vphoneSock?`, `wdaUrl?`, `session?` | 세대별 UI 스냅샷 캡처. |
| `phone_read` | `interactive?`, `device?`, `vphoneSock?`, `wdaUrl?`, `session?` | 화면을 깔끔한 Markdown으로 캡처. |
| `phone_tap` | `ref?`, `seq?`, `x?`, `y?`, `text?`, `desc?`, `res?`, `index?`, `long?`, `ms?`, `durationMs?`, `device?`, `vphoneSock?`, `wdaUrl?`, `session?` | 참조, 좌표, 또는 0-기반 실시간 선택자로 탭 (또는 `long: true` / `ms` 지정 시 길게 누르기). |
| `phone_long_tap` | `ref?`, `seq?`, `x?`, `y?`, `text?`, `desc?`, `res?`, `index?`, `ms?`, `durationMs?`, `device?`, `vphoneSock?`, `wdaUrl?`, `session?` | 참조, 좌표, 또는 0-기반 실시간 선택자로 길게 누르기 (`50..10000` ms, 기본값 `600`). |
| `phone_type` | `text`, `ref?`, `seq?`, `targetText?`, `desc?`, `res?`, `index?`, `clear?`, `submit?`, `device?`, `vphoneSock?`, `wdaUrl?`, `session?` | 포커스된 입력창 또는 대상 요소에 입력. |
| `phone_swipe` | `direction?`, `x1?`, `y1?`, `x2?`, `y2?`, `ms?`, `device?`, `vphoneSock?`, `wdaUrl?`, `session?` | 방향 또는 좌표로 스와이프. |
| `phone_scroll` | `direction`, `amount?`, `device?`, `vphoneSock?`, `wdaUrl?`, `session?` | 현재 화면 스크롤. |
| `phone_press` | `key`, `device?`, `vphoneSock?`, `wdaUrl?`, `session?` | 모바일, TV, 또는 워치 리모컨 키 입력. |
| `phone_open` | `target`, `device?`, `vphoneSock?`, `wdaUrl?`, `session?` | 앱 별칭, 패키지/번들 ID, 또는 URL 열기. |
| `phone_screenshot` | `device?`, `vphoneSock?`, `wdaUrl?`, `session?` | PNG 스크린샷을 캡처해 인라인 MCP `image` 블록으로 반환 (호스트 파일 미생성). |

`stale_ref` 발생 시 `tools/call`은 `isError: true`와 함께 `content`의 최신 화면 텍스트 및 `structuredContent`의 전체 최신 스냅샷 객체(`expectedSeq`, `currentSeq`, `screen`)를 반환하므로 호출자가 한 턴에 새 참조를 골라 재시도할 수 있습니다.

## 아키텍처와 안전 경계

- **Android (`src/adb_socket.blood`, `src/adb.blood`, `src/uiautomator.blood`).** `std.sys.Net` 및 `std.sys.Poll`로 로컬 ADB 데몬 TCP 소켓(`127.0.0.1:5037`)에 직접 연결하며, 데몬이 응답하지 않으면 `std.sys.Process` 고정 인자 `adb`로 자동 폴백합니다. Wi-Fi (`adb connect` 및 무선 디버깅), USB `adb`, Android 에뮬레이터를 모두 지원합니다. 탭 문자(`\t`) 사전 거부, 12자 간격 분할 입력, 16자 이상 SDK 인식 클립보드 붙여넣기(`Ctrl+V` API 33+ / `KEYCODE_PASTE`) 및 자동 폴백, Binder `Failure calling service` 감지, `uiautomator dump` 유휴 상태 오류 안내, `snapshot -i` 래퍼/행/동일 경계 형제 오버레이 라벨 복구를 포함합니다.
- **iPhone iOS 27+ Xcode 없음 (`src/ios_native.blood`).** [phone-cli](https://github.com/lusor-ai/phone-cli) (`0.7.3` 기본 고정)의 컴패니언 `phone` 바이너리를 30초 타임아웃의 고정 인자 `std.sys.Process` 호출(셸 보간 없음)로 실행합니다. USB, Wi-Fi, Tailscale에서 Xcode와 WebDriverAgent 없이 동작하며 `blood-phone` 자체의 `~/.blood-phone/sessions/` 참조 저장소, `stale_ref` 복구, Markdown 출력, 12개 도구 stdio MCP 서버를 그대로 유지합니다.
- **로컬 `vphone` Unix 도메인 소켓 (`src/vphone.blood`).** `~/.vphone/machines/*/vphone.sock` 및 `--vphone-sock` / `VPHONE_SOCK`을 탐지하며 `vphone` 3.x (`3.6.0` 검증, `apps.list` `bundle_id` 조회 및 `3.5.x` 폴백 포함)와 `vphone-blood` (`3.6.0` ABI) JSON-RPC 2.0을 모두 지원합니다.
- **iPhone iOS 27 미만 및 시뮬레이터 (`src/wda.blood`).** `std.sys.Net` 및 `std.sys.Poll`로 루프백 TCP (`http://127.0.0.1:8100`, `http://localhost:8100`, `http://[::1]:8100`) 위 평문 HTTP/1.1을 사용합니다. 격리 터널 (`--wda-url`), USB `iproxy`, iOS 시뮬레이터에서 동작하며 비루프백 호스트나 자격 증명이 포함된 URL을 거부합니다.
- **타입 이펙트 (`src/interact.blood`, `src/mcp.blood`).** 기기 I/O를 Blood `service DeviceTransport` 이펙트로, MCP 디스패치를 `service McpExecutor`로 모델링해 호스트 I/O 없이 모든 테스트를 결정적으로 실행합니다.
- **격리된 세션 상태 (`src/session.blood`).** `~/.blood-phone/sessions/` (`0700` 디렉터리, `0600` 파일, 논블로킹 배타 잠금, `lstat` 심볼릭 링크 거부, 기기 불일치 시 fail-closed)에 턴 간 스냅샷을 원자적으로 저장합니다.
- **Blood 안전 불변성.** `std.Unsafe` 0건, C FFI 0건, 외부 패키지 0개, Blood TLS/암호화 코드 0건.

## 벤치마크

Linux x86_64 (AMD EPYC 7F72, Blood `0.0.22`, `rustc 1.94.1`, `bun 1.4.4`, `node v22.23.4`)에서 측정했습니다. 전체 측정 방법과 SHA-256 일치 검증은 [BENCHMARKS.md](BENCHMARKS.md)에 있습니다.

| 항목 | TypeScript (Bun / Node) | Rust (`phone` / `lusor-format`) | Blood (`blood-phone`) |
| --- | ---: | ---: | ---: |
| Stripped 릴리스 바이너리 크기 | 102.34 MiB (Bun 런타임) | 6.60 MiB `phone` / 0.53 MiB bench | 1.45 MiB |
| 콜드 `--version` 시작 (25회 중앙값 / p95) | 13.24 / 15.02 ms (Bun), 45.48 / 53.42 ms (Node 래퍼) | 1.76 / 2.68 ms (`phone`), 1.32 / 2.09 ms (bench) | 1.17 / 1.68 ms |
| 단발 CLI 포매팅 (`medium_feed.xml`, 중앙값 / p95) | 30.61 / 35.55 ms | 1.48 / 2.20 ms | 1.92 / 2.58 ms |
| 인프로세스 `large_catalog.xml` default (중앙값 / p95) | 5,957.5 / 8,583.8 us | 763.5 / 947.9 us | 1,547.9 / 2,091.1 us |
| 인프로세스 `large_catalog.xml` compact (중앙값 / p95) | 3,494.2 / 4,820.5 us | 496.2 / 561.0 us | 990.3 / 1,350.7 us |
| XML 픽스처 3종 및 골든 케이스 269건 바이트 일치 | 기준 | 완전 일치 | 완전 일치 |

## 참고 사항

- **Blood `0.0.22`는 프리알파 단계입니다.** 컴파일러와 표준 라이브러리가 아직 초기 단계이므로 프로덕션 런타임보다는 초경량 로컬 CLI 및 레퍼런스 구현으로 사용해 주세요.
- **사전 빌드 바이너리는 macOS Apple Silicon (`arm64`)과 Linux (`x86_64`)용으로 제공됩니다.** 그 외 아키텍처는 Blood `0.0.22` 툴체인으로 소스에서 빌드해야 합니다.
- **Blood 바이너리에는 TLS나 클라우드 모드가 없습니다.** Android는 로컬 `adb` (Wi-Fi, USB, 에뮬레이터), iOS 27+ iPhone은 컴패니언 `phone` 헬퍼 (USB, Wi-Fi, Tailscale), iOS 27 미만이나 시뮬레이터는 루프백 WebDriverAgent URL (`--wda-url`)로 동작합니다. 브라우저 CDP, Live View, 녹화, 앱 맵, `--cloud` 클라우드 폰이 필요하면 [phone-cli](https://github.com/lusor-ai/phone-cli)를 사용하세요.

## 브라우저 CDP, Live View, 또는 클라우드 폰이 필요하신가요?

- **브라우저 CDP, Live View, 녹화, 앱 맵.** [phone-cli](https://github.com/lusor-ai/phone-cli) (`npx phone-cli`)를 사용하세요. Rust 단일 바이너리에 Safari/Chrome CDP, 로컬 브라우저 Live View, 녹화 및 감시 파이프라인, 앱 맵, `phone wda` 설정이 포함되어 있습니다.
- **무인 실행 및 병렬 클라우드 폰.** Live View, 리플레이, 프록시, `phone-cli --cloud`를 지원하는 관리형 Cloud iPhone 및 Cloud Android는 [Lusor](https://lusor.ai)에서 사용할 수 있습니다.

## 라이선스

MIT. [LICENSE](LICENSE) 및 [NOTICE](NOTICE).

**만든 이유.** [Lusor](https://lusor.ai)는 AI 에이전트가 실제 iPhone과 Android 폰을 제어할 수 있도록 돕는 플랫폼을 만듭니다. 외부 의존성이 전혀 없는 폰 제어 CLI와 MCP 서버를 Blood로 만들면 얼마나 작고 빨라질 수 있는지 직접 검증하고자 만들었습니다.
