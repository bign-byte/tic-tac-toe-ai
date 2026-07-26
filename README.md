# Neon Üçlü — Tic Tac Toe

Modern, responsive ve tamamen tarayıcıda çalışan bir Tic Tac Toe oyunu.

## Özellikler

- Yenilmez minimax yapay zekâsı
- Arkadaşla aynı cihazda iki oyunculu mod
- Tur ve beraberlik skorları
- Mobil ve masaüstüne uyumlu arayüz
- Klavye kısayolu (`R` ile yeni tur)
- Paket, derleme veya hesap gerektirmez

## Yerelde çalıştırma

Depoyu Visual Studio Code ile açın ve şu seçeneklerden birini kullanın:

1. `index.html` dosyasına çift tıklayarak doğrudan tarayıcıda açın.
2. VS Code **Live Server** eklentisi kuruluysa `index.html` üzerinde sağ tıklayıp **Open with Live Server** seçin.
3. Python kuruluysa proje klasöründe `python -m http.server 8000` çalıştırıp `http://localhost:8000` adresini açın.

## Teknik yapı

Saf HTML, CSS ve JavaScript kullanır. Yapay zekâ, tüm olası oyun durumlarını minimax ile değerlendirerek en iyi hamleyi seçer.
