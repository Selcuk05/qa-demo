# Demo: “Hatalı kod main’e giremez” (~5 dk)

Sunumdaki ESLint slaytında (#15) gösterilen hatalı `getUser` fonksiyonu,
gerçek bir projede editör, commit ve pull request aşamalarında yakalanır.

## Dallar

| Dal                | İçerik                                                          |
| ------------------ | --------------------------------------------------------------- |
| `main`             | Çalışan uygulama: kullanıcı listesi                             |
| `demo/hatali`      | Kullanıcı detayı, hatalı kodla (`--no-verify` ile commit’lendi) |
| `demo/duzeltilmis` | Aynı özellik, düzeltilmiş kodla                                 |

## Bir kerelik GitHub kurulumu (sunumdan önce)

1. GitHub’da **herkese açık** boş bir repo açın (ör. `qa-demo`). Kişisel hesaplarda
   branch protection ücretsiz olarak yalnızca herkese açık repolarda çalışır.
2. `.github/CODEOWNERS` içindeki `GITHUB_KULLANICI_ADI` yerine review yapacak
   **ikinci hesabın** adını yazıp commit’leyin.
3. Repoyu ve dalları gönderin:
   ```bash
   git remote add origin https://github.com/<kullanici>/qa-demo.git
   git push -u origin main demo/hatali demo/duzeltilmis
   ```
4. **Settings → Branches → Add branch ruleset** (hedef: `main`):
   - Require a pull request before merging, en az 1 onay
   - Require status checks to pass → `quality` işini seçin
     (seçenek, CI bir kez çalıştıktan sonra listede görünür)
5. İki PR açın (base: `main`):
   - `demo/hatali` → başlık: **feat: kullanıcı detayı (hatalı)**. CI kırmızı olur.
   - `demo/duzeltilmis` → başlık: **feat: kullanıcı detayı**. CI yeşil olur.
6. İkinci hesapla:
   - Hatalı PR’a satır yorumu + **Request changes**:
     `issue (blocking): fetch önünde await yok, res bir Promise. res.status her zaman undefined olur.`
   - Düzeltilmiş PR’a **Approve**.
7. Sunumdan önce iki PR sayfasını tarayıcı sekmelerinde açık bırakın.

## Sahnede

**Hazırlık:** VS Code’da `qa-demo` klasörü açık, terminal hazır.

```bash
npm run demo:baslat
```

### 1. Editör (~1 dk)

`src/user.ts` dosyasını açın.

- ESLint: `==`, `let data`, `unused` altı çizili.
- TypeScript: `res.status` → _Property 'status' does not exist on type 'Promise<Response>'_.
- Söylenecek: “Slayttaki kod bu. Editör daha kaydetmeden üç sorunu görüyor.”

### 2. Commit (~1 dk)

```bash
git commit -m "feat: kullanıcı detayı"
```

- Husky + lint-staged commit’i **durdurur**. `let` → `const` kendiliğinden düzelir,
  kalan 2 hata listelenir.
- Söylenecek: “Ama bu kontrol benim bilgisayarımda ve atlanabilir:”

```bash
git commit --no-verify -m "feat: kullanıcı detayı"
```

- Commit geçer. “İşte bu yüzden CI şart.”

### 3. Pull request (~2–3 dk)

Tarayıcıda **hatalı PR**:

- **Checks**: `quality` işi kırmızı, `npm run lint` adımında durmuş (fail fast).
- **Merge** butonu kilitli (branch protection).
- Reviewer yorumu: `issue (blocking): …`. ESLint’in kaçırdığı `await` hatasını insan yakaladı.

**Düzeltilmiş PR**:

- `Files changed`: `await` eklendi, `===`, `const`, kullanılmayan değişken silindi.
- CI yeşil, onay var, **Merge** açık. Birleştirin.

## Yedek planlar

- İnternet yoksa: 3. adımı PR ekran görüntüleriyle anlatın.
- Yerelde CI’ın aynısını göstermek için `demo/hatali` dalında:
  `npm run lint`, `npx tsc --noEmit`, `npm test`.
- Demoyu baştan almak için yine `npm run demo:baslat`.

## Faydalı komutlar

```bash
npm run dev        # uygulamayı tarayıcıda aç
npm run lint       # ESLint
npm run typecheck  # TypeScript
npm test           # Vitest
```
