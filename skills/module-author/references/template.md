# Berkas skills/<slug>/SKILL.md

Gunakan slug huruf kecil ASCII, angka dan tanda hubung. Pastikan unik dan sama dengan name.

```md
---
name: nama-modul
description: "Untuk siapa, kapan digunakan, dan keluaran yang dihasilkan."
---
## Masukan wajib dan satuan
## Langkah dan aturan keputusan
## Batas penggunaan dan kondisi berhenti
## Format hasil dan cara memeriksa
## Rujukan, versi metode, peninjau
```

# Berkas skills/<slug>/references/cases.md

Untuk setiap kasus tulis input sintetis, hasil yang diharapkan dan alasannya. Contoh metode analisis waktu henti satu fleet berikut hanya berlaku untuk waktu kalender terdampak.

- Normal. Gangguan 08.00–08.20 menghasilkan 20 menit.
- Batas. Unit A 08.00–08.20 dan unit B 08.10–08.30. Laporkan dua kejadian masing-masing 20 menit, irisan 10 menit, total kalender 30 menit. Jangan gunakan 30 menit untuk metrik unit-menit.
- Tidak lengkap. Akhir kejadian kosong. Minta waktu selesai atau batas observasi sebelum menghitung total.

Format di atas untuk pengelola yang mengemas kontribusi setelah peninjauan. Dalam chat cukup kembalikan dokumen berbagian sesuai SKILL.md. Pengelola memindahkan Tujuan, Wawancara dan Hasil ke panduan modul, Kasus uji ke references/cases.md dan Riwayat ke catatan versi. Saat merevisi, periksa dampak pada referensi, pintasan, hak distribusi dan hasil kasus lama.
