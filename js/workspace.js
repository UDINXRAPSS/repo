let currentPertemuan = 'pertemuan20';
        let activeFileIndex = 0;

        // --- GLOBAL VARIABLES FOR ASYNCHRONOUS SIMULATORS ---
        let p17_ss1_index = 1;
        const p17_ss1_emoji = ["🌸", "🐈", "⭐️", "🎈", "🐥", "🍧"];
        let p17_ss2_step = 1;
        const p17_ss2_emoji = ["🎀", "🍧", "🧁"];
        let p17_ss2_timer_ref = null;

        let p18_timer_ref = null;
        let p19_txt_pesan = "Hallo Friend...Apa Khabar?   ";
        let p19_txt_pesan2 = "Welcome To My website   ";
        let p19_marquee_timer_ref = null;
        let p21_is_initialized = false;

        // --- ATTACHED INTERACTIVE RUNTIME LOGICS P15 - P21 ---
        function p15_text_alert_time() {
            var jam = new Date().getHours();
            var ucapan = (jam >= 4 && jam < 12) ? "Selamat Pagi" : ((jam >= 12 && jam < 18) ? "Selamat Siang" : "Selamat Malam");
            alert(`${ucapan}!\n(Sistem membaca waktu saat ini menunjukkan pukul: ${String(jam).padStart(2, '0')}:00 WIB)`);
        }

        function p17_simulasislideshow1(x) {
            p17_ss1_index += x;
            if(p17_ss1_index > 6) p17_ss1_index = 1;
            if(p17_ss1_index < 1) p17_ss1_index = 6;
            const box = document.getElementById('p17-ss1-view');
            if(box) box.innerHTML = p17_ss1_emoji[p17_ss1_index - 1];
        }

        function p17_start_auto_ss2() {
            if(p17_ss2_timer_ref) clearInterval(p17_ss2_timer_ref);
            p17_ss2_timer_ref = setInterval(() => {
                const box = document.getElementById('p17-ss2-view');
                if(box) {
                    p17_ss2_step = p17_ss2_step < 3 ? p17_ss2_step + 1 : 1;
                    box.innerHTML = p17_ss2_emoji[p17_ss2_step - 1];
                }
            }, 1000);
        }

        function p18_warna(pilihan) {
            alert("Anda Memilih Warna " + pilihan);
            const sandbox = document.getElementById('p18-click-sandbox');
            if(sandbox) sandbox.style.backgroundColor = pilihan;
        }

        function p18_setFan(status) {
            const fan = document.getElementById('p18-fan-mock');
            if(!fan) return;
            if(status) { fan.innerText = "⚙️🌀"; fan.classList.add('animate-spin'); } 
            else { fan.innerText = "📦"; fan.classList.remove('animate-spin'); }
        }

        function p18_simulasioneonload() {
            var d = new Date();
            var tgl = d.getDate() + "/" + (d.getMonth()+1) + "/" + d.getFullYear();
            alert("Selamat Datang\nTanggal: " + tgl);
        }

        function p18_start_clock_loop() {
            if(p18_timer_ref) clearInterval(p18_timer_ref);
            p18_timer_ref = setInterval(() => {
                const clock = document.getElementById('p18-lu-clock');
                if(clock) {
                    var d = new Date();
                    clock.value = String(d.getHours()).padStart(2,'0') + ":" + String(d.getMinutes()).padStart(2,'0') + ":" + String(d.getSeconds()).padStart(2,'0');
                }
            }, 1000);
        }

        function p19_start_marquee_loop() {
            if(p19_marquee_timer_ref) clearInterval(p19_marquee_timer_ref);
            p19_marquee_timer_ref = setInterval(() => {
                const input = document.getElementById('p19-mq-txt');
                const status = document.getElementById('p19-mq-st');
                if(input && status) {
                    p19_txt_pesan = p19_txt_pesan.substr(1, p19_txt_pesan.length) + p19_txt_pesan.substr(0, 1);
                    p19_txt_pesan2 = p19_txt_pesan2.substr(1, p19_txt_pesan2.length) + p19_txt_pesan2.substr(0, 1);
                    input.value = p19_txt_pesan;
                    status.innerText = p19_txt_pesan2;
                }
            }, 100);
        }

        function p20_simulasiMVCAlur() {
            const log = document.getElementById('p20-mvc-log');
            if(!log) return;
            log.classList.remove('hidden');
            log.innerHTML = `<p class="text-gray-500">// Memulai Pelacakan HTTP Lifecycle ...</p>`;
            setTimeout(() => { log.innerHTML += `<p class="text-amber-400">[1. BROWSER REQUEST] &rarr; HTTP GET /mahasiswa dikirim ke Controller</p>`; }, 300);
            setTimeout(() => { log.innerHTML += `<p class="text-blue-400">[2. CONTROLLER PROCESS] &rarr; Memanggil Model: MahasiswaDAO.java</p>`; }, 1000);
            setTimeout(() => { log.innerHTML += `<p class="text-indigo-400">[3. MODEL QUERY] &rarr; 'SELECT * FROM mhs' ke database MySQL</p>`; }, 1800);
            setTimeout(() => { log.innerHTML += `<p class="text-emerald-400">[4. VIEW RENDERING] &rarr; Meneruskan data ke tampil.jsp</p>`; }, 2600);
            setTimeout(() => { log.innerHTML += `<p class="text-green-400 font-bold">[5. RESPONSE] &rarr; Dokumen HTML sukses diterima klien! ✨</p>`; }, 3400);
        }

        function p21_triggerLifecycle(action) {
            const badge = document.getElementById('p21-state-badge');
            const log = document.getElementById('p21-lifecycle-log');
            if(!badge || !log) return;
            log.classList.remove('hidden');
            let stamp = new Date().toLocaleTimeString();

            if(action === 'init') {
                if(p21_is_initialized) { alert("init() hanya boleh dipanggil 1x!"); return; }
                p21_is_initialized = true;
                badge.innerText = "Initialized (Ready)";
                badge.className = "bg-indigo-500 text-white px-2 py-0.5 rounded font-bold uppercase";
                log.innerHTML += `<p class="text-indigo-400">[${stamp}] Container memanggil init(). Config terikat.</p>`;
            } else if (action === 'service') {
                if(!p21_is_initialized) { alert("Panggil init() terlebih dahulu!"); return; }
                badge.innerText = "Processing Request";
                badge.className = "bg-purple-500 text-white px-2 py-0.5 rounded font-bold uppercase animate-pulse";
                log.innerHTML += `<p class="text-purple-400">[${stamp}] Request masuk &rarr; Memanggil service() &rarr; doGet()</p>`;
                setTimeout(() => {
                    badge.innerText = "Initialized (Ready)";
                    badge.className = "bg-indigo-500 text-white px-2 py-0.5 rounded font-bold uppercase";
                }, 800);
            } else if (action === 'destroy') {
                if(!p21_is_initialized) return;
                p21_is_initialized = false;
                badge.innerText = "Destroyed (Dead)";
                badge.className = "bg-rose-500 text-white px-2 py-0.5 rounded font-bold uppercase";
                log.innerHTML += `<p class="text-rose-400">[${stamp}] Container memanggil destroy(). Resource memori dibersihkan.</p>`;
            }
        }

        function p16_jalankanWindow() {
            const res = document.getElementById('p16-w-res');
            if(!res) return;
            alert("Selamat Datang");
            var angka = prompt("Inputkan Angka ?", 0);
            if(angka === null) return;
            res.classList.remove('hidden');
            res.innerHTML = `Angka favorit anda adalah = <strong>${angka}</strong><br>`;
            var tampung = confirm("Jenis kelamin anda Pria ?");
            res.innerHTML += tampung ? "Boleh Kenalan donk" : "Ok dech";
        }

        // --- FUNGSI COPY CODE ---
        function copyCode() {
            const codeBlock = document.getElementById('code-block');
            const copyBtn = document.querySelector('.copy-btn');
            if (!codeBlock || !copyBtn) return;

            const text = codeBlock.innerText;
            const originalText = copyBtn.textContent;

            const onSuccess = () => {
                copyBtn.textContent = '✓ Copied!';
                copyBtn.style.background = '#22c55e';
                copyBtn.style.color = '#fff';
                copyBtn.style.borderColor = '#22c55e';
                setTimeout(() => {
                    copyBtn.textContent = originalText;
                    copyBtn.style.background = '';
                    copyBtn.style.color = '';
                    copyBtn.style.borderColor = '';
                }, 2000);
            };

            if (navigator.clipboard && window.isSecureContext) {
                navigator.clipboard.writeText(text).then(onSuccess).catch(() => {
                    fallbackCopy(text, onSuccess);
                });
            } else {
                fallbackCopy(text, onSuccess);
            }
        }

        function fallbackCopy(text, callback) {
            const ta = document.createElement('textarea');
            ta.value = text;
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.focus();
            ta.select();
            try {
                document.execCommand('copy');
                callback();
            } catch (e) {
                alert('Gagal menyalin kode. Silakan copy manual (Ctrl+A lalu Ctrl+C).');
            }
            document.body.removeChild(ta);
        }