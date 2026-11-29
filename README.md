# Portofolio QA

Portofolio statis yang siap dipublikasikan dengan GitHub Pages. Tidak perlu proses build: halaman membaca data dari `qa-portfolio-config.json`.

## Menambahkan aset

Taruh file dengan nama dan lokasi berikut supaya langsung terbaca. Jika ingin memakai nama lain, ubah path-nya di `qa-portfolio-config.json`.

| Folder | File |
| --- | --- |
| `assets/images/` | `profile-photo.jpg`, `spp-thumbnail.png`, `spp-erd-diagram.png`, `spp-dashboard.png`, `spp-jmeter-summary.png`, `spp-bug-report.png` |
| `assets/images/` | `js-analyzer-thumbnail.png`, `js-analyzer-output.png`, `js-analyzer-validation-table.png`, `automation-thumbnail.png`, `qase-test-suite.png`, `postman-test-results.png` |
| `assets/images/` | `cert-test-automation.png`, `cert-software-testing.png`, `cert-gemini-student.png`, `cert-fullstack-web.png` |
| `assets/gifs/` | `spp-e2e-flow.gif`, `js-analyzer-demo.gif`, `selenium-automation-run.gif` |
| `assets/docs/` | `CV-Zidane-Zahran.pdf`, `SRS-Sistem-Rekap-SPP.pdf` |
| `assets/qa-files/` | `spp-api-crud-test.jmx`, `api-test-collection.postman_collection.json` |
| `reports/spp-jmeter-dashboard/SPPDH laporan uji API-jmeter/` | Seluruh isi laporan HTML JMeter, termasuk `index.html` |
| `reports/testng-report/` | Seluruh isi laporan HTML TestNG, termasuk `index.html` |

Folder di atas sudah tersedia. File `.gitkeep` hanya menjaga folder kosong tetap ikut terunggah; boleh dihapus setelah folder berisi aset.

### Beberapa report JMeter dengan nama `index.html`

Nama file boleh sama, asalkan setiap report disimpan di folder berbeda. Salin seluruh isi hasil generate JMeter—bukan hanya `index.html`—agar file CSS, JavaScript, dan data pendukung report ikut tersedia. Contohnya:

```text
reports/
  spp-jmeter-load-test/
    index.html
    content/
    sbadmin2-1.0.7/
  spp-jmeter-stress-test/
    index.html
    content/
    sbadmin2-1.0.7/
```

Lalu tambahkan tautan untuk tiap report pada `qaArtifacts` proyek yang sesuai di `qa-portfolio-config.json`:

```json
"jmeterHtmlReport": "./reports/spp-jmeter-dashboard/index.html",
"Laporan JMeter - Uji Beban": "./reports/spp-jmeter-load-test/index.html",
"Laporan JMeter - Uji Stress": "./reports/spp-jmeter-stress-test/index.html"
```

Setiap tautan akan tampil di bagian artefak proyek. Nama properti tambahan di atas dipakai sebagai label tautan, jadi kamu bisa menggantinya sesuai skenario pengujian.

## Mengisi tautan profil

Sebelum publikasi, buka `qa-portfolio-config.json` dan ganti nilai contoh seperti `USERNAME_GITHUB_ANDA`, `USERNAME_ANDA`, dan `GANTI_ID_SPREADSHEET_...` dengan tautan milikmu. Tautan yang masih berupa placeholder tidak ditampilkan di halaman.

## Preview lokal

Jalankan folder ini menggunakan ekstensi **Live Server** di VS Code, lalu buka halaman yang disajikan. Jangan membuka `index.html` langsung karena browser memblokir pembacaan file JSON melalui `fetch`.

## Upload ke GitHub dan aktifkan GitHub Pages

1. Buat repository baru di GitHub. Jika ingin GitHub Pages gratis, pastikan repository bersifat **Public**.
2. Dari terminal di folder ini, hubungkan dan unggah:

   ```bash
   git remote add origin https://github.com/USERNAME_GITHUB_ANDA/NAMA-REPOSITORY.git
   git add .
   git commit -m "Initial portfolio"
   git push -u origin main
   ```

   Ganti URL repository dengan URL milikmu. Repository lokal sudah diinisialisasi pada branch `main`.
3. Di repository GitHub, buka **Settings → Pages**.
4. Pada **Build and deployment**, pilih **Deploy from a branch**, pilih branch `main` dan folder `/(root)`, lalu tekan **Save**.
5. Setelah proses deploy selesai, situs tersedia di `https://USERNAME_GITHUB_ANDA.github.io/NAMA-REPOSITORY/`. Untuk repository bernama `USERNAME_GITHUB_ANDA.github.io`, alamatnya tanpa nama repository di akhir.

Unggah aset dengan nama yang tercantum di atas bersama perubahan lainnya menggunakan `git add`, `git commit`, lalu `git push`. GitHub membatasi satu file biasa hingga 100 MB; perkecil aset besar sebelum mengunggahnya.
