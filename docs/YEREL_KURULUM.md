# AKİS — Yerel Ajan Ortamı Kurulumu (Agent Canvas + DeepSeek)

Bu belge, AKİS üzerinde **yerel** bir OpenHands ajanı çalıştırmak isteyenler içindir.
Amaç: bulut ortamına en yakın deneyimi kendi makinenizde kurmak.

## 0. Ne kuruyoruz, ne kurmuyoruz

**Kurulacak:**
- **Agent Canvas** (`@openhands/agent-canvas`, npm) — arayüz + yerel agent-server.
- **DeepSeek LLM profili** — OpenAI uyumlu uç nokta.
- **AKİS deposu** — `AGENTS.md` + `.agents/skills/` ile aynı bağlam.

**Kurulmayacak:**
- **`OpenHands/OpenHands-Cloud`** — Kubernetes/Helm tabanlı, çok kullanıcılı bulut
  kontrol düzlemi. **Polyform Free Trial** lisanslıdır (açık kaynak değil; ticari
  lisans olmadan yılda 30 gün). Ajan kalitesini artırmaz; altyapı yükü getirir.
- Eski `openhands` CLI ve `openhands serve` GUI — **deprecated**.

> Kaliteyi belirleyen: **model + agent-server + sistem promptu/araçlar + beceriler +
> bağlam yönetimi**. Bulut kontrol düzlemi bunların üstüne yalnız altyapı ekler.

---

## 1. Ön koşullar

| Araç | Sürüm | Neden |
|---|---|---|
| Node.js | **24+** | Agent Canvas |
| npm | güncel | Paket kurulumu |
| `uv` | güncel | Yerel agent-server çalışma zamanı |
| Git | güncel | Depo |
| Docker | güncel (önerilir) | Dosya sınırı/sandbox |

Kontrol:

```bash
node --version
npm --version
uv --version
docker --version
docker ps
```

`uv` yoksa: <https://docs.astral.sh/uv/getting-started/installation/>

> Termux/mobil Linux birincil hedef değildir. En güvenilir: macOS, Linux,
> Windows PowerShell veya Windows + WSL2.

---

## 2. Agent Canvas kurulumu

### 2a. En hızlı (npm, sandbox yok)

```bash
npm install -g @openhands/agent-canvas
agent-canvas
```

Tarayıcıda terminalde yazan adresi açın (genelde **http://localhost:8000**).

> **Uyarı:** sandbox'sız mod ajanın **tüm dosya sisteminize** erişmesine izin verir.
> Kendi makinenizde Docker seçeneğini tercih edin.

### 2b. Docker sandbox (önerilir)

```bash
OH_CONVERSATION_RUNTIME=docker agent-canvas
```

Ajan yalnız seçtiğiniz proje klasörüne ve `~/.openhands` durumuna erişir.

### 2c. Kurulum yapmadan deneme (npx)

```bash
npx @openhands/agent-canvas
```

### 2d. Parçalı çalıştırma (isteğe bağlı)

```bash
agent-canvas --backend-only   # yalnız agent-server
agent-canvas --frontend-only  # yalnız arayüz
```

---

## 3. DeepSeek LLM profili

Agent Canvas → **Settings → LLM / Agent → yeni profil**:

| Alan | Değer |
|---|---|
| Sağlayıcı | **OpenAI uyumlu** |
| Base URL | `https://api.deepseek.com` |
| Model | **`deepseek-flash`** (DeepSeek-V4.1-Flash) |
| API anahtarı | DeepSeek anahtarınız |
| Bağlam | 1.000.000 (destekliyorsa) |
| Reasoning | **high** (arayüz destekliyorsa) |

> **OpenHands proxy alternatifi** (OpenHands anahtarınız varsa):
> Base URL `https://llm-proxy.app.all-hands.dev`, model
> `openhands/deepseek-v4.1-flash`. Bu, bulut ortamının kullandığı yoldur.

**Anahtarı asla depoya/repoya koymayın.** Yalnız yerel profil ayarında tutun.

---

## 4. AKİS deposunu açma

1. Agent Canvas’ta **workspace** olarak AKİS klasörünü açın.
2. Depoda hazır bulunanlar otomatik devreye girer:
   - `AGENTS.md` — depo kuralları ve sürüm disiplini
   - `.agents/skills/` — AKİS’e özel beceriler
     (`akis-project-context`, `akis-ui-quality`, `akis-release`, `akis-code-review`)

### İlk doğrulama (kod değiştirmeden)

```bash
bash tools/test.sh
node tools/akis-akis-testi.mjs
node tools/akis-denetimi.mjs --kati
node tools/ui-denetim.mjs --kati
git log --oneline -3
git status --short
```

Beklenen (v2.567): **3778 birim + 597 şema**; akış **78/78**; denetimler **0**.

---

## 5. Bulut ortamına en yakın ayar (parite)

| Öğe | Bu ortamdaki değer | Yerelde yapılacak |
|---|---|---|
| Model | `openhands/deepseek-v4.1-flash` | `deepseek-flash` |
| Agent-server | **1.66.0** | Aynı sürümü sabitleyin |
| Reasoning | `high` | `high` |
| Bağlam | 1.000.000 | 1M |
| Beceriler | `AGENTS.md` + `.agents/skills/` | Aynı depo |
| Araçlar | bash, dosya düzenleme, tarayıcı, görev takibi | Agent Canvas varsayılanları |

> Not: Bulut proxy’sinin optimizasyonları ve tam checkpoint sürümü nedeniyle
> **birebir** aynılık garanti edilemez; **çok yakın** olur.

---

## 6. Maliyet (DeepSeek doğrudan, 2026)

`deepseek-flash` (V4.1-Flash), USD / 1M token:

| | Cache hit | Cache miss | Çıktı |
|---|---|---|---|
| **Off-peak** | $0,003 | $0,15 | $0,60 |
| **Peak** (hafta içi 01–04 ve 06–10 UTC) | $0,006 | $0,30 | $1,20 |

**Cache kritik:** aynı girdi öneki tekrarında cache hit ~50× daha ucuz.
Sistem promptunu sabit tutun, oturumu gereksiz uzatmayın.

Örnek (bu oturumun gerçek tokenları): 226,2 M girdi (225,4 M cache hit) +
442,8 B çıktı → **off-peak ≈ $1,06**, **peak ≈ $2,12**; cache olmasa ~$34–68.

---

## 7. Güvenlik

- **npm (sandbox’sız)** = ajan tüm dosya sisteminize erişir. Docker/VM/ayrı kullanıcı tercih edin.
- API anahtarlarını **repoya, commit’e, ekran görüntüsüne** koymayın.
- `.env` gibi dosyalar `.gitignore`’da olsun.
- Agent Canvas’ı ağa açacaksanız **session API anahtarı** ayarlayın (varsayılan: kimlik doğrulama yok).

---

## 8. Sorun giderme

| Belirti | Çözüm |
|---|---|
| `uv` bulunamadı | `uv` kurun; terminali yeniden açın |
| Port dolu | `agent-canvas --port 8001` veya eski süreci kapatın |
| `/api` istekleri **401** | Session API anahtarı istiyor; yerel testte ilgili env’i kaldırın veya anahtarı kullanın |
| Model **404/400** | Base URL ve model adını kontrol edin (`https://api.deepseek.com`, `deepseek-flash`) |
| Docker yok | npm moduyla devam edin (dosya erişimi geniş) |
| Yavaş/kesintili | Peak saatlerden kaçının; cache’i koruyun (sabit sistem promptu) |

---

## 9. Başsız / otomasyon alternatifi (SDK)

Arayüz istemiyorsanız:

```bash
python -m venv .venv && . .venv/bin/activate
pip install -U openhands-sdk openhands-tools openhands-workspace openhands-agent-server
python -m openhands.agent_server --host 127.0.0.1 --port 8000
```

- Sağlık: `curl -s http://127.0.0.1:8000/health`
- API dokümanı: `http://127.0.0.1:8000/docs`
- Konuşma başlatma ve olay izleme için `X-Session-API-Key` gerekir.

---

## 10. Hızlı kopyala-yapıştır özeti

```bash
# 1) Araçlar
node --version && npm --version && uv --version

# 2) Agent Canvas
npm install -g @openhands/agent-canvas

# 3) Başlat (sandbox için: OH_CONVERSATION_RUNTIME=docker agent-canvas)
agent-canvas

# 4) Tarayıcıda aç (genelde http://localhost:8000)
# 5) Settings → LLM: OpenAI uyumlu · https://api.deepseek.com · deepseek-flash
# 6) Workspace: AKİS klasörü

# 7) Doğrula
bash tools/test.sh
node tools/akis-akis-testi.mjs
```

## Kontrol listesi

- [ ] Node 24+, npm, uv kurulu
- [ ] `agent-canvas` açılıyor, tarayıcı bağlanıyor
- [ ] DeepSeek profili kaydedildi ve test mesajına yanıt geldi
- [ ] AKİS klasörü workspace olarak açıldı
- [ ] `AGENTS.md` ve `.agents/skills/` görünüyor
- [ ] `bash tools/test.sh` yeşil
- [ ] Anahtar repoda değil
