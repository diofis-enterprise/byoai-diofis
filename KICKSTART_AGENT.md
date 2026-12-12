# Panduan pengembangan BYOAI

Baca [visi](PRODUCT_VISION.md), [kontrak produk](PRD.md) dan [roadmap](ROADMAP.md). Periksa branch dan pekerjaan aktif sebelum mengubah repo.

1. Tentukan apakah perubahan berlaku untuk semua bidang atau satu modul. Simpan aturan khusus di skills/<slug>/. Hindari dependensi pada modul tertentu di jalur umum.
2. Untuk modul baru, mulai dari [panduan pakar](skills/module-author/SKILL.md). Sertakan contoh sintetis, kondisi berhenti, sumber dan hak penggunaan. Uji melalui start_module. Tambahkan kartu di docs/index.html bila masuk katalog publik.
3. Untuk perubahan inti, pertahankan proyek lama, akses anonim ke katalog, pemisahan pemilik dan instalasi tanpa layanan Diofis. Jalankan npm ci dan bash test.sh dengan Node.js 24 di Linux.
4. Periksa hasil metode secara terpisah bersama pakar. Catat bukti dan batas tes di PR. Perbarui ROADMAP.md bila status berubah.
5. Publikasikan hanya docs/ melalui Pages. Jangan menaruh database, token atau konfigurasi privat di sana. Verifikasi layanan publik secara terpisah sebelum menyebutnya aktif.

## Verifikasi Studio Pakar

Baca [arah produk](PRODUCT_DIRECTION.md). Daftarkan hanya modul yang boleh disebarluaskan dalam daftar eksplisit studio/build.mjs. Bangun dengan `node studio/build.mjs`. Jangan edit docs/studio.html secara manual. Tes standar mengecek sinkronisasi hasil build. Untuk tes browser opsional di Linux, pasang playwright-core dan @sparticuz/chromium di lingkungan pengujian terisolasi dan jalankan `node studio/check-browser.mjs` dari root repo. Uji ini memakai draf sintetis dan tidak mengirim usulan publik.

## Sesi baru untuk DeepSeek atau agen lain

Gunakan checkout yang memuat [AGENTS.md](AGENTS.md). Bila PR #1 masih terbuka dan main belum memuat paket ini, ambil branch feat/multidomain-modules. Mulai sesi baru tanpa riwayat chat. Berikan perintah berikut.

> Read AGENTS.md, PROJECT_MEMORY.md and TASKS.md. Report the active ID, base SHA, scope, acceptance checks and stop point. Rehearse the documented baseline and reproduce the defect. On a new topic branch implement only P2-01 with regression tests. If the pointer differs, stop and report. Update the task and memory with evidence. Return the diff summary, exact test results and next task. Do not merge, deploy or continue to P2-02.
