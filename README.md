# 🎯 TasKafa - Task Manager

Modern ve kullanıcı dostu bir görev yönetim uygulaması.

## Özellikler

- ✅ **Görev Listesi**: Tüm görevlerinizi tek bir yerde görüntüleyin
- 📅 **Takvim Görünümü**: Görevlerinizi takvim üzerinde görüntüleyin
- ➕ **Esnek Görev Ekleme**: Tarihli veya tarihsiz görevler ekleyebilirsiniz
- ✨ **Eğlenceli Tamamlama**: Görevleri tamamladığınızda mutlu edici animasyonlar
- 💾 **Yerel Depolama**: Tüm verileriniz tarayıcınızda saklanır
- 🎨 **Modern UI**: Güzel ve kullanıcı dostu arayüz
- 🌙 **Karanlık Mod**: Göz yormayan karanlık tema
- 📱 **Responsive**: Mobil ve masaüstünde mükemmel çalışır

## Kurulum

### Development (Geliştirme)

```bash
npm install
npm run dev
```

### Production (Canlıya Alma)

```bash
# Build al
npm run build

# Local'de test et
npm run preview

# Veya basit sunucu ile çalıştır
npm install -g serve
serve -s dist
```

### Online'e Deploy Etme

**Vercel (Önerilen - Ücretsiz):**
1. https://vercel.com adresine git
2. GitHub repo'nu bağla
3. Otomatik deploy!

**Netlify:**
1. https://netlify.com adresine git
2. `dist` klasörünü sürükle-bırak
3. Anında canlıya alınır!

Detaylı bilgi için `DEPLOY.md` dosyasına bakın.

## Kullanım

1. "Yeni Görev Ekle" butonuna tıklayın
2. Görev başlığını girin (zorunlu)
3. İsterseniz açıklama ekleyin
4. İsterseniz tarih seçin (opsiyonel)
5. Görevinizi tamamladığınızda checkbox'a tıklayın veya silin
6. Takvimde bir güne tıklayarak o gün için görev ekleyebilirsiniz

## Teknolojiler

- React 18
- Vite
- date-fns
- CSS3 Animations
