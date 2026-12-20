# Demo: “Hatalı kod main’e giremez” (~5 dk)

Sunumdaki ESLint slaytında (#15) gösterilen hatalı `getUser` fonksiyonu,
gerçek bir projede editör, commit ve pull request aşamalarında yakalanır.

Bu dosyayı **yukarıdan aşağı, sırayla** uygulayın. Bir adımın kontrol kutusu
tamamlanmadan sonrakine geçmeyin.

Bu kurulum **tek GitHub hesabı** içindir. GitHub, PR sahibinin kendi PR’ını
approve etmesine veya Request changes vermesine izin vermez. Bu yüzden
ruleset’te onay sayısı **0** kalır. İnsan review’u, hatalı PR’a bırakılan
satır yorumuyla gösterilir. Merge kilidi CI’a bağlıdır.

## Dallar

| Dal                | İçerik                                                          |
| ------------------ | --------------------------------------------------------------- |
| `main`             | Çalışan uygulama: kullanıcı listesi                             |
| `demo/hatali`      | Kullanıcı detayı, hatalı kodla (`--no-verify` ile commit’lendi) |
| `demo/duzeltilmis` | Aynı özellik, düzeltilmiş kodla                                 |

GitHub’da default branch **`main`** olmalı. PR’ların base’i de **`main`** olmalı.

## Sunumdan önce: hesap ve araçlar

- [x] Tek GitHub hesabıyla giriş yapılmış
- [x] Bu klasör yerelde duruyor, `main` dalındasınız
- [x] Node.js kurulu (`node -v`)

Yerel kontrol:

```bash
git switch main
git status
git branch
```

Görmeniz gerekenler: `main`, `demo/hatali`, `demo/duzeltilmis`. Remote olmamalı.

İsteğe bağlı: `npm install` (klasörde `node_modules` yoksa).

## Sunumdan önce: GitHub kurulumu

Sıra önemli. Ruleset’i CI bir kez yeşil olmadan açmayın. `main` korumaya
alındıktan sonra doğrudan push çalışmaz.

### 1. Boş ve herkese açık repo açın

GitHub → **New repository**

- Visibility: **Public** (kişisel hesapta branch protection ücretsiz olarak
  yalnızca public repoda çalışır)
- **Add a README**, **.gitignore**, **license** kutularını işaretlemeyin
- Repo boş oluşmalı

- [x] Repo public
- [x] Repoda henüz commit yok

Eski deneme reposunu kullanmayın. Yeni repo açın.

### 2. Actions’ı açın

Repo henüz boşken **Default branch** ayarı görünmez. GitHub bu alanı ilk
push’tan sonra oluşturur. Şimdilik yalnızca Actions’a bakın.

**Settings → Actions → General**

- [x] **Allow all actions and reusable workflows** seçili

Hesap düzeyinde de kapalı olabilir:
[github.com/settings/actions](https://github.com/settings/actions)

### 3. Kullanılmayan CODEOWNERS’ı silin ve DEMO.md’yi commit edin

Tek hesapta CODEOWNERS işe yaramaz: GitHub, PR sahibini kendi PR’ına reviewer
olarak atamaz. Kullanılmayan dosyayı tutmayın. Demo dallarında da silin;
yoksa PR’da gereksiz CODEOWNERS farkı görünür.

```bash
git switch main
git add -u
git add DEMO.md
git commit -m "chore: tek hesaplı demo kurulumu"

git switch demo/hatali
git rm .github/CODEOWNERS
git commit -m "chore: kullanılmayan CODEOWNERS kaldırıldı"

git switch demo/duzeltilmis
git rm .github/CODEOWNERS
git commit -m "chore: kullanılmayan CODEOWNERS kaldırıldı"

git switch main
```

- [ ] Üç dalda da `.github/CODEOWNERS` yok
- [ ] Tekrar `main` üzerindesiniz

### 4. Önce yalnızca `main`’i gönderin

Üç dalı aynı anda göndermeyin. İlk giden dal GitHub’da default branch olabilir.

```bash
git remote add origin https://github.com/<kullanici>/qa-demo.git
git push -u origin main
```

Kontrol:

- [ ] Repo ana sayfasında branch menüsü **`main`**
- [ ] **Settings → General** sayfasında **Default branch** artık görünür ve **`main`** yazar
- [ ] **Actions** sekmesinde `CI` çalışması var
- [ ] `main` üzerindeki `quality` işi **yeşil**

Bu aşamada tek dal olduğu için default branch değiştirme kalemi çıkmayabilir.
Yeter ki yazan değer `main` olsun.

`quality` kırmızıysa kuruluma devam etmeyin; log’a bakın.
Actions boşsa 2. adıma dönün, sonra:

```bash
git commit --allow-empty -m "chore: CI tetikle"
git push origin main
```

### 5. Demo dallarını gönderin

```bash
git push -u origin demo/hatali demo/duzeltilmis
```

- [ ] GitHub’da üç dal var: `main`, `demo/hatali`, `demo/duzeltilmis`
- [ ] Ana sayfadaki branch menüsü hâlâ **`main`**

Default branch yanlışsa, artık birden fazla dal olduğu için değiştirebilirsiniz:
**Settings → General → Default branch** yanındaki kalem → **`main`** → Update.

### 6. `main` ruleset’ini açın

**Settings → Rules → Rulesets → New branch ruleset**  
(veya **Settings → Branches → Add branch ruleset**)

- Name: `main-koruma`
- Enforcement: **Active**
- Target: **Include default branch** veya **`main`**
- [ ] **Require a pull request before merging**
  - Required approvals: **0**
- [ ] **Require status checks to pass**
  - Check: listeden **`quality`** seçin
  - Listede yoksa CI henüz bitmemiştir; 4. adıma dönün
  - Elle `quality` yazıp kaydetmeyin; yanlış isim PR’da sonsuza kadar
    `Expected — Waiting for status to be reported` bırakır

- [ ] Ruleset Active, hedef `main`
- [ ] Onay sayısı 0 (1 yaparsanız kendi PR’ınızı birleştiremezsiniz)

Bundan sonra `git push origin main` reddedilir. Bu beklenen davranıştır.

### 7. İki PR açın

GitHub → **Pull requests → New pull request**  
**base: `main`** ← compare: ilgili dal

PR 1:

- base: `main` ← compare: `demo/hatali`
- başlık: **feat: kullanıcı detayı (hatalı)**
- [ ] Checks’te `quality` görünüyor
- [ ] `quality` **kırmızı** (`npm run lint` adımında durmuş olmalı)
- [ ] Merge kilitli

PR 2:

- base: `main` ← compare: `demo/duzeltilmis`
- başlık: **feat: kullanıcı detayı**
- [ ] `quality` **yeşil**
- [ ] Merge açık (onay beklenmiyor)

Checks boşsa veya `quality Expected — Waiting...` yazıyorsa:

1. Default branch `main` mi?
2. Actions açık mı?
3. Actions sekmesinde run var mı?
4. Ruleset’teki check adı gerçekten `quality` mi?

Run yoksa PR’ı kapatıp yeniden açın.

### 8. Hatalı PR’a satır yorumu bırakın

Kendi hesabınızla hatalı PR’ı açın. **Approve** ve **Request changes** bu
PR’da kapalıdır; satır yorumu yeter.

1. **Files changed** → `src/user.ts` içinde `fetch` satırı
2. Satır yorumu:
   `issue (blocking): fetch önünde await yok, res bir Promise. res.status her zaman undefined olur.`

Düzeltilmiş PR’da **Files changed** kontrolü:

- `await` var
- `===` var
- `const` var
- kullanılmayan değişken yok

- [ ] Hatalı PR: satır yorumu + kırmızı CI + Merge kilitli
- [ ] Düzeltilmiş PR: yeşil CI + Merge açık

Düzeltilmiş PR’ı sunumdan önce birleştirmeyin. Sahnede birleştireceksiniz.

### 9. Sunum öncesi son kontrol

- [ ] VS Code’da `qa-demo` klasörü açık, dal `main`
- [ ] Terminal hazır
- [ ] Tarayıcıda GitHub hesabı açık
- [ ] İki PR ayrı sekmelerde açık
- [ ] Hatalı PR kırmızı ve yorumlu, düzeltilmiş PR yeşil
- [ ] `npm run demo:baslat` bir kez denenmiş (sonra tekrar çalıştırıp sahneye hazır bırakın)

## Sahnede

**Hazırlık:** VS Code’da `qa-demo` klasörü açık, terminal hazır.

```bash
npm run demo:baslat
```

Bu komut `main`’den `canli-demo` dalını açar ve hatalı dosyaları staged getirir.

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
- Satır yorumu: `issue (blocking): …`. ESLint’in kaçırdığı `await` hatasını insan yakaladı.
- Söylenecek: “Gerçek ekipte bunu ikinci kişi Request changes ile kilitler.
  Burada aynı noktayı satır yorumuyla görüyoruz; merge’i CI kilitliyor.”

**Düzeltilmiş PR**:

- `Files changed`: `await` eklendi, `===`, `const`, kullanılmayan değişken silindi.
- CI yeşil, **Merge** açık. Birleştirin.

## Takılırsanız

| Belirti                                                 | Muhtemel neden                       | Ne yapın                                                                  |
| ------------------------------------------------------- | ------------------------------------ | ------------------------------------------------------------------------- |
| `GH013` / `Changes must be made through a pull request` | Ruleset açıkken `main`’e push        | Değişikliği yeni dal + PR ile alın                                        |
| Settings’te Default branch yok                          | Repo henüz boş, ilk push yapılmamış  | Önce yalnızca `main`’i gönderin                                           |
| Default branch `demo/duzeltilmis`                       | İlk push’ta o dal öne geçmiş         | Settings → General → Default branch → `main`                              |
| Actions’ta 0 run, PR’da Checks (0)                      | Actions kapalı veya CI tetiklenmemiş | Actions’ı açın, PR’ı kapatıp açın                                         |
| `quality Expected — Waiting for status to be reported`  | Check hiç raporlanmamış              | CI’ın gerçekten çalıştığını ve check adının `quality` olduğunu doğrulayın |
| PR’da `.github/CODEOWNERS` görünüyor                    | Demo dalında dosya duruyor           | 3. adımdaki `git rm` commit’lerini yapın                                  |
| Approve / Request changes gri                           | Kendi PR’ınız                        | Normal. Satır yorumu bırakın                                              |
| Düzeltilmiş PR’da Merge kilitli, CI yeşil               | Ruleset 1 onay istiyor               | Required approvals değerini **0** yapın                                   |
| `quality` listede yok                                   | CI henüz bir kez bitmemiş            | `main` push’undaki yeşil run’ı bekleyin                                   |

## Yedek planlar

- İnternet yoksa: 3. adımı PR ekran görüntüleriyle anlatın.
- Yerelde CI’ın aynısını göstermek için `demo/hatali` dalında:
  `npm run lint`, `npx tsc --noEmit`, `npm test`.
- Demoyu baştan almak için yine `npm run demo:baslat`.
- Sahne öncesi `canli-demo` dalında kaldıysanız: `git switch main`.

## Faydalı komutlar

```bash
npm run dev        # uygulamayı tarayıcıda aç
npm run lint       # ESLint
npm run typecheck  # TypeScript
npm test           # Vitest
```
