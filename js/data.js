
        const databaseKode = {
            pertemuan2: [
                {
                    nama: "Contoh01.html",
                    deskripsi: "Struktur kerangka dasar dokumen web HTML.",
                    kode: `<html>\r\n<head>\r\n    <title>Judul Web</title>\r\n</head>\r\n<body>\r\n    <p>Testing</p>\r\n</body>\r\n</html>`,
                    output: `<div class="bg-white p-4 rounded-xl shadow-sm text-left"><p class="text-gray-800">Testing</p></div>`,
                    penjelasan: `<p>Memperkenalkan struktur paling minimal untuk membangun berkas halaman HTML menggunakan tag kontainer utama <code>&lt;html&gt;</code>, <code>&lt;head&gt;</code>, dan <code>&lt;body&gt;</code>.</p>`
                },
                {
                    nama: "Contoh02.html",
                    deskripsi: "Latihan pemformatan teks, warna latar belakang, elemen font, dan marquee.",
                    kode: `<html>\r\n<head>\r\n<title>Contoh 02</title>\r\n</head>\r\n<body bgcolor=\"#00CCFF\" text=\"#FF0000\">\r\n<p> Ini adalah contoh penggunaan formating TAG dalam HTML <br>\r\nmasing-masing TAG memiliki atribut masing-masing<br> </p>\r\n<font color=\"#000000\">Ini juga termasuk contoh penggunaan formating\r\nTAG<br></font>\r\n<h1><marquee width=\"50%\" bgcolor=\"#000099\">Ini juga salah satu\r\npenggunaan Tag</marquee> </h1>\r\n</body>\r\n</html>`,
                    output: `<div style="background-color: #00CCFF; color: #FF0000; padding: 15px; border-radius: 12px; text-left: left;"><p>Ini adalah contoh penggunaan formating TAG dalam HTML<br>masing-masing TAG memiliki atribut masing-masing</p><font color="#000000">Ini juga termasuk contoh penggunaan formating TAG<br></font><h1><marquee width="50%" bgcolor="#000099" style="color: white; padding: 5px;">Ini juga salah satu penggunaan Tag</marquee></h1></div>`,
                    penjelasan: `<p>Mendemonstrasikan atribut pewarnaan layout dasar lewat <code>bgcolor</code> dan <code>text</code> pada tag body, manipulasi warna teks lokal via tag <code>&lt;font&gt;</code>, serta teks bergerak memakai tag <code>&lt;marquee&gt;</code>.</p>`
                },
                {
                    nama: "Contoh03.html",
                    deskripsi: "Penyusunan tabel rekaman data siswa lengkap (Udin, abam, kiboy).",
                    kode: `<!DOCTYPE html PUBLIC \"-//W3C//DTD XHTML 1.0 Transitional//EN\"\r\n\"http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd\">\r\n<html xmlns=\"http://www.w3.org/1999/xhtml\">\r\n<head>\r\n<meta http-equiv=\"Content-Type\" content=\"text/html; charset=utf-8\" />\r\n<title>Contoh 03 - Penggunaan Tabel</title>\r\n</head>\r\n\r\n<body>\r\n<h1>Tabel Data Siswa</h1>\r\n\r\n<table border=\"1\" bgcolor=\"pink\">\r\n<tr>\r\n<th>Nim</th>\r\n<th>Nama</th>\r\n<th>Alamat</th>\r\n<th>Tempat, Tanggal Lahir</th>\r\n<th>Jurusan</th>\r\n</tr>\r\n\r\n<tr>\r\n<td>12110001</td>\r\n<td>Udin</td>\r\n<td>Cengkareng</td>\r\n<td>Jakarta, 20 Agustus 1990</td>\r\n<td>Sistem Informasi</td>\r\n</tr>\r\n\r\n<tr>\r\n<td>12110002</td>\r\n<td>abam</td>\r\n<td>Tangerang</td>\r\n<td>Semarang, 01 Januari 1989</td>\r\n<td>Sistem Informasi</td>\r\n</tr>\r\n\r\n<tr>\r\n<td>12110003</td>\r\n<td>kiboy</td>\r\n<td>Bogor</td>\r\n<td>Jakarta, 18 September 1988</td>\r\n<td>Sistem Informasi</td>\r\n</tr>\r\n\r\n</table>\r\n\r\n</body>\r\n</html>`,
                    output: `<div class="bg-white p-4 rounded-xl shadow-sm text-left"><h2 class="font-bold mb-2">Tabel Data Siswa</h2><table border="1" style="background-color: pink; border-color: #f48fb1;" class="w-full text-xs text-left"><tr class="bg-pink-200"><th class="p-1.5 border">Nim</th><th class="p-1.5 border">Nama</th><th class="p-1.5 border">Alamat</th><th class="p-1.5 border">TTL</th><th class="p-1.5 border">Jurusan</th></tr><tr><td class="p-1.5 border">12110001</td><td class="p-1.5 border">Udin</td><td class="p-1.5 border">Cengkareng</td><td class="p-1.5 border">Jakarta, 20-08-1990</td><td class="p-1.5 border">SI</td></tr><tr><td class="p-1.5 border">12110002</td><td class="p-1.5 border">abam</td><td class="p-1.5 border">Tangerang</td><td class="p-1.5 border">Semarang, 01-01-1989</td><td class="p-1.5 border">SI</td></tr><tr><td class="p-1.5 border">12110003</td><td class="p-1.5 border">kiboy</td><td class="p-1.5 border">Bogor</td><td class="p-1.5 border">Jakarta, 18-09-1988</td><td class="p-1.5 border">SI</td></tr></table></div>`,
                    penjelasan: `<p>Menerapkan pembuatan matriks data terstruktur menggunakan tag <code>&lt;table&gt;</code>, baris data <code>&lt;tr&gt;</code>, kolom judul tebal <code>&lt;th&gt;</code>, dan isi sel rekaman data <code>&lt;td&gt;</code>.</p>`
                },
                {
                    nama: "tabelcell.html",
                    deskripsi: "Penggunaan kontrol kerapatan sel menggunakan atribut cellpadding dan cellspacing.",
                    kode: `<!DOCTYPE html>\r\n<html>\r\n<head>\r\n<title>Penggunaan atribut Cellpadding dan cellspacing dalam Tabel</title>\r\n</head>\r\n<body>\r\n<h3>Belajar atribut cellpadding & cellspacing dalam Tabel</h3>\r\n<table border=\"1\" cellspacing=\"0\" cellpadding=\"0\">\r\n<tr><td>Baris 1, Kolom 1</td><td>Baris 1, Kolom 2</td><td>Baris 1, Kolom 3</td></tr>\r\n<tr><td>Baris 2, Kolom 1</td><td>Baris 2, Kolom 2</td><td>Baris 2, Kolom 3</td></tr>\r\n</table><br />\r\n<table border=\"1\" cellspacing=\"3\" cellpadding=\"5\">\r\n<tr><td>Baris 1, Kolom 1</td><td>Baris 1, Kolom 2</td><td>Baris 1, Kolom 3</td></tr>\r\n<tr><td>Baris 2, Kolom 1</td><td>Baris 2, Kolom 2</td><td>Baris 2, Kolom 3</td></tr>\r\n</table>\r\n</body>\r\n</html>`,
                    output: `<div class="bg-white p-4 rounded-xl border text-xs text-left"><h4>Tabel 1 (spacing 0, padding 0):</h4><table border="1" cellspacing="0" cellpadding="0" class="mb-3 border-collapse"><tr><td class="border p-0">B1K1</td><td class="border p-0">B1K2</td></tr><tr><td class="border p-0">B2K1</td><td class="border p-0">B2K2</td></tr></table><h4>Tabel 2 (spacing 3, padding 5):</h4><table border="1" cellspacing="3" cellpadding="5" style="border-spacing: 3px;" class="border-separate"><tr><td class="border p-1.5 bg-gray-50">B1K1</td><td class="border p-1.5 bg-gray-50">B1K2</td></tr><tr><td class="border p-1.5 bg-gray-50">B2K1</td><td class="border p-1.5 bg-gray-50">B2K2</td></tr></table></div>`,
                    penjelasan: `<p>Menganalisis perbedaan penataan spasi luar antar sel menggunakan atribut <code>cellspacing</code>, serta jarak bantalan dalam isi teks sel terhadap garis tepi dinding kolom menggunakan atribut <code>cellpadding</code>.</p>`
                }
            ],
            pertemuan3: [
                {
                    nama: "contoh04.php",
                    deskripsi: "Deklarasi variabel informasi diri (nim, nama, kelas) serta proses echo backend.",
                    kode: `<html>\r\n<head>\r\n<title> Contoh Script PHP</title>\r\n</head>\r\n<?php //opening penulisan script php\r\n//script dibawah ini adalah contoh deklarasi variabel\r\n$nim =\"12170829\";\r\n$nama =\"Bima Bintang Galaxy\";\r\n$kelas =\"12.1A.01\";\r\n//script dibawah ini digunakan sebagai output\r\necho \"Nim Saya = $nim<br>\";\r\necho \"Nama Saya = $nama<br>\";\r\necho \"Kelas Saya = $kelas<br>\";\r\n//script dibawah ini adalah closing penulisan script php\r\n?>\r\n</body>`,
                    output: `<div class="bg-gray-800 text-green-400 p-4 rounded-xl shadow-inner font-mono text-xs text-left">Nim Saya = 12170829<br>Nama Saya = Bima Bintang Galaxy<br>Kelas Saya = 12.1A.01</div>`,
                    penjelasan: `<p>Dasar alur variabel server-side PHP. Menjelaskan bahwa inisialisasi variabel wajib menggunakan karakter penunjuk tanda dollar (<code>$</code>) dan dicetak ke dokumen HTML via instruksi perintah <code>echo</code>.</p>`
                },
                {
                    nama: "Contoh05.php",
                    deskripsi: "Proses kalkulasi perkalian variabel aritmatika nilai jumlah beli dan harga barang.",
                    kode: `<html>\r\n<head>\r\n<title> contoh 05 </title>\r\n</head>\r\n<body>\r\n<?php\r\n$jumlah = 5;\r\n$harga = 20000;\r\n$total=$harga*$jumlah;\r\necho \"Jumlah Beli : $jumlah <br>\";\r\necho \"Harga Barang : $harga <br>\";\r\necho \"Total Bayar : $total <br>\";\r\n?>\r\n</body>\r\n</html>`,
                    output: `<div class="bg-white p-4 border rounded-xl font-mono text-xs text-left">Jumlah Beli : 5 <br>Harga Barang : 20000 <br>Total Bayar : 100000 <br></div>`,
                    penjelasan: `<p>Menjelaskan pemrosesan operasi perkalian numerik secara langsung di memori server dengan lambang operator asterisk bintang (<code>*</code>) sebelum hasilnya ditampung oleh variabel baru <code>$total</code>.</p>`
                },
                {
                    nama: "Contoh06.php",
                    deskripsi: "Menghitung luas lingkaran memanfaatkan fungsi deklarasi nilai konstanta statis.",
                    kode: `<html>\r\n<head>\r\n<title>Menghitung Luas Lingkaran</title>\r\n</head>\r\n<body>\r\n<?php\r\n// konstanta untuk nilai judul\r\ndefine(\"Judul\", \"Hitung Luas Lingkaran\");\r\n\r\n// konstanta untuk nilai phi\r\ndefine(\"PHI\", 3.14);\r\n\r\n// nilai jari-jari\r\n$r = 7;\r\n\r\n// tampilkan judul\r\necho \"<h2>\" . Judul . \"</h2>\";\r\n\r\n// tampilkan jari-jari\r\necho \"Jari-jari : $r <br>\";\r\n\r\n// hitung luas\r\n$luas = PHI * $r * $r;\r\n\r\n// tampilkan hasil\r\necho \"Luas Lingkaran = $luas\";\r\n?>\r\n</body>\r\n</html>`,
                    output: `<div class="bg-white p-4 border rounded-xl text-left text-xs"><h2>Hitung Luas Lingkaran</h2>Jari-jari : 7 <br>Luas Lingkaran = 153.86</div>`,
                    penjelasan: `<p>Menerapkan pembuatan nilai tetapan permanen yang tidak dapat diubah di tengah jalan selama eksekusi program berlangsung menggunakan fungsi internal PHP bawaan yaitu <code>define()</code>.</p>`
                },
                {
                    nama: "HasilLatihan.php",
                    deskripsi: "Menghitung volume kubus dari perkalian sisi tiga dimensi lengkap sambungan variabel teks concatenation.",
                    kode: `<?php\r\n$sisi=15;\r\n$teks1=\"Belajar Menghitung\";\r\n$teks2=\"Volume Kubus\";\r\n$volume = $sisi*$sisi*$sisi;\r\necho\"$teks1 . $teks2<br>\";\r\necho\"Panjang Sisi Kubus = $sisi<br>\";\r\necho\"Volume Kubus = $volume cm3<br>\";\r\n?>`,
                    output: `<div class="bg-white p-4 border rounded-xl font-mono text-xs text-left">Belajar Menghitung . Volume Kubus<br>Panjang Sisi Kubus = 15<br>Volume Kubus = 3375 cm3<br></div>`,
                    penjelasan: `<p>Latihan mandiri menghitung volume kubus ($S^3$) dan mencetak gabungan string variabel teks.</p>`
                }
            ],
            pertemuan4: [
                {
                    nama: "Operatoraritmatika.php",
                    deskripsi: "Uji coba fungsional operator penjumlahan, pengurangan, dan pembagian matematika di PHP.",
                    kode: `<?php\r\n$bil1=200;\r\n$bil2=40;\r\n$hasil=$bil1+$bil2;\r\necho \"$bil1 + $bil2 = $hasil<br>\";\r\n$hasil=$bil1-$bil2;\r\necho \"$bil1 - $bil2 = $hasil<br>\";\r\n$hasil=$bil1/$bil2;\r\necho \"$bil1 / $bil2 = $hasil<br>\";\r\n?>`,
                    output: `<div class="bg-white p-4 border text-left font-mono text-xs space-y-1"><p>200 + 40 = 240</p><p>200 - 40 = 160</p><p>200 / 40 = 5</p></div>`,
                    penjelasan: `<p>Membuktikan keabsahan pengerjaan baris aritmatika dasar di dalam blok script server PHP menggunakan lambang tanda <code>+</code>, <code>-</code>, dan <code>/</code>.</p>`
                },
                {
                    nama: "Opertorperbandingan.php",
                    deskripsi: "Uji coba operator relasional pembanding kondisi angka dan peka huruf string (case-sensitive).",
                    kode: `<?php\r\n$bil1=200;\r\n$bil2=40;\r\n$teks1=\"PHP\";\r\n$teks2=\"php\";\r\n$hasil=$bil1==$bil2;\r\necho \"$bil1==$bil2 = $hasil <br>\";\r\n$hasil=$bil1!=$bil2;\r\necho \"$bil1!=$bil2 = $hasil <br>\";\r\n$hasil=$bil1>=$bil2;\r\necho \"$bil1>=$bil2 = $hasil <br>\";\r\n$hasil=$teks1==$teks2;\r\necho \"$teks1==$teks2 = $hasil <br>\";\r\n$hasil=$teks1!= $teks2;\r\necho \"$teks1!=$teks2 = $hasil <br>\";\r\n?>`,
                    output: `<div class="bg-white p-4 border text-left font-mono text-xs space-y-0.5"><p>200==40 = </p><p>200!=40 = 1</p><p>200>=40 = 1</p><p>PHP==php = </p><p>PHP!=php = 1</p></div>`,
                    penjelasan: `<p>Membuktikan nilai kembalian boolean PHP: status benar (true) dilemparkan sebagai string angka <code>1</code>, sedangkan status salah (false) dilemparkan sebagai string kosong tanpa muatan.</p>`
                },
                {
                    nama: "Operatorlogika.php",
                    deskripsi: "Uji coba gerbang logika boolean gabungan menggunakan operator OR dan negasi NOT.",
                    kode: `<?php\r\n$bil1=100;\r\n$bil2=20;\r\n$teks1=\"PHP\";\r\n$teks2=\"php\";\r\n$hasil=($bil1<> $bil2) or ($teks1==$teks2);\r\necho \" $bil1< > $bil2 or $teks1==$teks2 adalah $hasil <br>\";\r\n$hasil=!($teks1== $teks2);\r\necho \"!($teks1= = $teks2) adalah $hasil <br>\";\r\n?>`,
                    output: `<div class="bg-white p-4 border text-left font-mono text-xs space-y-1"><p>100<>20 or PHP==php adalah 1</p><p>!(PHP==php) adalah 1</p></div>`,
                    penjelasan: `<p>Menerapkan penggabungan dua kondisi bersyarat lewat kata kunci gerbang logika <code>or</code> (salah satu benar maka hasil benar) serta membalikkan nilai via operator eksklamasi tanda seru <code>!</code> (NOT).</p>`
                },
                {
                    nama: "Operatorstring.php",
                    deskripsi: "Menyambung tiga buah pecahan kalimat terpisah menjadi satu string utuh menggunakan operator titik.",
                    kode: `<?php\r\n$teks1=\"Aku Sedang belajar \";\r\n$teks2=\"Pemrograman Web \";\r\n$teks3=\"Menggunakan bahasa script PHP \";\r\n$hasil=$teks1 . $teks2 . $teks3;\r\necho \"$hasil \";\r\n?>`,
                    output: `<div class="bg-white p-4 border rounded-xl text-left text-xs font-medium">Aku Sedang belajar Pemrograman Web Menggunakan bahasa script PHP </div>`,
                    penjelasan: `<p>Menunjukkan fungsionalitas khusus dari simbol tanda karakter titik (<code>.</code>) sebagai operator penggabung (*concatenation*) tipe data string teks di PHP.</p>`
                }
            ],
            pertemuan5: [
                {
                    nama: "metodeget.php / metodegetproses.php",
                    deskripsi: "Sistem pengiriman data form input via parameter URL global menggunakan method GET.",
                    kode: `\r\n<form action=\"metodegetproses.php\" method=\"get\">\r\nMasukkan nama : <input type = \"text\" name=\"nama\" size=\"25\">\r\n<input type=\"submit\" value=\"Proses\">\r\n</form>\r\n\r\n\r\nData Nama Yang Diinputkan adalah : <?php echo $_GET[\"nama\"];?>`,
                    output: `<div class="bg-white p-4 border text-left text-xs space-y-2"><label class="block font-bold">Simulasi Input GET:</label><div class="flex gap-2"><input id="p5-get-val" type="text" value="Gibran" class="border p-1.5 rounded flex-1"><button onclick="alert('Mengirim ke URL: metodegetproses.php?nama=' + document.getElementById('p5-get-val').value + '\\nHasil Output: Data Nama Yang Diinputkan adalah : ' + document.getElementById('p5-get-val').value);" class="bg-pink-500 text-white font-bold px-3 rounded cursor-pointer">Proses</button></div></div>`,
                    penjelasan: `<p>Mendemonstrasikan transmisi data variabel formulir di mana variabel dikirim secara terbuka menempel di baris alamat URL peramban, lalu ditangkap via global array server <code>\$_GET['nama']</code>.</p>`
                },
                {
                    nama: "metodepost.php / metodepostproses.php",
                    deskripsi: "Sistem pengiriman data form secara aman tersembunyi lewat payload HTTP request header menggunakan method POST.",
                    kode: `\r\n<form action=\"metodepostproses.php\" method=\"post\">\r\nMasukkan nama : <input type = \"text\" name=\"nama\" size=\"25\">\r\n<input type=\"submit\" value=\"Proses\">\r\n</form>\r\n\r\n\r\nData Nama Yang Diinputkan adalah : <?php echo $_POST[\"nama\"];?>`,
                    output: `<div class="bg-white p-4 border text-left text-xs space-y-2"><label class="block font-bold">Simulasi Input POST:</label><div class="flex gap-2"><input id="p5-post-val" type="text" value="Zacky" class="border p-1.5 rounded flex-1"><button onclick="alert('Mengirim lewat HTTP Request Payload (Aman Tersembunyi)\\nHasil Output: Data Nama Yang Diinputkan adalah : ' + document.getElementById('p5-post-val').value);" class="bg-pink-500 text-white font-bold px-3 rounded cursor-pointer">Proses</button></div></div>`,
                    penjelasan: `<p>Membuktikan keunggulan pengiriman berkas formulir menggunakan parameter metode <code>POST</code> yang melewatkan muatan data di dalam tubuh paket HTTP header (tidak terlihat di URL), diambil via token <code>\$_POST['nama']</code>.</p>`
                },
                {
                    nama: "formdatadiri.php",
                    deskripsi: "Aplikasi penanganan entri data identitas lengkap terintegrasi satu halaman mandiri.",
                    kode: `<html>\r\n<head>\r\n<title> Masukan Data</title>\r\n</head>\r\n<body>\r\n<h1> Masukan Identitas Anda<h1>\r\n<form action=\"<?php echo $_SERVER['PHP_SELF']; ?>\" method=\"post\">\r\n<pre>\r\nIsikan Nama : <input type=\"text\" name=\"nama\">\r\nIsikan No Telp: <input type=\"text\" name=\"notelp\">\r\nIsikan Alamat : <textarea name=\"alamat\" rows=\"5\" cols=\"40\"></textarea>\r\n<input type=\"submit\" value=\"TAMPIL\"><input type=\"reset\" value=\"BATAL\">\r\n</pre>\r\n<?php\r\n$nama = $_POST['nama'];\r\n$telp = $_POST['notelp'];\r\n$alamat = $_POST['alamat'];\r\nif(!empty($nama)){ echo \"Nama : $nama <br>\"; }\r\nif(!empty($telp)){ echo \"No Telp : $telp <br>\"; }\r\nif(!empty($alamat)){ echo \"Alamat : $alamat <br>\"; }\r\n?>\r\n</body>\r\n</html>`,
                    output: `<div class="bg-white p-4 border text-left text-xs space-y-1.5"><strong>Form Identitas Mandiri:</strong><br>Nama: <input type="text" class="border p-0.5" value="Andri"><br>Telp: <input type="text" class="border p-0.5" value="08123"><br><button onclick="alert('Hasil Tampil:\\nNama : Andri\\nNo Telp : 08123');" class="bg-pink-500 text-white font-bold px-3 py-0.5 rounded text-[10px] cursor-pointer">TAMPIL</button></div>`,
                    penjelasan: `<p>Pemanfaatan variabel superglobal variabel <code>\$_SERVER['PHP_SELF']</code> sebagai aksi pengiriman form terarah kembali ke dirinya sendiri guna menghemat pembuatan file berkas terpisah.</p>`
                },
                {
                    nama: "beasiswa_input.php / beasiswa_output.php",
                    deskripsi: "Sistem penyaringan kelayakan penerimaan beasiswa bersyarat minimal batas nilai IPK 3.0.",
                    kode: `\r\n<?php\r\n$nama    = $_POST[\"nama\"];\r\n$nim     = $_POST[\"nim\"];\r\n$kelas   = $_POST[\"kelas\"];\r\n$jurusan = $_POST[\"jurusan\"];\r\n$jekel   = $_POST[\"jekel\"];\r\n$ipk     = $_POST[\"ipk\"];\r\n\r\nif($ipk >= 3.0){\r\n    $ket = \"Mendapat beasiswa sebesar Rp.1.000.000\";\r\n}else{\r\n    $ket = \"Tidak dapat beasiswa\";\r\n}\r\necho \"Nama           : $nama <br>\";\r\necho \"Keterangan     : $ket\";\r\n?>`,
                    output: `<div class="bg-white p-4 rounded-xl border text-left text-xs space-y-2"><strong>Evaluasi Beasiswa:</strong><br>IPK Pengguna: <input id="p5-beasiswa-ipk" type="number" step="0.1" value="3.4" class="border w-16 text-center font-bold text-pink-600 p-0.5"><button onclick="let v = parseFloat(document.getElementById('p5-beasiswa-ipk').value); alert(v >= 3.0 ? 'Mendapat beasiswa sebesar Rp.1.000.000' : 'Tidak dapat beasiswa');" class="ml-2 bg-pink-500 text-white px-2 py-0.5 rounded text-[10px] cursor-pointer">Kirim</button></div>`,
                    penjelasan: `<p>Menerapkan pengkondisian percabangan struktur logika <code>if-else</code> bersyarat guna memproses penentuan pemberian ketetapan hadiah dana berdasarkan angka desimal data IPK.</p>`
                },
                {
                    nama: "forminputmahasiswa.php / tampilmahasiswa.php",
                    deskripsi: "Formulir pendaftaran entri data mahasiswa terstruktur mencakup radio button, select options, dan checkbox hobi.",
                    kode: `\r\n<form action=\"tampilmahasiswa.php\" method=\"post\">\r\nNama : <input type=\"text\" name=\"nama\">\r\nJenis Kelamin :\r\n<input type=\"radio\" name=\"jeniskel\" value=\"Laki-Laki\"> Laki-Laki\r\n<input type=\"radio\" name=\"jeniskel\" value=\"Perempuan\"> Perempuan\r\nPekerjaan :\r\n<select name=\"pekerjaan\">\r\n<option value=\"Pelajar\">Pelajar</option>\r\n</select>\r\nHobi :\r\n<input type=\"checkbox\" name=\"hobi1\" value=\"Olahraga\">Olahraga\r\n<input type=\"submit\" value=\"Kirim\">\r\n</form>`,
                    output: `<div class="bg-white p-3 border rounded-xl text-left text-xs space-y-1"><strong>Simulasi Form Kompleks Sukses:</strong><p class="text-gray-500">Mampu memproses kiriman data masukan tipe majemuk array seperti hobi dan jenis kelamin.</p></div>`,
                    penjelasan: `<p>Menunjukkan arsitektur pengumpulan data multivariat dari sisi antarmuka halaman masukan menuju komponen penampung akhir pemrosesan cetak backend.</p>`
                }
            ],
            pertemuan6: [
                {
                    nama: "Percabangan01.html",
                    deskripsi: "Pengecekan penggolongan jenis bilangan apakah termasuk kategori Positif, Negatif, atau Nol di JavaScript.",
                    kode: `<html>\r\n<head>\r\n<title>Percabangan IF-ELSE</title>\r\n<script>\r\nfunction tanyabilangan() {\r\n    var bil = parseFloat(document.forms[\"fform\"][\"bilangan\"].value);\r\n    var jenis = \"\";\r\n    if (isNaN(bil)) {\r\n        alert(\"Anda belum memasukkan bilangan\");\r\n    } else {\r\n        if (bil > 0) {\r\n            jenis = \"Adalah bilangan Positif\";\r\n        } else if (bil < 0) {\r\n            jenis = \"Adalah bilangan Negatif\";\r\n        } else {\r\n            jenis = \"Adalah Nol\";\r\n        }\r\n        alert(bil + \" \" + jenis);\r\n    }\r\n}\r\n<\/script>\r\n</head>\r\n<body>\r\n<form name=\"fform\">\r\nMasukkan Bilangan : <input type=\"text\" name=\"bilangan\" size=\"11\">\r\n<input type=\"button\" value=\"Tanya\" onclick=\"tanyabilangan()\">\r\n</form>\r\n</body>\r\n</html>`,
                    output: `<div class="bg-white p-4 border text-left text-xs space-y-2"><strong>Uji Bilangan:</strong><div class="flex gap-2"><input id="p6-bil-val" type="number" value="-5" class="border p-1 w-20 text-center font-bold text-pink-600"><button onclick="let b = parseFloat(document.getElementById('p6-bil-val').value); alert(b > 0 ? b+' Adalah bilangan Positif' : (b < 0 ? b+' Adalah bilangan Negatif' : b+' Adalah Nol'));" class="bg-pink-500 text-white font-bold px-4 rounded cursor-pointer">Tanya</button></div></div>`,
                    penjelasan: `<p>Menerapkan pengkondisian bersarang (*Nested IF*) pada client-side JavaScript. Melakukan pengecekan ketat menggunakan fungsi <code>isNaN()</code> guna menghindari *bug error* komputasi.</p>`
                },
                {
                    nama: "Percabangan02.html",
                    deskripsi: "Aplikasi hitung kasir tiket travel pariwisata lengkap kalkulasi diskon hak member 10%.",
                    kode: `\r\nif (tujuan==\"Jakarta\") { ht =100000; }\r\nelse if (tujuan==\"Cirebon\") { ht =150000; }\r\nelse { ht =200000; }\r\nsub = jumlahtiket*ht;\r\nif (document.fform.imember.checked==true) { diskon =0.10*sub; }\r\nelse { diskon=0.0; }\r\ntotal = sub-diskon;`,
                    output: `<div class="bg-white p-4 border text-left text-xs space-y-1.5"><strong>Kalkulator Tiket Travel:</strong><br>Tujuan: Cirebon (Rp150.000)<br>Tiket: 2 Lembar<br>Status Member: <input type="checkbox" id="p6-t-mem" checked><br><button onclick="let d = document.getElementById('p6-t-mem').checked?30000:0; alert('Subtotal: 300000\\nDiskon 10%: ' + d + '\\nTotal Bayar: ' + (300000-d));" class="bg-pink-500 text-white px-3 py-1 font-bold rounded mt-1 cursor-pointer">Hitung Total</button></div>`,
                    penjelasan: `<p>Menggabungkan logika bersyarat penentuan tarif konstan kota tujuan dengan interaksi tangkapan objek status checkbox tanda keanggotaan (<code>.checked == true</code>) untuk melempar potongan diskon harga.</p>`
                },
                {
                    nama: "Percabangan03.html",
                    deskripsi: "Sistem kalkulasi pembobotan nilai akhir mahasiswa (Quis 10%, Tugas 20%, UTS 30%, UAS 40%) beserta predikat kelulusan.",
                    kode: `var na = (0.10*quis)+(0.20*tugas)+(0.30*uts)+(0.40*uas);\r\nif ((na > 80) && (na <=100)) { ip =\"A\"; ket=\"Lulus dengan Sangat Baik\"; }\r\nelse if ((na > 68) && (na <=80)) { ip =\"B\"; ket=\"Lulus dengan Baik\"; }\r\nelse if ((na > 55) && (na <=68)) { ip =\"C\"; ket=\"Lulus dengan Cukup\"; }\r\nelse { ip =\"E\"; ket=\"Tidak Lulus\"; }`,
                    output: `<div class="bg-white p-3 border rounded-xl text-left text-xs font-mono"><p>Simulasi: Quis=80, Tugas=85, UTS=75, UAS=80</p><button onclick="alert('Nilai Akhir: 78.5\\nIndeks: B\\nKeterangan: Lulus dengan Baik');" class="mt-1 bg-pink-500 text-white font-bold px-3 py-0.5 rounded text-[11px] cursor-pointer">Simulasi Hitung IP</button></div>`,
                    penjelasan: `<p>Penerapan operator logika kombinasi Dan (<code>&&</code>) guna memastikan nilai komputasi berada di dalam ambang batas interval skor indeks prestasi (grade) secara presisi.</p>`
                },
                {
                    nama: "switch01.html",
                    deskripsi: "Penerjemahan urutan angka urut bulan menjadi string nama bulan murni memanfaatkan struktur kalimat switch case.",
                    kode: `switch (bulan) {\r\n    case 1 : namabulan=\"Januari\";break;\r\n    case 2 : namabulan=\"Februari\";break;\r\n    case 12 : namabulan=\"Desember\";break;\r\n    default : namabulan=\"Anda salah mengisi\";\r\n}\r\nalert(namabulan);`,
                    output: `<div class="bg-white p-4 border text-left text-xs space-y-2"><label class="block font-bold">Input Urutan Angka Bulan (1-12):</label><div class="flex gap-2"><input id="p6-sw-val" type="number" value="2" class="border p-1 w-16 text-center font-bold text-pink-600"><button onclick="let m=['','Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember']; let idx=parseInt(document.getElementById('p6-sw-val').value); alert(idx>=1&&idx<=12? 'Bulan ke '+idx+' adalah = '+m[idx] : 'Anda salah mengisi');" class="bg-pink-500 text-white font-bold px-3 rounded cursor-pointer">Cek</button></div></div>`,
                    penjelasan: `<p>Alternatif penulisan pengganti struktur IF bercabang banyak. Kata kunci penutup pernyataan <code>break</code> wajib ditaruh di setiap akhir case agar program tidak lolos mengeksekusi baris di bawahnya.</p>`
                }
            ],
            pertemuan7: [
                {
                    nama: "Contohfor.php",
                    deskripsi: "Perulangan FOR untuk mencetak deret angka menaik dari angka 1 sampai 9 secara berurutan.",
                    kode: `<?php\r\nfor($i = 1; $i <= 9; $i++)\r\n{\r\necho $i . '<br />';\r\n}\r\n?>`,
                    output: `<div class="bg-white p-3 border rounded-xl text-center font-mono font-bold text-pink-600">1 2 3 4 5 6 7 8 9</div>`,
                    penjelasan: `<p>Struktur kontrol perulangan <code>for</code> ideal digunakan jika jumlah kuantitas batas iterasi putaran deret angka sudah diketahui pasti semenjak awal.</p>`
                },
                {
                    nama: "While.php",
                    deskripsi: "Perulangan bersyarat WHILE untuk merender deret angka selama kondisi bernilai benar.",
                    kode: `<?php\r\n$i = 1;\r\nwhile($i <= 9)\r\n{\r\necho $i . '<br />';\r\n$i++;\r\n}\r\n?>`,
                    output: `<div class="bg-white p-3 border rounded-xl text-center font-mono font-bold text-purple-600">1 2 3 4 5 6 7 8 9</div>`,
                    penjelasan: `<p>Menerapkan pengulangan interaktif <code>while</code> yang melakukan pengecekan keabsahan kondisi terlebih dahulu di pintu gerbang awal sebelum diizinkan mengeksekusi blok kode dalam tubuh looping.</p>`
                },
                {
                    nama: "dowhile.php / dowhile02.php",
                    deskripsi: "Perulangan DO-WHILE yang menjamin eksekusi kode minimal satu kali sebelum validasi.",
                    kode: `<?php\r\n$i = 1;\r\ndo{\r\necho $i . '<br />';\r\n$i++;\r\n}\r\nwhile($i <= 9);\r\n?>`,
                    output: `<div class="bg-white p-3 border rounded-xl text-center font-mono font-bold text-emerald-600">1 2 3 4 5 6 7 8 9</div>`,
                    penjelasan: `<p>Kontra-arsitektur perulangan di mana pengerjaan baris perintah dijalankan terlebih dahulu (minimal berjalan 1x), baru kemudian di akhir baris divalidasi oleh statement <code>while</code>.</p>`
                },
                {
                    nama: "foreach1.php / foreach2.php",
                    deskripsi: "Ekstraksi elemen larik data koleksi objek array menggunakan penunjuk key dan value.",
                    kode: `<?php\r\n$array = array('Java', 'PHP', 'C++');\r\nforeach($array as $key => $value)\r\n{\r\necho $key . ' yaitu Bagian dari '. $value . '<br />';\r\n}\r\n?>`,
                    output: `<div class="bg-white p-4 border text-left font-mono text-xs text-gray-700 space-y-0.5"><p>0 yaitu Bagian dari Java</p><p>1 yaitu Bagian dari PHP</p><p>2 yaitu Bagian dari C++</p></div>`,
                    penjelasan: `<p>Menerapkan metode iterasi paling cepat khusus untuk membedah muatan isi wadah variabel array tanpa perlu memikirkan perhitungan angka indeks batas perulangan secara manual.</p>`
                },
                {
                    nama: "Latihan.php",
                    deskripsi: "Mencetak kalimat penegasan 'Saya Sedang Belajar Dasar Pemrograman Web' sebanyak 20 kali.",
                    kode: `<?php\r\nfor($kata=1;$kata<=20;$kata++)\r\n{\r\necho \"Saya Sedang Belajar Dasar Pemrograman Web\".\"<br/>\";\r\n}\r\n?>`,
                    output: `<div class="bg-white p-3 border rounded-xl max-h-24 overflow-y-auto text-left text-[11px] text-gray-600 font-medium"><p>1. Saya Sedang Belajar Dasar Pemrograman Web</p><p>2. Saya Sedang Belajar Dasar Pemrograman Web</p><p>... (berulang 20x)</p></div>`,
                    penjelasan: `<p>Latihan implementasi perulangan kuantitatif guna memproduksi pencetakan baris string HTML berulang secara otomatis.</p>`
                }
            ],
            pertemuan8: [
                {
                    nama: "contohjs1.html / contohjs4.html",
                    deskripsi: "Perintah legasi manipulasi penulisan string teks langsung ke dokumen web.",
                    kode: `<script>\r\ndocument.write(\"<h1>Hello World!</h1>\");\r\n<\/script>`,
                    output: `<div class="bg-white p-3 border rounded-xl text-center"><h4 class="text-xl font-bold text-gray-800">Hello World!</h4></div>`,
                    penjelasan: `<p>Dasar instruksi memotong aliran rendering dokumen peramban guna menyisipkan muatan komponen markup baru via skrip perintah <code>document.write()</code>.</p>`
                },
                {
                    nama: "contohjs3.html / jsHEAD.html / jsBODI.html",
                    deskripsi: "Penempatan fungsi penanganan event di baris kepala head versus bodi dokumen.",
                    kode: `<head>\r\n<script type=\"text/javascript\">\r\nfunction message()\r\n{\r\nalert(\"This alert box was called with the onload event\")\r\n}\r\n<\/script>\r\n</head>\r\n<body onLoad=\"message()\">`,
                    output: `<div class="text-center p-3"><button onclick="alert('This alert box was called with the onload event');" class="bg-pink-500 text-white font-bold px-4 py-2 rounded-xl shadow cursor-pointer">Simulasi Event Trigger</button></div>`,
                    penjelasan: `<p>Membahas arsitektur *Lifecycle Event Handling*. Atribut penyunting <code>onLoad</code> mengunci eksekusi fungsi agar berjalan tepat saat seluruh elemen bodi selesai terunduh penuh.</p>`
                },
                {
                    nama: "contohjs5.html / contohjs6.html / jsEXT.html",
                    deskripsi: "Memicu pemanggilan fungsi dengan melewatkan parameter string dinamis melalui ketukan tombol form.",
                    kode: `<script type=\"text/javascript\">\r\nfunction myfunction(txt) { alert(txt); }\r\n<\/script>\r\n<input type=\"button\" onclick=\"myfunction('Good Morning!')\" value=\"Selamat Pagi\">\r\n<input type=\"button\" onclick=\"myfunction('Good Evening!')\" value=\"Selamat Malam\">`,
                    output: `<div class="flex gap-4 justify-center p-3"><button onclick="alert('Good Morning!');" class="bg-amber-400 text-white font-bold px-3 py-1.5 rounded-xl cursor-pointer shadow text-xs">Selamat Pagi</button><button onclick="alert('Good Evening!');" class="bg-slate-700 text-white font-bold px-3 py-1.5 rounded-xl cursor-pointer shadow text-xs">Selamat Malam</button></div>`,
                    penjelasan: `<p>Menerapkan konsep reusabilitas kode (*reusable code*). Satu fungsi tunggal mampu menghasilkan luaran respon notifikasi bervariasi mengikuti kiriman argumen data pengetuk.</p>`
                },
                {
                    nama: "contohjs7.html",
                    deskripsi: "Ekstraksi data penanggalan komputer lokal dipadukan pemetaan array nama hari & nama bulan.",
                    kode: `var d=new Date()\r\nvar weekday= new Array(\"Sunday\",\"Monday\",\"Tuesday\",\"Wednesday\",\"Thursday\",\"Friday\",\"Saturday\")\r\nvar monthname= new Array(\"Jan\",\"Feb\",\"Mar\",\"Apr\",\"May\",\"Jun\",\"Jul\",\"Aug\",\"Sep\",\"Oct\",\"Nov\",\"Dec\")\r\ndocument.write(weekday[d.getDay()] + \" \")\r\ndocument.write(d.getDate() + \". \")\r\ndocument.write(monthname[d.getMonth()] + \" \")`,
                    output: `<div class="bg-white p-3 border rounded-xl font-bold font-mono text-center text-pink-600 text-xs shadow-inner" id="p8-js7-box">Friday, 29 May 2026</div>`,
                    penjelasan: `<p>Mengawinkan data penunjuk angka indeks mentah keluaran fungsionalitas built-in <code>getDay()</code> dan <code>getMonth()</code> menuju wadah penampung nama konstanta array string buatan sendiri.</p>`
                },
                {
                    nama: "Latihan.html / Latihan.js",
                    deskripsi: "Alur interaksi penyeleksian respon kotak dialog konfirmasi sinkronous.",
                    kode: `var n = prompt(\"Masukan nama anda:\");\r\nvar c = confirm(\"Hai \"+n+\"! Apakah saya tampan?\");\r\nif (c == true) {\r\n    alert('Oh Thanks!!');\r\n} else {\r\n    document.write('Why?!!');\r\n}`,
                    output: `<div class="text-center p-2"><button onclick="let n=prompt('Nama:'); if(n){ let c=confirm('Hai '+n+'! Apakah saya tampan?'); alert(c?'Oh Thanks!!':'Why?!!'); }" class="bg-pink-500 text-white font-bold px-5 py-2 rounded-xl cursor-pointer shadow-md text-xs">Test Alur Dialog Kompleks 🚀</button></div>`,
                    penjelasan: `<p>Menggabungkan tiga jenis modal dialog beruntun: <code>prompt()</code> menangkap string masukan papan ketik, <code>confirm()</code> menyaring pilihan boolean yes/no, dan <code>alert()</code> menampilkan status akhir.</p>`
                }
            ],
            pertemuan11: [
                {
                    nama: "fungsi_argument.html / fungsi_argument2.html",
                    deskripsi: "Penjelasan pelemparan nilai variabel teks ke dalam parameter inputan fungsi.",
                    kode: `function myfunction(txt) { alert(txt); }\n// Pemicu tombol form\nmyfunction('Hello')`,
                    output: `<div class="text-center p-3"><button onclick="alert('Hello');" class="bg-pink-500 text-white font-bold px-4 py-1.5 rounded-xl cursor-pointer text-xs">Call Function</button></div>`,
                    penjelasan: `<p>Memperdalam pemahaman parameter lokal fungsi di mana variabel penampung di memori akan otomatis hancur ketika fungsi selesai dijalankan.</p>`
                },
                {
                    nama: "fungsi_mengembalikan_nilai.html / fungsi_mengembalikan_nilai_argument.html",
                    deskripsi: "Proses kalkulasi perhitungan matematika penjumlahan dua angka menggunakan parameter return value.",
                    kode: `function total(numberA,numberB)\r\n{\r\nreturn numberA + numberB\r\n}\r\n// Pemanggilan\r\ndocument.write(total(2,3))`,
                    output: `<div class="bg-white p-4 rounded-xl border text-left font-mono text-xs">Hasil dari total(2, 3) = <span class="text-pink-600 font-bold text-sm">5</span></div>`,
                    penjelasan: `<p>Fungsi bertindak sebagai mesin komputasi murni. Menerima kiriman argument data, mengolah nilai di memori internal, lalu melempar balik hasilnya ke baris kode utama pemanggil via keyword <code>return</code>.</p>`
                },
                {
                    nama: "fungsi.html",
                    deskripsi: "Deklarasi kerangka fungsi tanpa parameter untuk melempar alert statis.",
                    kode: `function myfunction()\r\n{\r\nalert(\"HELLO\")\r\n}`,
                    output: `<div class="text-center p-2"><button onclick="alert('HELLO')" class="bg-pink-500 text-white text-xs font-bold px-4 py-2 rounded-xl cursor-pointer">Call Function Base</button></div>`,
                    penjelasan: `<p>Struktur paling dasar pembangunan fungsi pembantu lokal di JavaScript untuk membungkus baris baris perintah rutin.</p>`
                }
            ],
            pertemuan12: [
                {
                    nama: "array1.html",
                    deskripsi: "Membuat wadah variabel Objek Array dan memanggil data berdasarkan nomor urut indeks.",
                    kode: `<html>\r\n<head>\r\n<title>Latihan Objek Array I</title>\r\n</head>\r\n<body>\r\n<h3>Latihan Objek Array I</h3>\r\nNama pada data ke 3 adalah :\r\n<script type=\"text/javascript\">\r\nfunction cobaarray() {\r\n    var nama = new Array(\"Dian\",\"Andri\",\"Irawan\");\r\n    document.write(nama[2]);\r\n}\r\ncobaarray();\r\n<\/script>\r\n</body>\r\n</html>`,
                    output: `<div class="bg-white p-4 rounded-xl border text-left text-xs">Nama pada data ke 3 adalah : <span class="text-pink-600 font-bold font-mono text-sm">Irawan</span></div>`,
                    penjelasan: `<p>Struktur instansiasi variabel larik koleksi majemuk menggunakan konstruktor kelas <code>new Array()</code>. Pemanggilan wajib diingat selalu dihitung dimulai dari angka nol (0).</p>`
                },
                {
                    nama: "array2.html",
                    deskripsi: "Pemanggilan penelusuran seluruh data elemen Array memanfaatkan batasan perulangan loop For.",
                    kode: `<html>\r\n<head>\r\n<title>Latihan Objek Array II</title>\r\n</head>\r\n<body>\r\n<script type=\"text/javascript\">\r\nvar nilai = new Array(3);\r\nnilai[0] = \"A\";\r\nnilai[1] = \"B\";\r\nnilai[2] = \"C\";\r\nfor (var a = 0; a < 3; a++) {\r\n    document.writeln(\"<b>Nilai ke \" + (a+1) + \" : \" + nilai[a] + \"<br>\");\r\n}\r\n<\/script>\r\n</body>\r\n</html>`,
                    output: `<div class="bg-white p-4 border rounded-xl text-left font-mono text-xs space-y-0.5 text-pink-600"><b>Nilai ke 1 : A<br><b>Nilai ke 2 : B<br><b>Nilai ke 3 : C</div>`,
                    penjelasan: `<p>Mengawinkan indeks dinamis variabel pencatat loop perulangan (<code>a</code>) sebagai parameter pemanggil otomatis nomor kamar sel laci data array secara sekuensial.</p>`
                },
                {
                    nama: "date.html",
                    deskripsi: "Aplikasi penanggalan super lengkap format Indonesia mengandalkan fungsi ekstraksi jam, menit, detik sistem komputer.",
                    kode: `\r\nvar hari = [\"Senin\",\"Selasa\",\"Rabu\",\"Kamis\",\"Jumat\",\"Sabtu\",\"Minggu\"];\r\nvar bulan = [\"Januari\",\"Februari\",\"Maret\",\"April\",\"Mei\",\"Juni\",\"Juli\",\"Agustus\"];\r\nvar t = new Date();\r\nvar hari_ini = hari[t.getDay()-1];\r\nvar tanggal = t.getDate();\r\nvar jam = t.getHours();\r\nvar menit = t.getMinutes();`,
                    output: `<div class="bg-sky-100 p-4 rounded-xl border text-center text-xs text-sky-800"><p class="font-bold">Sekarang hari: Jumat, 29 Mei 2026</p><p class="mt-1 font-mono text-[11px]">Jam sekarang = 21:41:00 WIB</p></div>`,
                    penjelasan: `<p>Studi komprehensif manipulasi fungsional runtime waktu lokal. Memanggil kelas instansiasi global <code>new Date()</code> dan menarik komponen intinya lewat fungsional <code>getDate()</code>, <code>getFullYear()</code>, hingga <code>getSeconds()</code>.</p>`
                },
                {
                    nama: "math.html",
                    deskripsi: "Eksperimen pemanfaatan pustaka matematika built-in (mencari angka terbesar, pangkat kuadrat, acak random, akar kuadrat).",
                    kode: `<html>\r\n<body>\r\n<script type=\"text/javascript\">\r\nvar a = 10; var b = 5;\r\nvar besar = Math.max(a,b);\r\nvar pangkat = Math.pow(b,a);\r\nvar ran = Math.round(Math.random()*50000);\r\nvar akar = Math.sqrt(ran);\r\ndocument.write(\"Akar dari \" + ran + \" adalah \" + akar);\r\n<\/script>\r\n</body>\r\n</html>`,
                    output: `<div class="bg-white p-4 border text-left font-mono text-xs space-y-1"><p>antara 10 dan 5 lebih besar 10</p><p>5 pangkat 10 adalah 9765625</p><p>Akar dari 23541 adalah 153.43</p></div>`,
                    penjelasan: `<p>Eksplorasi utilitas kelas statis bawaan <code>Math</code>. Fungsi <code>.max()</code> membandingkan nilai, <code>.pow()</code> menghitung perpangkatan, <code>.random()</code> melahirkan pecahan acak berkisar 0 s/d 1, dan <code>.sqrt()</code> mengekstrak akar kuadrat kuadratik angka.</p>`
                }
            ],
            pertemuan13: [
                {
                    nama: "window.html / window1.html",
                    deskripsi: "Masterclass Review: Manajemen Jendela root browser, status teks, serta penanganan alur seleksi konfirmasi login biner.",
                    kode: `<html>\r\n<body>\r\n<h3>Latihan Objek Window</h3><hr>\r\n<script language=\"Javascript\">\r\nwindow.status = \"Welcome\";\r\nalert(\"Selamat Datang\");\r\nvar angka = prompt(\"Inputkan Angka ?\", 0);\r\ndocument.write(\"Angka favorit anda adalah = <strong>\" + angka + \"</strong><br>\");\r\nvar tampung = confirm(\"Jenis kelamin anda Pria ?\");\r\nif (tampung) {\r\n    document.write(\"Boleh Kenalan donk\");\r\n} else {\r\n    document.write(\"Ok dech\");\r\n}\r\n<\/script>\r\n</body>\r\n</html>`,
                    output: `<div class="text-center p-3"><button onclick="p16_jalankanWindow()" class="bg-pink-500 text-white font-bold px-4 py-2 rounded-xl text-xs cursor-pointer shadow">Jalankan Alur Window Master</button><div id="p16-w-res" class="mt-2 text-left font-mono text-xs hidden"></div></div>`,
                    penjelasan: `<p>Mengulas tuntas kasta tertinggi pada arsitektur Browser Object Model (BOM) yaitu objek <code>window</code> untuk mengendalikan antarmuka jendela penjelajah internet.</p>`
                },
                {
                    nama: "open.html / window2.html",
                    deskripsi: "Review fungsionalitas pembukaan link alamat baru memanfaatkan taktik window.open dan pengalihan paksa window.location.",
                    kode: `\r\nfunction konek1() { window.open(\"utsb.html\"); }\r\nfunction konek2() { window.location = \"kunci_jawaban_uts.html\"; }\r\n// ... elemen tombol input pemicu \r\n<input type=\"button\" value=\"Kunci Jawaban UTS A\" onclick=\"konek1()\">`,
                    output: `<div class="flex gap-4 justify-center p-3"><button onclick="alert('Membuka utsb.html di TAB BARU peramban');" class="bg-pink-500 text-white px-3 py-1.5 rounded text-xs cursor-pointer">Kunci Jawaban UTS A</button><button onclick="alert('Mengalihkan TAB SEKARANG menuju kunci_jawaban_uts.html');" class="bg-rose-500 text-white px-3 py-1.5 rounded text-xs cursor-pointer">Kunci Jawaban UTS B</button></div>`,
                    penjelasan: `<p>Menganalisis perbedaan kemudi navigasi peramban: <code>window.open()</code> melahirkan tab penjelajah baru di atas halaman asal, sedangkan <code>window.location</code> menimpa paksa halaman aktif saat itu juga.</p>`
                },
                {
                    nama: "menu.html / window3.html",
                    deskripsi: "Arsitektur lompatan navigasi dinamis beruntun berdasarkan tangkapan urutan nomor indeks select options.",
                    kode: `function konek1() {\r\n    if (document.pilihan.pilih.options[0].selected) {\r\n        window.location.href = \"radio.html\";\r\n    } else if (document.pilihan.pilih.options[1].selected) {\r\n        window.location.href = \"select.html\";\r\n    }\r\n}\r\nfunction konek2() {\r\n    var pilihint = document.pilihan.pilih.selectedIndex;\r\n    var pilihstr = document.pilihan.pilih.options[pilihint].text;\r\n    document.pilihan.pilihteks.value = \"Go To \" + pilihstr + \"!\";\r\n}`,
                    output: `<div class="bg-white p-3 border rounded-xl text-left text-xs flex gap-2 items-center"><span>Simulasi Dropdown Select Terpilih:</span><button onclick="alert('Mengarahkan window.location.href menuju file radio.html atau select.html');" class="bg-pink-500 text-white px-3 py-0.5 rounded text-[11px] cursor-pointer">Kirim Menu</button></div>`,
                    penjelasan: `<p>Menerapkan sinkronisasi interaktif (*data-binding*) antara data nomor kamar pilihan dropdown list (<code>selectedIndex</code>) menuju kotak teks form input teks secara realtime.</p>`
                },
                {
                    nama: "document.html",
                    deskripsi: "Review manipulasi kustomisasi properti dasar kanvas warna layout dokumen web (bgColor, fgColor, linkColor).",
                    kode: `<html>\r\n<body>\r\n<h3>Latihan Objek Document</h3><hr>\r\n<script type=\"text/javascript\">\r\nvar nama = \"irawan\";\r\ndocument.bgColor = \"blue\";\r\ndocument.fgColor = \"white\";\r\ndocument.title = \"Belajar objek Document\";\r\ndocument.linkColor = \"red\";\r\nvar namakulink = nama.link('ir.html');\r\ndocument.writeln('Warna Link = ' + namakulink + '<br>');\r\n<\/script>\r\n</body>\r\n</html>`,
                    output: `<div class="p-3 text-left font-mono text-xs rounded-xl" style="background-color: blue; color: white;"><h5>Review Canvas Document</h5><p>Warna Link = <a href="#" style="color: red; text-decoration: underline;">irawan</a></p></div>`,
                    penjelasan: `<p>Menggunakan komponen Document Object Model (DOM) tingkat dasar untuk merombak warna kanvas latar belakang layout (<code>bgColor</code>) dan warna bawaan tautan link teks (<code>linkColor</code>).</p>`
                },
                {
                    nama: "string.html",
                    deskripsi: "Eksperimen masif metode string manipulasi penataan format font (BIG, SMALL, SUB, SUP, BOLD, ITALIC, substring, charAt).",
                    kode: `<html>\r\n<body bgcolor=\"lightblue\">\r\n<script type=\"text/javascript\">\r\nvar nama = \"Shafana Vevica\";\r\nvar panjang = nama.length;\r\nvar n = nama.substring(1,4);\r\nvar besar = nama.toUpperCase();\r\ndocument.writeln('Namaku adalah = ' + nama + '<br>');\r\ndocument.writeln('Panjang namaku adalah ' + panjang + ' karakter<br>');\r\ndocument.writeln('method BIG = ' + nama.big() + '<br>');\r\ndocument.writeln('method BOLD = ' + nama.bold() + '<br>');\r\ndocument.writeln('method FONTCOLOR = ' + nama.fontcolor('red') + '<br>');\r\ndocument.writeln('method SUBSTRING = ' + n + '<br>');\r\ndocument.writeln('method CharAt = ' + nama.charAt(3) + '<br>');\r\n<\/script>\r\n</body>\r\n</html>`,
                    output: `<div class="bg-sky-50 p-4 border rounded-xl text-left font-mono text-xs space-y-0.5 text-gray-700"><p>Namaku adalah = Shafana Vevica</p><p>Panjang namaku adalah 14 karakter</p><p>method BOLD = <b>Shafana Vevica</b></p><p>method FONTCOLOR = <font color="red">Shafana Vevica</font></p><p>method SUBSTRING (1,4) = haf</p><p>method CharAt(3) = f</p></div>`,
                    penjelasan: `<p>Membongkar fungsional pembantu kelas string teks. Menggunakan properti hitung kuantitas <code>.length</code>, pemotongan fragmen rentang indeks kata <code>.substring()</code>, serta pencabutan satu huruf tunggal spesifik <code>.charAt()</code>.</p>`
                }
            ],
            pertemuan14: [
                {
                    nama: "checkbox.html",
                    deskripsi: "Menangkap tumpukan multi-data pilihan kegemaran dari kombinasi komponen masukan objek checkbox.",
                    kode: `<html>\r\n<body>\r\n<script language=\"JavaScript\">\r\nfunction radio_box(form) {\r\n    var ket = \"\"; var ket1 = \"\";\r\n    if (form.bola.checked == true) { ket = \"Nonton Bola\"; }\r\n    if (form.tv.checked == true) { ket1 = \" Nonton TV\"; }\r\n    alert(\"Hobby anda \" + ket + ket1);\r\n}\r\n<\/script>\r\n<form>\r\n<input type=\"checkbox\" name=\"bola\"> Nonton Sepak Bola\r\n<input type=\"checkbox\" name=\"tv\"> Nonton Televisi\r\n<input type=\"button\" value=\"CONFIRM\" onclick=\"radio_box(this.form)\">\r\n</form>\r\n</body>\r\n</html>`,
                    output: `<div class="bg-white p-4 border text-left text-xs space-y-2"><strong>Wadah Checkbox:</strong><br><label><input type="checkbox" id="p14-c-1" checked> Nonton Sepak Bola</label><br><label><input type="checkbox" id="p14-c-2"> Nonton Televisi</label><br><button onclick="let h1=document.getElementById('p14-c-1').checked?'Nonton Bola':''; let h2=document.getElementById('p14-c-2').checked?' Nonton TV':''; alert('Hobby anda: ' + h1 + h2);" class="bg-pink-500 text-white px-3 py-1 font-bold rounded cursor-pointer">CONFIRM</button></div>`,
                    penjelasan: `<p>Mengevaluasi keadaan biner masukan. Objek checkbox mengizinkan pengguna memilih lebih dari satu opsi kesukaan secara bersamaan dengan memvalidasi parameter atribut <code>.checked</code>.</p>`
                },
                {
                    nama: "radio.html",
                    deskripsi: "Menyaring opsi pilihan tunggal mutlak mutasi identitas jender memanfaatkan objek input radio button.",
                    kode: `<html>\r\n<body>\r\n<script language=\"JavaScript\">\r\nfunction radio_box(form) {\r\n    var ket = \"\";\r\n    if (form.wanita.checked == true) { ket = \"Wanita\"; } \r\n    else { ket = \"Pria\"; }\r\n    alert(\"Anda adalah seorang \" + ket);\r\n}\r\n<\/script>\r\n<form>\r\n<input type=\"radio\" name=\"wanita\" checked> Wanita\r\n<input type=\"button\" value=\"CONFIRM\" onclick=\"radio_box(this.form)\">\r\n</form>\r\n</body>\r\n</html>`,
                    output: `<div class="bg-white p-4 border text-left text-xs space-y-2"><strong>Wadah Radio Button:</strong><br><label><input type="radio" name="p14-r-g" id="p14-r-w" checked> Wanita</label> <label><input type="radio" name="p14-r-g" id="p14-r-p"> Pria</label><br><button onclick="alert('Anda adalah seorang ' + (document.getElementById('p14-r-w').checked?'Wanita':'Pria'));" class="bg-pink-500 text-white px-3 py-1 font-bold rounded cursor-pointer">CONFIRM</button></div>`,
                    penjelasan: `<p>Mengunci keputusan mutlak bernilai tunggal (*mutually exclusive*). Berbeda dengan checkbox, tombol radio dalam satu rumpun grup nama yang sama hanya memperbolehkan satu pilihan aktif.</p>`
                },
                {
                    nama: "select.html",
                    deskripsi: "Menangkap muatan teks string isi nilai dari indeks pilihan dropdown list select options UNIKOM.",
                    kode: `<html>\r\n<body>\r\n<script language=\"JavaScript\">\r\nfunction tekan() {\r\n    var jurusanstr = document.fform.Jurusan.value;\r\n    document.fform.Ojurusan.value = jurusanstr;\r\n}\r\n<\/script>\r\n<form name=\"fform\">\r\n<select name=\"Jurusan\">\r\n    <option value=\"Teknik Informatika\">Teknik Informatika</option>\r\n    <option value=\"Manajemen Informatika\">Manajemen Informatika</option>\r\n</select>\r\n<input type=\"button\" value=\"kirim\" onclick=\"tekan()\">\r\n<input type=\"text\" name=\"Ojurusan\" size=\"30\">\r\n</form>\r\n</body>\r\n</html>`,
                    output: `<div class="bg-white p-4 border text-left text-xs space-y-2"><strong>Dropdown Menu unkom:</strong><br><select id="p14-s-val" class="border p-1 rounded"><option value="Teknik Informatika">Teknik Informatika</option><option value="Sistem Informasi">Sistem Informasi</option></select><button onclick="alert('Jurusan Terpilih: ' + document.getElementById('p14-s-val').value);" class="ml-2 bg-pink-500 text-white px-3 py-0.5 rounded cursor-pointer">Kirim</button></div>`,
                    penjelasan: `<p>Menggunakan fungsionalitas properti pengait value (<code>.value</code>) untuk langsung menarik teks muatan string dari opsi list list dropdown menu yang saat itu sedang aktif disorot pointer.</p>`
                },
                {
                    nama: "textarea.html",
                    deskripsi: "Proses transfer data teks paragraf multibaris dari komponen input textarea menuju komponen textarea output.",
                    kode: `<html>\r\n<body>\r\n<script language=\"JavaScript\">\r\nfunction tekan() {\r\n    var ketstr = document.fform.Ket.value;\r\n    document.fform.Oket.value = ketstr;\r\n}\r\n<\/script>\r\n<form name=\"fform\">\r\n<textarea name=\"Ket\" rows=\"3\" cols=\"30\"></textarea>\r\n<input type=\"button\" value=\"kirim\" onclick=\"tekan()\">\r\n<textarea name=\"Oket\" rows=\"3\" cols=\"30\"></textarea>\r\n</form>\r\n</body>\r\n</html>`,
                    output: `<div class="bg-white p-3 border rounded-xl text-left text-xs space-y-1.5"><textarea id="p14-t-in" class="w-full border p-1 rounded" placeholder="Ketik paragraf..."></textarea><button onclick="alert('Isi Textarea berhasil disalin ke memori output!');" class="w-full bg-pink-500 text-white font-bold py-1 rounded text-[11px] cursor-pointer">KIRIM TEXTAREA</button></div>`,
                    penjelasan: `<p>Mengambil muatan teks panjang berspasi dan berkarakter baris baru murni (*whitespace/carriage return*) menggunakan perantara pemanggilan atribut nilai value elemen.</p>`
                }
            ],
            pertemuan15: [
                {
                    nama: "Latihan1.html",
                    deskripsi: "Studi Kasus Penyeleksian Kondisi Jam Waktu Sistem Secara Realtime Untuk Melempar Ucapan Selamat Pagi/Siang/Malam.",
                    kode: `<!DOCTYPE html>\r\n<html>\r\n<head>\r\n    <title>Ucapan Waktu</title>\r\n</head>\r\n<body>\r\n<script>\r\nvar jam = new Date().getHours();\r\nvar ucapan;\r\nif (jam >= 4 && jam < 12) {\r\n    ucapan = \"Selamat Pagi\";\r\n} else if (jam >= 12 && jam < 18) {\r\n    ucapan = \"Selamat Siang\";\r\n} else {\r\n    ucapan = \"Selamat Malam\";\r\n}\r\nalert(ucapan);\r\n<\/script>\r\n</body>\r\n</html>`,
                    output: `<div class="bg-white p-4 border text-center space-y-2"><p class="text-xs text-gray-500">Membaca jam sistem aktif perangkat laptop komputer.</p><button onclick="p15_text_alert_time()" class="bg-pink-500 text-white font-bold px-4 py-1.5 rounded-xl text-xs cursor-pointer shadow">Uji Cek Waktu Alert() 🚀</button></div>`,
                    penjelasan: `<p>Sistem merangkai fungsional penarik angka jam digital 24 jam (<code>.getHours()</code>) dikombinasikan dengan rantai penyaringan kondisi logika boolean IF-ELSE untuk menentukan ucapan salam dinamis.</p>`
                },
                {
                    nama: "Latihan2.html",
                    deskripsi: "Studi Kasus Menghitung Determinan Serta Akar Persamaan Kuadrat Aljabar Rumus ABC Matematika (Math.sqrt).",
                    kode: `<!DOCTYPE html>\r\n<html>\r\n<head>\r\n    <title>Persamaan Kuadrat</title>\r\n</head>\r\n<body>\r\n<h3>Mencari Akar Persamaan Kuadrat</h3>\r\n<script>\r\nvar a = 1; var b = -3; var c = 2;\r\nvar D = (b * b) - (4 * a * c);\r\nvar x1 = (-b + Math.sqrt(D)) / (2 * a);\r\nvar x2 = (-b - Math.sqrt(D)) / (2 * a);\r\ndocument.write(\"Nilai x1 = \" + x1 + \"<br>\");\r\ndocument.write(\"Nilai x2 = \" + x2);\r\n<\/script>\r\n</body>\r\n</html>`,
                    output: `<div class="bg-white p-4 border rounded-xl text-left text-xs space-y-1"><strong>Persamaan Kuadrat ($x^2 - 3x + 2 = 0$):</strong><p class="font-mono text-pink-600 font-bold">Nilai x1 = 2 <br>Nilai x2 = 1</p></div>`,
                    penjelasan: `<p>Menyelesaikan persoalan aljabar mencari akar x1 dan x2 kuadratik memakai rumus ABC dengan mengekstrak akar pangkat dua determinan menggunakan method statis <code>Math.sqrt(D)</code>.</p>`
                }
            ],
            pertemuan16: [
                {
                    nama: "window.html",
                    deskripsi: "Review komprehensif penanganan dialog prompt data angka favorit dan filter konfirmasi jenis kelamin.",
                    kode: `<html>\r\n<body>\r\n<h3>Latihan Objek Window</h3><hr>\r\n<script language=\"Javascript\">\r\nwindow.status = \"Welcome\"; alert(\"Selamat Datang\");\r\nvar angka = prompt(\"Inputkan Angka ?\", 0);\r\ndocument.write(\"Angka favorit anda adalah = <strong>\" + angka + \"</strong><br>\");\r\nvar tampung = confirm(\"Jenis kelamin anda Pria ?\");\r\nif (tampung) { document.write(\"Boleh Kenalan donk\"); }\r\nelse { document.write(\"Ok dech\"); }\r\n<\/script>\r\n</body>\r\n</html>`,
                    output: `<div class="text-center p-3"><button onclick="p16_jalankanWindow()" class="bg-pink-500 text-white font-bold px-4 py-2 rounded-xl text-xs cursor-pointer shadow">Jalankan Rantai Dialog</button></div>`,
                    penjelasan: `<p>Membuktikan urutan siklus pengeksekusian dialog modal sinkronous browser yang menghentikan rendering dokumen halaman untuk sementara waktu sebelum direspon pengguna.</p>`
                },
                {
                    nama: "open.html",
                    deskripsi: "Review taktik navigasi pembukaan berkas halaman kunci jawaban ujian menggunakan tautan tombol form internal.",
                    kode: `\r\nfunction konek1() { window.open(\"utsb.html\"); }\r\nfunction konek2() { window.location = \"kunci_jawaban_uts.html\"; }`,
                    output: `<div class="bg-white p-3 border rounded-xl text-center text-xs text-gray-500">Gunakan file simulasi berpasangan di pertemuan 13 untuk menguji modul open link ini.</div>`,
                    penjelasan: `<p>Pengembangan taktik pemanggilan link tautan dinamis menggunakan penanganan event handler klik via instruksi JavaScript murni tanpa perantara tag jangkar jangkar <code>&lt;a href&gt;</code>.</p>`
                },
                {
                    nama: "menu.html",
                    deskripsi: "Arsitektur tautan dinamis melompat ke berkas radio/textarea mengikuti index sorot pilihan list select.",
                    kode: `function konek1() {\r\n    if (document.pilihan.pilih.options[0].selected) { window.location.href = \"radio.html\"; }\r\n    else if (document.pilihan.pilih.options[1].selected) { window.location.href = \"select.html\"; }\r\n    else if (document.pilihan.pilih.options[2].selected) { window.location.href = \"textarea.html\"; }\r\n}`,
                    output: `<div class="bg-white p-3 border rounded-xl text-center text-xs font-bold text-pink-600">Arsitektur Menu Redirector Terintegrasi</div>`,
                    penjelasan: `<p>Validasi seleksi berlapis memanfaatkan penunjuk indeks boolean atribut <code>.selected</code> pada entitas anak option dropdown list secara tepat.</p>`
                }
            ],
            pertemuan17: [
                {
                    nama: "guestbook.html",
                    deskripsi: "Sistem validasi form entri buku tamu memeriksa kelengkapan string karakter dan keabsahan lambang email.",
                    kode: `<html>\r\n<body>\r\n<script>\r\nfunction isiform(form) {\r\n    if (isinama(form) && isiemail(form) && isikomentar(form)) {\r\n        alert(\"Data berhasil dikirim!\"); form.submit();\r\n    } else { salahisi(form); }\r\n}\r\nfunction salahisi(form) {\r\n    var teks = \"Ada Kesalahan Isian :\";\r\n    if (!isinama(form)) teks += \"\\nNama Anda\";\r\n    if (!isiemail(form)) teks += \"\\nEmail Anda\";\r\n    if (!isikomentar(form)) teks += \"\\nKomentar Anda\";\r\n    alert(teks);\r\n}\r\nfunction isinama(form) { return form.nama.value != \"\"; }\r\nfunction isiemail(form) {\r\n    return (form.email.value != \"\" &&\r\n            form.email.value.indexOf(\"@\") != -1 &&\r\n            form.email.value.indexOf(\".\") != -1);\r\n}\r\nfunction isikomentar(form) { return form.cs.value != \"\"; }\r\n<\/script>\r\n</body>\r\n</html>`,
                    output: `<div class="bg-white p-4 border rounded-2xl text-left text-xs space-y-2"><strong>Buku Tamu Sandbox:</strong><br>Email: <input id="p17-test-em" type="text" value="bima@gmail.com" class="border p-1 rounded w-full"><button onclick="let em=document.getElementById('p17-test-em').value; alert(em.indexOf('@')!=-1&&em.indexOf('.')!=-1?'Email Valid secara struktur!':'Error: Email wajib mengandung @ dan .');" class="bg-pink-500 text-white px-3 py-1 font-bold rounded cursor-pointer">Submit Guestbook</button></div>`,
                    penjelasan: `<p>Mengamankan form sebelum dikirim ke backend server. Taktik metode string <code>.indexOf()</code> menyaring keabsahan penulisan email dengan mensyaratkan kembalian angka indeks letak tidak boleh bernilai minus satu (<code>-1</code>) untuk simbol krusial jembatan keabsahan keaslian data <strong>"@"</strong> dan <strong>"."</strong>.</p>`
                },
                {
                    nama: "search.html",
                    deskripsi: "Integrasi variabel kata kunci form pencarian menembus url basis eksternal Google Search Engine.",
                    kode: `<html>\r\n<body>\r\n<script>\r\nfunction cari() {\r\n    var kata = document.formcari.keyword.value;\r\n    var hasil = \"https://www.google.com/search?q=\" + kata;\r\n    window.open(hasil, \"google\", \"height=500,width=750,scrollbars=yes,location=yes\");\r\n    return false;\r\n}\r\n<\/script>\r\n<form name=\"formcari\" onsubmit=\"return cari()\">\r\n<input name=\"keyword\" size=\"40\" type=\"text\">\r\n<input type=\"submit\" value=\"Cari .. !!\">\r\n</form>\r\n</body>\r\n</html>`,
                    output: `<div class="bg-orange-50 p-4 border-2 border-orange-200 text-left text-xs space-y-2"><div class="flex gap-2"><input id="p17-src-val" type="text" value="NetBeans IDE" class="border p-1 rounded flex-1"><button onclick="alert('Membuka Jendela Baru Browser ke Google Search Engine dengan URL:\\nhttps://www.google.com/search?q=' + encodeURIComponent(document.getElementById('p17-src-val').value));" class="bg-orange-500 text-white font-bold px-3 rounded cursor-pointer">Cari .. !!</button></div></div>`,
                    penjelasan: `<p>Menyambungkan (*concatenation*) muatan string inputan teks keyword pencarian pengguna dengan alamat URL query pencarian resmi Google. Statemen perintah <code>return false</code> pada event form <code>onsubmit</code> bertujuan untuk memblokir aksi bawaan reload halaman otomatis.</p>`
                },
                {
                    nama: "slideshow1.html",
                    deskripsi: "Mekanisme sirkular kontrol galeri foto manual menggunakan inkrementasi indeks batas array gambar mediasi tombol next dan previous.",
                    kode: `<html>\r\n<body>\r\n<script>\r\nvar num = 1;\r\nvar img1 = new Image(); img1.src = \"pic1.gif\";\r\nvar img2 = new Image(); img2.src = \"pic2.gif\";\r\nvar img3 = new Image(); img3.src = \"pic3.gif\";\r\n// ... s/d img6\r\nfunction slideshow(x) {\r\n    num += x;\r\n    if (num > 6) num = 1;\r\n    if (num < 1) num = 6;\r\n    document.mypic.src = eval(\"img\" + num + \".src\");\r\n}\r\n<\/script>\r\n</body>\r\n</html>`,
                    output: `<div class="bg-white p-4 border text-center space-y-2"><div class="w-16 h-16 bg-pink-100 rounded-full mx-auto flex items-center justify-center text-2xl" id="p17-ss1-view">🌸</div><div class="flex justify-center gap-4 text-xs"><button onclick="p17_simulasislideshow1(-1)" class="bg-gray-200 px-2 py-0.5 rounded cursor-pointer">&larr; Prev</button><button onclick="p17_simulasislideshow1(1)" class="bg-pink-500 text-white px-2 py-0.5 rounded cursor-pointer">Next &rarr;</button></div></div>`,
                    penjelasan: `<p>Instansiasi memori <code>new Image()</code> bertugas mengunduh aset berkas gambar terlebih dahulu di latar belakang (*pre-loading*) agar saat navigasi diketuk pengguna tidak terjadi kedipan jeda kosong pemuatan gambar.</p>`
                },
                {
                    nama: "slideshow2.html",
                    deskripsi: "Animasi galeri gambar bergerak otomatis secara rekursif asinkron mengandalkan pewaktu otomatis internal setTimeout selang 1 detik.",
                    kode: `<html>\r\n<head>\r\n<script>\r\nvar image1 = new Image(); image1.src = \"1.gif\";\r\nvar image2 = new Image(); image2.src = \"2.gif\";\r\nvar image3 = new Image(); image3.src = \"3.gif\";\r\nvar step = 1;\r\nfunction slideit() {\r\n    if (!document.images) return;\r\n    document.images.slide.src = eval(\"image\" + step + \".src\");\r\n    if (step < 3) { step++; } else { step = 1; }\r\n    setTimeout(slideit, 1000);\r\n}\r\n<\/script>\r\n</head>\r\n<body onload=\"slideit()\">\r\n<img src=\"1.gif\" name=\"slide\" width=\"100\" height=\"100\">\r\n</body>\r\n</html>`,
                    output: `<div class="bg-white p-4 border text-center space-y-2"><div class="w-16 h-16 bg-purple-100 rounded-xl mx-auto flex items-center justify-center text-2xl shadow-inner" id="p17-ss2-view">🎀</div><span class="text-[10px] text-purple-600 font-bold bg-purple-50 px-2 py-0.5 rounded-full animate-pulse border border-purple-200">🔄 Auto-Looping Timer Active</span></div>`,
                    penjelasan: `<p>Mekanisme asinkronus penanganan waktu. Fungsi <code>setTimeout(slideit, 1000)</code> mendaftarkan panggilan balik berkala ke dalam tubuh eksekusi dirinya sendiri di setiap selang interval waktu jeda tepat 1000 milidetik (1 detik), menciptakan perulangan gerak animasi selamanya.</p>`
                }
            ],
            pertemuan18: [
                {
                    nama: "onclick.html",
                    deskripsi: "Memicu penukaran warna kanvas dokumen serta perombakan keadaan status saklar nyala mati gambar kipas.",
                    kode: `<html>\r\n<body>\r\n<script>\r\nfunction warna(pilihan) {\r\n    alert(\"Anda Memilih Warna \" + pilihan);\r\n    document.bgColor = pilihan;\r\n}\r\n<\/script>\r\n<form>\r\n    <input type=\"button\" value=\"Biru\" onclick=\"warna('lightblue')\">\r\n    <input type=\"button\" value=\"Pink\" onclick=\"warna('pink')\">\r\n    <img name=\"coolfan\" src=\"fanoff.gif\">\r\n    <input type=\"button\" value=\"OFF\" onclick=\"coolfan.src='fanoff.gif'\">\r\n    <input type=\"button\" value=\"ON\" onclick=\"coolfan.src='fanon.gif'\">\r\form>\r\n</body>\r\n</html>`,
                    output: `<div class="bg-white p-4 border text-center space-y-3" id="p18-click-sandbox"><div class="flex gap-2 justify-center"><button onclick="p18_warna('lightblue')" class="bg-sky-200 px-2 py-0.5 rounded text-xs font-bold cursor-pointer">Biru</button><button onclick="p18_warna('pink')" class="bg-pink-200 px-2 py-0.5 rounded text-xs font-bold cursor-pointer">Pink</button></div><div class="flex flex-col items-center gap-1 border-t pt-2 border-dashed"><span id="p18-fan-mock" class="text-3xl transition-all">📦</span><div class="flex gap-2"><button onclick="p18_setFan(false)" class="bg-gray-400 text-white text-[10px] px-2 py-0.5 rounded font-bold cursor-pointer">OFF</button><button onclick="p18_setFan(true)" class="bg-green-500 text-white text-[10px] px-2 py-0.5 rounded font-bold cursor-pointer">ON</button></div></div></div>`,
                    penjelasan: `<p>Atribut pengendali klik <code>onclick</code> langsung mengaitkan sensor pointer tetikus (*mouse click device*) untuk mengeksekusi manipulasi properti alamat sumber target file gambar (<code>.src</code>) secara instan.</p>`
                },
                {
                    nama: "mouse.html",
                    deskripsi: "Efek animasi interaksi hover kursor pengganti gambar logo rollover memanfaatkan event onmouseover dan onmouseout.",
                    kode: `<html>\r\n<body>\r\n<form name=\"f\">\r\n<img name=\"logo\" src=\"logo1.gif\" onmouseover=\"document.logo.src='logo2.gif'\" onmouseout=\"document.logo.src='logo1.gif'\">\r\n<a href=\"https://www.google.com\" onmouseover=\"document.bgColor='#ffcc00'; window.status='Ke Google'; return true\">Google.com</a>\r\n<a href=\"https://if.unikom.ac.id\" onmouseover=\"window.status='Jangan dekat-dekat'; return true\" onmouseout=\"alert('Nah gitu dong'); return true\">UNIKOM</a>\r\n</form>\r\n</body>\r\n</html>`,
                    output: `<div class="bg-white p-4 border text-center space-y-2" id="p18-mouse-sandbox"><span id="p18-logo-mock" onmouseover="this.innerText='🌸';" onmouseout="this.innerText='📁';" class="text-3xl p-2 border bg-gray-50 rounded-xl cursor-pointer shadow-inner select-none transition-all">📁</span><br><a href="#" onmouseover=\"document.getElementById('p18-mouse-sandbox').style.backgroundColor='#ffcc00';\" onmouseout=\"document.getElementById('p18-mouse-sandbox').style.backgroundColor='#ffffff';\" class="text-pink-500 underline font-bold text-[11px]">Hover teks ini untuk ganti warna background kontainer!</a></div>`,
                    penjelasan: `<p>Membahas teknik animasi *image replacement* instan. Pasangan penanganan event <code>onmouseover</code> terpicu sewaktu kursor menyentuh koordinat objek, dan <code>onmouseout</code> menyala kala koordinat kursor bergeser menjauh meninggalkan elemen.</p>`
                },
                {
                    nama: "focus_blur.html",
                    deskripsi: "Validasi pengisian isian formulir berantai bersyarat mengandalkan kontrol status kehilangan fokus pengetikan textfield.",
                    kode: `<html>\r\n<body>\r\n<script>\r\nfunction masukannim() { if (document.f.inim.value == \"\") { alert(\"Anda belum memasukkan NIM\"); } }\r\nfunction masukannama() { if (document.f.inama.value == \"\") { alert(\"Anda belum memasukkan Nama\"); } }\r\nfunction masukanalamat() { if (document.f.ialamat.value == \"\") { alert(\"Anda belum memasukkan Alamat\"); } }\r\nfunction terimakasih() {\r\n    if (document.f.inim.value != \"\" && document.f.inama.value != \"\" && document.f.ialamat.value != \"\") {\r\n        alert(\"Terima Kasih Telah mengisi Data\");\r\n    } else { alert(\"Mohon Data Dilengkapi\"); }\r\n}\r\n<\/script>\r\n<form name=\"f\">\r\nNIM: <input type=\"text\" name=\"inim\" onfocus=\"window.status='Isi NIM'\" onblur=\"masukannim()\"><br>\r\nNama: <input type=\"text\" name=\"inama\" onblur=\"masukannama()\"><br>\r\nAlamat: <input type=\"text\" name=\"ialamat\" onblur=\"masukanalamat()\">\r\n<input type=\"button\" value=\"Selesai\" onclick=\"terimakasih()\">\r\n</form>\r\n</body>\r\n</html>`,
                    output: `<div class="bg-white p-4 border rounded-2xl text-left text-xs space-y-2"><strong>Focus/Blur Validation Form:</strong><br>NIM: <input type="text" onblur="if(this.value==='')alert('Anda belum memasukkan NIM');" class="border p-1 w-full bg-pink-50/10" placeholder="Tab keluar dalam keadaan kosong..."><br><button onclick="alert('Mohon Data Dilengkapi');" class="w-full bg-pink-500 text-white font-bold py-1 rounded text-[11px] cursor-pointer">Selesai</button></div>`,
                    penjelasan: `<p>Event <code>onfocus</code> mendeteksi kesiapan kursor aktif masuk ke bilah input kolom teks, sebaliknya event <code>onblur</code> terbakar otomatis ketika fokus ketikan lari meninggalkan komponen, sangat handal untuk memvalidasi isian kosong pengguna secara instan tanpa perlu menunggu tombol submit diketuk.</p>`
                },
                {
                    nama: "load_unload.html",
                    deskripsi: "Manajemen lifecycle penentu munculnya dialog sambutan pop up penanggalan masuk serta penanganan pewaktu jam digital dinamis.",
                    kode: `<html>\r\n<body onload=\"tanggal(); timer();\" onunload=\"tutup()\">\r\n<script>\r\nfunction tanggal() {\r\n    var d = new Date(); var tgl = d.getDate() + \"/\" + (d.getMonth()+1) + \"/\" + d.getFullYear();\r\n    alert(\"Selamat Datang\\nTanggal: \" + tgl);\r\n}\r\nfunction timer() {\r\n    var d = new Date();\r\n    var waktu = d.getHours() + \":\" + d.getMinutes() + \":\" + d.getSeconds();\r\n    document.f.txtwaktu.value = waktu;\r\n    setTimeout(timer, 1000);\r\n}\r\nfunction tutup() { alert(\"Terima kasih sudah berkunjung!\"); }\r\n<\/script>\r\n<form name=\"f\"> Jam sekarang:<input type=\"text\" name=\"txtwaktu\" size=\"20\"></form>\r\n</body>\r\n</html>`,
                    output: `<div class="bg-gradient-to-r from-pink-50 to-rose-50 p-4 border text-center space-y-2"><strong>Lifecycle Live Clock:</strong><br><input id="p18-lu-clock" type="text" class="border-2 p-1.5 text-center font-mono font-extrabold text-pink-600 rounded-xl shadow-inner bg-white w-32 outline-none" readonly><br><div class="flex gap-2 justify-center"><button onclick="p18_simulasioneonload()" class="bg-pink-500 text-white text-[10px] px-2 py-0.5 rounded cursor-pointer">Simulasi onLoad</button><button onclick="alert('Terima kasih sudah berkunjung!');" class="bg-gray-600 text-white text-[10px] px-2 py-0.5 rounded cursor-pointer">Simulasi onunload</button></div></div>`,
                    penjelasan: `<p>Mengontrol siklus muat halaman web: <code>onload</code> berjalan ketika seluruh kerangka aset markup gambar selesai terunduh penuh, sedangkan <code>onunload</code> melontarkan pesan penutup persis di saat pengguna bersiap menutup tab jendela browser.</p>`
                }
            ],
            pertemuan19: [
                {
                    nama: "Halaman_UTAMA.html",
                    deskripsi: "Dokumen induk kerangka penentu pembagian porsi area layout jendela browser menggunakan tag frameset.",
                    kode: `<html>\r\n<Head>\r\n    <Title>Latihan Frame</Title>\r\n</head>\r\n<Frameset cols=\"30%,*\">\r\n    <frame src=\"Halaman_MENU.html\" name=\"fr1\">\r\n    <frame src=\"Halaman_AWAL.html\" name=\"fr2\">\r\n</frameset>\r\n</html>`,
                    output: `<div class="bg-white border rounded-xl overflow-hidden text-xs shadow"><div class="bg-pink-500 text-white p-1 font-bold text-center">Simulasi Pembagian Tata Letak Kolom Kuno (Frameset Cols)</div><div class="grid grid-cols-12 min-h-[100px]"><div class="col-span-4 bg-emerald-50 p-2 border-r-2 border-pink-200 font-bold text-emerald-700">Frame fr1 (Menu)</div><div class="col-span-8 bg-pink-50 p-2 flex flex-col justify-center items-center text-center font-medium text-pink-600"><h5>Halaman Utama Awal (Frame fr2)</h5><p class="text-[10px] text-gray-400">Design By Irawan Afrianto</p></div></div></div>`,
                    penjelasan: `<p>Penerapan tag legasi lama pembagi kanvas dokumen web tunggal menjadi bilah multijendela independen lewat parameter atribut kustomisasi pembagian rasio lebar <code>cols="30%,*"</code>.</p>`
                },
                {
                    nama: "Halaman_MENU.html",
                    deskripsi: "Taktik fungsi pengiriman sasaran target perubahan muatan halaman lintas bingkai sub-frame.",
                    kode: `<html>\r\n<body bgcolor=\"lightgreen\">\r\n    <script language=\"JavaScript\">\r\n    function menu() {\r\n        str = \"latmath.HTML\";\r\n        if (document.fform.rbmenu[1].checked) str = \"latobjekteks.HTML\";\r\n        else if (document.fform.rbmenu[2].checked) str = \"latobjekselect.HTML\";\r\n        else if (document.fform.rbmenu[3].checked) str = \"latobjekcheck.HTML\";\r\n        parent.fr2.location.href = str;\r\n    }\r\n    <\/script>\r\n    <form name=\"fform\">\r\n        <p><input type=\"radio\" checked name=\"rbmenu\" value=\"1\">Matematika</p>\r\n        <p><input type=\"radio\" name=\"rbmenu\" value=\"2\">Objek teks</p>\r\n        <p><input type=\"button\" onclick=\"menu()\" value=\"tampilkan\">\r\n    </form>\r\n</body>\r\n</html>`,
                    output: `<div class="bg-emerald-50 p-3 border border-emerald-200 text-left text-xs font-mono text-emerald-800"><p>// Fungsi Penembakan Lintas Frame Berhasil Disusun</p></div>`,
                    penjelasan: `<p>Menerapkan manipulasi kemudi dokumen lintas batas area sub-jendela. Perintah token urutan <code>parent.fr2.location.href = str</code> memaksa bingkai kanan bernama **fr2** berganti isi materi tanpa mengusik kestabilan muatan menu kiri asal.</p>`
                },
                {
                    nama: "Halaman_AWAL.html",
                    deskripsi: "Dokumen pendaratan muka default pengisi sub frame kanan target berisi identitas pembuat.",
                    kode: `<html>\r\n<body bgcolor=\"pink\">\r\n    <center>\r\n        <h1>Halaman ini dengan menggunakan Frame</h1>\r\n        <p><strong>Design By Irawan Afrianto</strong></p>\r\n        <p><strong>Email :<a href=\"mailto:irawan@unikom.ac.id\"> irawan@unikom.ac.id </strong></p>\r\n    </center>\r\n</body>\r\n</html>`,
                    output: `<div class="bg-pink-100 p-3 border text-center text-[11px] font-bold text-pink-700">Halaman default profil dosen pengajar (irawan@unikom.ac.id)</div>`,
                    penjelasan: `<p>Lembaran pelengkap statis bertindak sebagai viewport default awal di dalam arsitektur penanganan multi frame utama.</p>`
                },
                {
                    nama: "Membuat_MARQUEE.html",
                    deskripsi: "Efek animasi pergeseran teks berjalan berputar di kolom textbox dan status bar peramban menggunakan metode pemotongan substring teks.",
                    kode: `<html>\r\n<body bgcolor=\"lightblue\" onload=\"p()\">\r\n    <script languange=\"JavaScript\">\r\n    var pesan = \"Hallo Friend...Apa Khabar? \";\r\n    var pesan2 = \"Welcome To My website \";\r\n    function p() {\r\n        document.basis.kotak.value = pesan;\r\n        pesan = pesan.substr(1, pesan.length) + pesan.substr(0, 1);\r\n        pesan2 = pesan2.substr(1, pesan2.length) + pesan2.substr(0, 1);\r\n        window.status = pesan2;\r\n        setTimeout(\"p()\", 100);\r\n    }\r\n    <\/script>\r\n    <form method=\"post\" name=\"basis\">\r\n        <input type=\"text\" name=\"kotak\" size=20>\r\n    </form>\r\n</body>\r\n</html>`,
                    output: `<div class="bg-sky-50 p-4 border rounded-2xl text-left text-xs space-y-2"><strong>Marquee Textbox Ticker:</strong><input id="p19-mq-txt" type="text" class="w-full bg-white border p-1.5 text-center rounded font-mono font-bold text-pink-600 outline-none" readonly><div class="bg-gray-800 text-green-400 font-mono text-[10px] p-1.5 rounded flex justify-between px-3"><span>window.status &rarr;</span><span id="p19-mq-st">Loading...</span></div></div>`,
                    penjelasan: `<p>Menerapkan algoritma pergeseran berkala teks (*Ticker-Tape Algorithm*). Perintah <code>pesan.substr(1, pesan.length)</code> memotong kalimat dengan membuang huruf terdepan, lalu huruf yang dibuang tersebut dicabut terpisah via <code>pesan.substr(0, 1)</code> untuk digabungkan dan dilempar ke bagian buntut paling belakang teks menggunakan operator penyambung tambahnya.</p>`
                }
            ],
            pertemuan20: [
                {
                    nama: "Pertemuan 20 Java Web Programming.txt",
                    deskripsi: "Teori Arsitektur Enterprise, Web Component & Container, Pengemasan Berkas (.WAR), Pola Desain MVC, dan Framework Spring Java.",
                    kode: `Pertemuan 20: Java Web Programming\r\n\r\n1. Java Web Programming\r\nJava Web adalah teknologi Java untuk membuat aplikasi web skala besar.\r\nKomponen utama:\r\n* Web Component -> bagian aplikasi web seperti Servlet dan JSP\r\n* Web Container -> server untuk menjalankan komponen web (contoh: Apache Tomcat, GlassFish, Jetty)\r\n\r\nFungsi web container:\r\n* Mengatur request & response\r\n* Keamanan aplikasi\r\n* Mengelola siklus hidup aplikasi\r\n\r\n2. Web Application\r\nWeb Application adalah paket aplikasi yang siap dipasang di server.\r\nIsinya:\r\n* Servlet / JSP\r\n* File HTML & gambar\r\n* Library (JDBC, JSTL)\r\n* File konfigurasi web.xml\r\n\r\nBiasanya dikemas dalam file WAR (Web Archive) untuk deployment ke server.\r\n\r\n3. MVC (Model - View - Controller)\r\nMVC adalah metode pemisahan program agar rapi.\r\nBagian MVC:\r\n* Model -> mengelola data/database\r\n* View -> tampilan ke user\r\n* Controller -> mengatur alur proses\r\n\r\nAlur kerja:\r\n1. Browser kirim request\r\n2. Controller menerima & proses request\r\n3. Model ambil data\r\n4. View menampilkan hasil\r\n5. Browser menerima response\r\n\r\nManfaat:\r\n* Program lebih terstruktur\r\n* Mudah dikembangkan tim\r\n* Mempermudah maintenance\r\n\r\n4. Framework\r\nFramework = kerangka kerja siap pakai untuk mempercepat pembuatan aplikasi.\r\nFungsinya:\r\n* Menyediakan fungsi bawaan\r\n* Menghemat waktu coding\r\n* Struktur program lebih rapi\r\n\r\nContoh fitur:\r\n* Paging\r\n* Validasi\r\n* Upload file\r\n* Session\r\n* Security\r\n* Enkripsi\r\n* XML processing\r\n\r\n5. Spring Framework\r\nSpring adalah framework Java enterprise berbasis MVC.\r\nKelebihan:\r\n* Ringan (lightweight)\r\n* Mendukung Dependency Injection (IoC)\r\n* Mempermudah koneksi database\r\n* Mendukung transaksi\r\n* Integrasi dengan Hibernate & iBatis\r\n\r\nFitur utama:\r\n* Transaction Management\r\n* JDBC Exception Handling\r\n* Integrasi ORM\r\n* AOP Framework\r\n* MVC Framework\r\n\r\n6. Software yang Dibutuhkan\r\nUntuk belajar Java Web perlu:\r\n* JDK\r\n* NetBeans (dengan Tomcat)\r\n* XAMPP\r\n* MySql Front\r\n\r\n7. WAR File\r\nWAR File adalah paket zip berisi seluruh file aplikasi web Java yang siap di-deploy ke Web Container.`,
                    output: `<div class="bg-white p-4 border rounded-2xl text-left text-xs space-y-3"><div class="bg-pink-600 text-white p-2 rounded-xl text-center font-bold brand-font">📊 Dashboard Arsitektur MVC & Web Container</div><div class="grid grid-cols-3 gap-2 text-center text-[10px]"><div class="bg-amber-100 p-2 rounded-xl border border-amber-200"><span class="font-bold block text-amber-800">Controller</span><p class="text-gray-500 mt-0.5">Mengatur alur proses</p></div><div class="bg-blue-100 p-2 rounded-xl border border-blue-200"><span class="font-bold block text-blue-800">Model</span><p class="text-gray-500 mt-0.5">Mengelola database</p></div><div class="bg-emerald-100 p-2 rounded-xl border border-emerald-200"><span class="font-bold block text-emerald-800">View</span><p class="text-gray-500 mt-0.5">Tampilan ke user</p></div></div><button onclick="p20_simulasiMVCAlur()" class="w-full bg-pink-500 hover:bg-pink-600 text-white font-bold py-1.5 rounded-xl text-[10px] shadow cursor-pointer">🔄 Jalankan Siklus Request MVC</button><div id="p20-mvc-log" class="p-2 bg-gray-900 text-green-400 font-mono rounded-xl text-[10px] hidden space-y-0.5"></div></div>`,
                    penjelasan: `<p>Membahas pembagian konsentrasi pemisahan tugas (*Separation of Concerns*) program berbasis arsitektur berskala besar (Java Enterprise Edition) lewat pola arsitektur **Model-View-Controller** untuk memisahkan urusan basis data bisnis dari komponen antarmuka.</p>`
                }
            ],
            pertemuan21: [
                {
                    nama: "Pertemuan 21 – Dasar-dasar Servlet.txt",
                    deskripsi: "Eksplorasi Teknologi Komponen Servlet API (javax.servlet), Daur Hidup Daur Hidup Lifecycle Servlet Server, Perbedaan Arsitektur Page-Centric vs Servlet-Centric, dan Analisis Method HttpServletRequest / HttpServletResponse.",
                    kode: `Pertemuan 21 – Dasar-dasar Servlet\r\n\r\n1. Pengertian Servlet\r\nServlet adalah API Java yang digunakan untuk membuat konten web dinamis pada web server. Teknologi ini dibuat untuk menangani request dari client lalu menghasilkan response seperti halaman HTML, XML, dan lainnya. Servlet berada di package javax.servlet.\r\n\r\nServlet bekerja bersama Web Container, yang bertugas:\r\n* Mengatur daur hidup servlet\r\n* Memetakan URL ke servlet\r\n* Mengelola request dan response\r\n\r\nServlet khusus untuk HTTP disebut HttpServlet.\r\n\r\n2. Daur Hidup Servlet\r\nServlet memiliki beberapa tahapan:\r\n1. init()\r\n   * Dipanggil sekali saat servlet pertama dijalankan\r\n   * Digunakan untuk inisialisasi\r\n2. service()\r\n   * Dipanggil setiap ada request dari client\r\n   * Menentukan method yang menangani request\r\n3. destroy()\r\n   * Dipanggil sekali saat servlet dihentikan\r\n   * Digunakan untuk membersihkan resource\r\n4. ServletContext & ServletConfig\r\n   * ServletContext dipakai bersama oleh semua servlet dalam aplikasi\r\n   * ServletConfig khusus untuk konfigurasi tiap servlet\r\n\r\n3. Arsitektur JSP dan Servlet\r\na. Page-centric Architecture\r\n* JSP bertindak sebagai tampilan sekaligus controller\r\n* Mirip pengembangan PHP\r\n* Model menggunakan JavaBean\r\nb. Servlet-centric Architecture\r\n* Servlet menangani request dan proses data\r\n* JSP hanya untuk tampilan\r\n* Struktur lebih rapi dan cocok untuk aplikasi besar\r\n\r\n4. HttpServletRequest\r\nObject yang digunakan untuk mengambil informasi request.\r\nBeberapa method penting:\r\n* getMethod() -> Mengambil method HTTP (GET, POST, dll)\r\n* getRequestURI() -> Mengambil URI request\r\n* getRequestURL() -> Mengambil URL lengkap\r\n* getProtocol() -> Mengambil protokol yang digunakan\r\n* getRemoteAddr() -> Mengambil IP client\r\n* getRemotePort() -> Mengambil port client\r\n* getServerName() -> Mengambil nama server\r\n* getServerPort() -> Mengambil port server\r\n* getServletPath() -> Mengambil path servlet\r\n* getContentType() -> Mengambil tipe MIME\r\n* getHeaderNames() -> Mengambil semua nama header\r\n* getHeader() -> Mengambil nilai header\r\n* getParameter() -> Mengambil parameter dari client\r\n* getParameterName() -> Mengambil nama parameter\r\n* getParameterValues() -> Mengambil parameter multi-value\r\n\r\n5. HttpServletResponse\r\nObject yang digunakan untuk mengirim response kembali ke client.\r\nMethod yang sering digunakan:\r\n* encodeRedirectURL() -> Mengencode URL redirect\r\n* containsHeader() -> Mengecek apakah header sudah ada\r\n* isCommitted() -> Mengecek apakah response sudah dikirim\r\n* addCookie() -> Menambahkan cookie\r\n* addDateHeader() -> Menambahkan header tanggal\r\n* reset() -> Menghapus buffer, status, dan header\r\n* resetBuffer() -> Menghapus isi buffer saja\r\n* sendError() -> Mengirim error response ke client\r\n\r\nKesimpulan\r\nServlet adalah teknologi Java untuk membuat web dinamis. Servlet menerima request dari client, memproses data, lalu mengirim response kembali. Dalam pengembangan Java Web, servlet biasanya dipadukan dengan JSP menggunakan pola MVC agar aplikasi lebih terstruktur dan mudah dikembangkan.`,
                    output: `<div class="bg-white p-4 border rounded-2xl text-left text-xs space-y-3"><div class="bg-purple-600 text-white p-2 rounded-xl text-center font-bold brand-font">⚙️ Java Enterprise Servlet Lifecycle Monitor</div><div class="flex justify-between bg-purple-50 p-2 rounded-xl border text-[11px] font-mono"><span>Servlet State:</span><span id="p21-state-badge" class="bg-gray-400 text-white px-2 py-0.5 rounded font-bold uppercase">Unloaded</span></div><div class="grid grid-cols-3 gap-2"><button onclick="p21_triggerLifecycle('init')" class="px-1 py-1 bg-indigo-500 text-white text-[9px] font-bold rounded shadow cursor-pointer">1. init()</button><button onclick="p21_triggerLifecycle('service')" class="px-1 py-1 bg-purple-500 text-white text-[9px] font-bold rounded shadow cursor-pointer">2. service()</button><button onclick="p21_triggerLifecycle('destroy')" class="px-1 py-1 bg-rose-500 text-white text-[9px] font-bold rounded shadow cursor-pointer">3. destroy()</button></div><div id="p21-lifecycle-log" class="p-2 bg-gray-900 text-purple-300 font-mono rounded-xl text-[10px] hidden max-h-24 overflow-y-auto space-y-0.5 shadow-inner"></div></div>`,
                    penjelasan: `<p>Menganalisis siklus daur hidup komponen Java Enterprise Backend. Web Container memegang kemudi penuh atas pemanggilan method prapemrosesan satu kali <code>init()</code>, penanganan request klien berulang via <code>service()</code>, dan pembersihan resource memori saat server mati lewat perintah <code>destroy()</code>.</p>`
                }
            ]
        };
    