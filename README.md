# SNT104 Çalışma Atlası

SNT104 ara sınavına hazırlık için çalışma notları ve görsel atlas. Ege uygarlıklarından Yüksek Rönesans'a kadar sanat tarihi ünitelerini ve mitoloji ikonografisini görsellerle özetler; aşağıdaki 10 ünite ara sınav konularını kapsar.

**Canlı site:** https://snt104-atlas.pages.dev

## Üniteler

Ana sayfada ara sınav konularına karşılık gelen 10 ünite kartı bulunur:

| Ünite | Sayfa |
|---|---|
| Ege uygarlıkları (Minos, Miken) | `yunan.html#ege` |
| Antik Yunan heykeli | `yunan.html#yunan` |
| Yunan seramiği | `yunan.html#vazo` |
| Yunan mimarisi (Dor, İyon, Korint) | `yunan.html#sutun` |
| Roma sanatı | `roma.html` |
| Bizans ve Gotik | `bizans.html` |
| Ön ve Erken Rönesans (Floransa) | `floransa.html` |
| Venedik ve Kuzey Rönesansı | `venedik-kuzey.html` |
| Yüksek Rönesans | `yuksek.html` |
| Mitoloji ve ikonografi | `mitoloji.html` |

## Yapı

```
index.html          Ana sayfa (ünite kartları)
*.html              7 alt sayfa
atlas.css           Ortak stil
lb.js               Görsel görüntüleyici (lightbox)
img/                Sayfalardaki görseller
img/hd/             Yakınlaştırma için yüksek çözünürlüklü sürümler
```

Tamamen statik bir sitedir: build adımı, framework veya bağımlılık yoktur.

## Görsel görüntüleyici

`lb.js` sayfadaki görsellere tıklanınca tam ekran görüntüleyici açar:

- İlk tık: tam ekran açar. `img/hd/` altında aynı adla bir dosya varsa onu yükler.
- Görselin üstüne ikinci tık: tıklanan noktaya 2,5 kat yakınlaşır, bir tık daha uzaklaştırır.
- `‹` / `›` veya ok tuşları: önceki / sonraki görsel. `✕`, `Esc` ya da boşluğa tık: kapatır.

Bazı görsellerin `img/hd/` sürümü henüz yok; bunlarda yakınlaştırma normal çözünürlükteki görselle çalışır. Yeni bir HD görsel eklemek için `img/` altındaki dosyayla aynı adı vererek `img/hd/` klasörüne koymak yeterlidir.

## Yerelde açma

Herhangi bir statik sunucu yeterli:

```bash
python3 -m http.server 8000
```

Ardından http://localhost:8000 adresini açın.

## Yayınlama

Site Cloudflare Pages'te `snt104-atlas` projesi olarak yayınlanır:

```bash
npx wrangler pages deploy . --project-name snt104-atlas --branch main
```
