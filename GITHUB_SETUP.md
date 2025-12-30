# 📦 GitHub'a Yükleme Rehberi

## Adım 1: Git Repository Başlat

```bash
# Proje dizinine git
cd "C:\Users\emir ali\Desktop\TasKafa"

# Git repository başlat
git init

# Tüm dosyaları ekle
git add .

# İlk commit yap
git commit -m "Initial commit: TasKafa Task Manager"
```

## Adım 2: GitHub'da Repository Oluştur

1. https://github.com adresine git
2. Sağ üstteki **"+"** butonuna tıkla → **"New repository"**
3. Repository adı: `TasKafa` (veya istediğin isim)
4. **Public** veya **Private** seç (önerilen: Private)
5. **"Initialize this repository with a README"** seçeneğini işaretleme
6. **"Create repository"** butonuna tıkla

## Adım 3: GitHub'a Push Et

GitHub'da repository oluşturduktan sonra, sayfada gösterilen komutları kullan:

```bash
# Remote repository ekle (GitHub'dan aldığın URL'i kullan)
git remote add origin https://github.com/KULLANICI_ADIN/TasKafa.git

# Branch adını main yap (eğer master ise)
git branch -M main

# GitHub'a push et
git push -u origin main
```

**Not:** `KULLANICI_ADIN` yerine kendi GitHub kullanıcı adını yaz.

## Adım 4: Vercel'e Deploy Et (Opsiyonel)

GitHub'a yükledikten sonra:

1. https://vercel.com adresine git
2. GitHub hesabınla giriş yap
3. **"Add New Project"** butonuna tıkla
4. `TasKafa` repository'sini seç
5. **"Deploy"** butonuna tıkla
6. Birkaç dakika içinde canlıya alınır!

## Hızlı Komutlar

```bash
# Tüm adımlar tek seferde:
git init
git add .
git commit -m "Initial commit: TasKafa Task Manager"
git branch -M main
git remote add origin https://github.com/KULLANICI_ADIN/TasKafa.git
git push -u origin main
```

## Sorun Giderme

**Eğer git init yanlış yerde başlatıldıysa:**
```bash
# Önce proje dizinine git
cd "C:\Users\emir ali\Desktop\TasKafa"
# Sonra git init yap
git init
```

**Eğer "fatal: remote origin already exists" hatası alırsan:**
```bash
git remote remove origin
git remote add origin https://github.com/KULLANICI_ADIN/TasKafa.git
```

