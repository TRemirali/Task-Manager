# 🚀 TasKafa - Deployment Rehberi

## Seçenek 1: Online'e Deploy Etme (Önerilen - Ücretsiz)

### Vercel ile (En Kolay)

1. **Build al:**
   ```bash
   npm run build
   ```

2. **Vercel'e deploy et:**
   - https://vercel.com adresine git
   - GitHub hesabınla giriş yap
   - "New Project" butonuna tıkla
   - GitHub repo'nu seç veya projeyi sürükle-bırak
   - Vercel otomatik olarak build edip deploy edecek
   - Her değişiklikte otomatik güncellenir!

### Netlify ile

1. **Build al:**
   ```bash
   npm run build
   ```

2. **Netlify'e deploy et:**
   - https://netlify.com adresine git
   - "Add new site" → "Deploy manually"
   - `dist` klasörünü sürükle-bırak
   - Anında canlıya alınır!

## Seçenek 2: Local'de Kullanma

### Basit HTTP Sunucusu ile

1. **Build al:**
   ```bash
   npm run build
   ```

2. **Basit sunucu kur:**
   ```bash
   # Global olarak serve kur
   npm install -g serve
   
   # Build klasörünü sun
   serve -s dist
   ```

3. **Tarayıcıda aç:**
   - http://localhost:3000 adresine git
   - Artık her zaman çalışır!

### Python ile (Python yüklüyse)

```bash
npm run build
cd dist
python -m http.server 8000
```

Sonra http://localhost:8000 adresine git.

## Seçenek 3: Desktop Uygulaması (Electron)

Daha gelişmiş bir çözüm isterseniz Electron ile desktop app yapabiliriz.

## Önemli Notlar

- ✅ Verileriniz LocalStorage'da saklanır (tarayıcıda)
- ✅ Online deploy ederseniz, veriler sadece o tarayıcıda kalır
- ✅ Farklı cihazlarda kullanmak için verileri senkronize etmek gerekir (ileride eklenebilir)

## Hızlı Başlangıç

```bash
# 1. Build al
npm run build

# 2. Test et (local)
npm run preview

# 3. Deploy et (Vercel önerilir)
# vercel.com'a git ve projeyi yükle
```

