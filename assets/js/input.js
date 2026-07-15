document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('formInput');
    const idPelanggan = document.getElementById('idPelanggan');
    const namaPelanggan = document.getElementById('namaPelanggan');
    const jumlahDiamond = document.getElementById('jumlahDiamond');
    
    // Elemen error
    const idError = document.getElementById('idError');
    const namaError = document.getElementById('namaError');
    const diamondError = document.getElementById('diamondError');

    // ======================
    // FUNGSI SANITASI
    // ======================
    
    /**
     * Sanitasi input untuk mencegah XSS
     * Mengubah karakter berbahaya menjadi entitas HTML
     */
    function sanitizeInput(input) {
        const map = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#x27;',
            "/": '&#x2F;',
        };
        return String(input).replace(/[&<>"'/]/g, function(s) {
            return map[s];
        });
    }

    /**
     * Sanitasi ID Pelanggan - hanya angka yang diizinkan
     */
    function sanitizeIdPelanggan(value) {
        // Hanya izinkan angka
        return value.replace(/[^0-9]/g, '');
    }

    /**
     * Sanitasi Nama Pelanggan - hanya huruf, spasi, titik, dan apostrof
     */
    function sanitizeNamaPelanggan(value) {
        // Izinkan huruf, spasi, titik, dan apostrof
        return value.replace(/[^A-Za-z\s\.']/g, '');
    }

    /**
     * Sanitasi untuk ditampilkan di UI (mencegah XSS)
     */
    function escapeHTML(str) {
        return sanitizeInput(str);
    }

    // ======================
    // VALIDASI REAL-TIME
    // ======================

    // Validasi real-time untuk ID Pelanggan
    idPelanggan.addEventListener('input', function() {
        // Sanitasi: hanya angka
        this.value = sanitizeIdPelanggan(this.value);
        validateIdPelanggan();
    });

    // Validasi real-time untuk Nama Pelanggan
    namaPelanggan.addEventListener('input', function() {
        // Sanitasi: hanya huruf, spasi, titik, apostrof
        this.value = sanitizeNamaPelanggan(this.value);
        validateNamaPelanggan();
    });

    jumlahDiamond.addEventListener('change', function() {
        validateJumlahDiamond();
    });

    // ======================
    // FUNGSI VALIDASI
    // ======================

    function validateIdPelanggan() {
        const value = idPelanggan.value.trim();
        
        // Cek kosong
        if (value === '') {
            idError.textContent = 'ID Pelanggan harus diisi';
            idPelanggan.classList.remove('success');
            idPelanggan.classList.add('error');
            return false;
        }
        
        // Cek panjang minimal
        if (value.length < 3) {
            idError.textContent = 'ID Pelanggan minimal 3 karakter';
            idPelanggan.classList.remove('success');
            idPelanggan.classList.add('error');
            return false;
        }
        
        // Cek panjang maksimal (10 digit)
        if (value.length > 10) {
            idError.textContent = 'ID Pelanggan maksimal 10 karakter';
            idPelanggan.classList.remove('success');
            idPelanggan.classList.add('error');
            return false;
        }
        
        // Semua valid
        idError.textContent = '';
        idPelanggan.classList.remove('error');
        idPelanggan.classList.add('success');
        return true;
    }

    function validateNamaPelanggan() {
        const value = namaPelanggan.value.trim();
        
        // Cek kosong
        if (value === '') {
            namaError.textContent = 'Nama Pelanggan harus diisi';
            namaPelanggan.classList.remove('success');
            namaPelanggan.classList.add('error');
            return false;
        }
        
        // Cek panjang minimal
        if (value.length < 2) {
            namaError.textContent = 'Nama Pelanggan minimal 2 karakter';
            namaPelanggan.classList.remove('success');
            namaPelanggan.classList.add('error');
            return false;
        }
        
        // Cek panjang maksimal
        if (value.length > 50) {
            namaError.textContent = 'Nama Pelanggan maksimal 50 karakter';
            namaPelanggan.classList.remove('success');
            namaPelanggan.classList.add('error');
            return false;
        }
        
        // Cek apakah hanya terdiri dari huruf dan spasi (tanpa angka)
        if (!/^[A-Za-z\s\.']+$/.test(value)) {
            namaError.textContent = 'Nama hanya boleh huruf, spasi, titik, dan apostrof';
            namaPelanggan.classList.remove('success');
            namaPelanggan.classList.add('error');
            return false;
        }
        
        // Semua valid
        namaError.textContent = '';
        namaPelanggan.classList.remove('error');
        namaPelanggan.classList.add('success');
        return true;
    }

    function validateJumlahDiamond() {
        const value = jumlahDiamond.value;
        
        if (value === '') {
            diamondError.textContent = 'Silakan pilih jumlah diamond';
            jumlahDiamond.classList.remove('success');
            jumlahDiamond.classList.add('error');
            return false;
        }
        
        // Validasi nilai diamond yang diizinkan
        const allowedValues = ['10', '100', '1000'];
        if (!allowedValues.includes(value)) {
            diamondError.textContent = 'Pilihan diamond tidak valid';
            jumlahDiamond.classList.remove('success');
            jumlahDiamond.classList.add('error');
            return false;
        }
        
        diamondError.textContent = '';
        jumlahDiamond.classList.remove('error');
        jumlahDiamond.classList.add('success');
        return true;
    }

    // ======================
    // HANDLER SUBMIT
    // ======================

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validasi semua field
        const isIdValid = validateIdPelanggan();
        const isNamaValid = validateNamaPelanggan();
        const isDiamondValid = validateJumlahDiamond();
        
        if (isIdValid && isNamaValid && isDiamondValid) {
            // ======================
            // SANITASI DATA SEBELUM DISIMPAN
            // ======================
            
            // Ambil data dan sanitasi
            const rawId = idPelanggan.value.trim();
            const rawNama = namaPelanggan.value.trim();
            const rawDiamond = jumlahDiamond.value;
            
            // Sanitasi untuk keamanan (mencegah XSS)
            const data = {
                idPelanggan: sanitizeIdPelanggan(rawId), // sudah pasti angka
                namaPelanggan: escapeHTML(sanitizeNamaPelanggan(rawNama)), // sanitasi untuk output
                jumlahDiamond: rawDiamond // sudah divalidasi
            };
            
            // Validasi tambahan: cek apakah ID sudah ada (simulasi)
            // Di sini Anda bisa menambahkan pengecekan ke database
            
            // Menampilkan data ke console (sudah tersanitasi)
            console.log('Data berhasil disimpan:', data);
            
            // Menampilkan pesan sukses dengan data yang sudah disanitasi
            alert('✅ Data berhasil disimpan!\n\n' +
                  `ID Pelanggan: ${data.idPelanggan}\n` +
                  `Nama: ${data.namaPelanggan}\n` +
                  `Diamond: ${data.jumlahDiamond} Diamond`);
            
            // Reset form
            form.reset();
            
            // Hapus class success/error
            document.querySelectorAll('.form-group input, .form-group select').forEach(el => {
                el.classList.remove('success', 'error');
            });
            
            // Kosongkan pesan error
            document.querySelectorAll('.error').forEach(el => {
                el.textContent = '';
            });
            
            // ======================
            // SIMULASI KIRIM KE SERVER
            // ======================
            // Jika Anda ingin mengirim data ke server:
            /*
            fetch('submit.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data)
            })
            .then(response => response.json())
            .then(data => {
                console.log('Success:', data);
            })
            .catch((error) => {
                console.error('Error:', error);
            });
            */
            
        } else {
            // Scroll ke field pertama yang error
            const firstError = document.querySelector('.form-group input.error, .form-group select.error');
            if (firstError) {
                firstError.focus();
            }
            
            // Tampilkan pesan error umum
            alert('⚠️ Mohon lengkapi semua data dengan benar!');
        }
    });

    // ======================
    // VALIDASI SAAT KELUAR DARI FIELD (BLUR)
    // ======================
    
    idPelanggan.addEventListener('blur', function() {
        validateIdPelanggan();
    });

    namaPelanggan.addEventListener('blur', function() {
        validateNamaPelanggan();
    });

    jumlahDiamond.addEventListener('blur', function() {
        validateJumlahDiamond();
    });
});