<div align="center">

# OPİFEX HONEYPOT MINI

**Sahte HTTP portu açıp gelen tarama botlarını ve şüpheli istekleri canlı JSONL dosyasına loglayan eğitim aracı**

![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Zero Deps](https://img.shields.io/badge/Dependencies-Zero-8B5CF6?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)
[![Opifex](https://img.shields.io/badge/Web-opifex.com.tr-7C3AED?style=for-the-badge)](https://opifex.com.tr/)

</div>

---

## Önizleme

<div align="center">
  <img src="preview.svg" alt="OPİFEX HONEYPOT MINI Önizleme" width="100%" />
</div>

## Özellikler

- **Canlı İstek Loglama:** Gelen her isteğin IP, metod, yol, User-Agent ve gövdesini kaydeder
- **Şüpheli Desen Uyarısı:** `/.env`, `/wp-login.php`, `/admin`, SQLi/XSS denemelerini kırmızı işaretler
- **JSONL Çıktı:** Tüm yakalamaları `honeypot_logs.jsonl` dosyasına yazar

## Kullanım

```bash
node opifex_honeypot.js [port=8088]
```

## Lisans

Bu proje [MIT Lisansı](LICENSE) ile lisanslanmıştır.

---

<div align="center">

⚡ **[Opifex](https://opifex.com.tr/)** tarafından geliştirildi · **[opifex.com.tr](https://opifex.com.tr/)**

</div>
