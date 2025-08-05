let display = document.getElementById('display');

// Pesan error
const zeroDivisionMessage = "Tidak bisa melakukan pembagian dengan angka nol!";

function appendToDisplay(value) {
    const operators = ['+', '-', '*', '/', '%'];
    const lastChar = display.value.slice(-1);
    
    // Penanganan khusus untuk tanda minus agar bisa digunakan untuk bilangan negatif
    if (value === '-') {
        // Jika display kosong atau karakter terakhir adalah operator (kecuali minus),
        // izinkan tanda minus (untuk bilangan negatif)
        if (display.value === '' || (operators.includes(lastChar) && lastChar !== '-')) {
            display.value += value;
            return;
        }
        
        // Jika karakter terakhir sudah berupa minus, jangan tambahkan lagi
        if (lastChar === '-') {
            return;
        }
    }
    
    // Penanganan untuk operator lainnya
    if (operators.includes(value) && operators.includes(lastChar)) {
       
        if (value === '-' && lastChar === '(') {
            display.value += value;
            return;
        }
        
        // Ganti operator terakhir dengan operator baru untuk kasus lain
        display.value = display.value.slice(0, -1) + value;
        return;
    }
    
    // Tambahkan nilai ke display
    display.value += value;
}

// Fungsi pembantu untuk menangani tanda kurung untuk bilangan negatif
function addParenthesis() {
    display.value += '(';
}

// kurung tutup//
function closeParenthesis() {
    display.value += ')';
}

// delete semua //
function clearDisplay() {
    display.value = '';
}

// delete satu persatu //
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculateResult() {
    try {
        // jika dibagi nol  
        if (/\/0(?![0-9.])/.test(display.value)) {
            alert(zeroDivisionMessage); 
            display.value = 'Error';
            return;
        }
        
        // " untuk expresion seperti ini 2*(3+(1+2)" 
        let expression = display.value;
        const openParenCount = (expression.match(/\(/g) || []).length;
        const closeParenCount = (expression.match(/\)/g) || []).length;
        
        // Tambahkan tanda kurung penutup yang kurang
        if (openParenCount > closeParenCount) {
            expression += ')'.repeat(openParenCount - closeParenCount);
        }
        
        // Hitung hasilnya
        display.value = eval(expression);
    } catch (error) {
        display.value = 'Error';
    }
}

function toggleNegative() {
    if (display.value !== '' && display.value !== 'Error') {
        // Dapatkan posisi kursor saat ini atau akhir input
        const cursorPos = display.selectionStart || display.value.length;
        
        // Jika tidak ada yang dipilih atau kursor di awal, ubah tanda seluruh angka
        if (cursorPos === 0) {
            if (display.value.startsWith('-')) {
                display.value = display.value.substring(1);
            } else {
                display.value = '-' + display.value;
            }
            return;
        }
        
        // Temukan awal dan akhir dari angka saat ini di sekitar kursor
        let start = cursorPos;
        let end = cursorPos;
        
        // Pindahkan start ke belakang sampai menemukan operator atau awal
        while (start > 0 && !/[+\-*/%\(]/.test(display.value.charAt(start - 1))) {
            start--;
        }
        
        // Jika kita tepat setelah operator, kita berada di awal angka
        const isStartOfNumber = start === 0 || /[+\-*/%\(]/.test(display.value.charAt(start - 1));
        
        // Pindahkan end ke depan sampai menemukan operator atau akhir
        while (end < display.value.length && !/[+\-*/%\)]/.test(display.value.charAt(end))) {
            end++;
        }
        
        // Ekstrak angka
        const beforeNumber = display.value.substring(0, isStartOfNumber ? start : start - 1);
        const number = display.value.substring(start, end);
        const afterNumber = display.value.substring(end);
        
        // Ubah tanda
        if (isStartOfNumber && display.value.charAt(start - 1) === '-') {
            // Hapus tanda negatif
            display.value = beforeNumber + number + afterNumber;
        } else if (isStartOfNumber) {
            // Tambahkan tanda negatif
            display.value = beforeNumber + '-' + number + afterNumber;
        } else {
            // Tambahkan tanda kurung untuk ekspresi seperti 5-(-3)
            display.value = beforeNumber + '(-' + number + ')' + afterNumber;
        }
    }
}

function calculateSquareRoot() {
    try {
        let value = parseFloat(display.value);
        if (value >= 0) {
            display.value = Math.sqrt(value);
        } else {
            display.value = 'Error';
        }
    } catch (error) {
        display.value = 'Error';
    }
}

function calculatePower() {
    try {
        let value = parseFloat(display.value);
        display.value = Math.pow(value, 2);
    } catch (error) {
        display.value = 'Error';
    }
}

function calculateSin() {
    try {
        let value = parseFloat(display.value);
        display.value = Math.sin(value * Math.PI / 180).toFixed(8);
    } catch (error) {
        display.value = 'Error';
    }
}

function calculateCos() {
    try {
        let value = parseFloat(display.value);
        display.value = Math.cos(value * Math.PI / 180).toFixed(8);
    } catch (error) {
        display.value = 'Error';
    }
}

//history//
function evaluateExpression() {
    try {
      let display = document.getElementById("display");
      let expression = display.value.trim().split('\n').pop(); // hanya ambil baris terakhir
  
      // Ganti operator ^ dengan Math.pow()
      expression = expression.replace(/(\d+(\.\d+)?)\^(\d+(\.\d+)?)/g, 'Math.pow($1,$3)');
  
      let result = eval(expression);
  
      // Tambahkan history ke dalam display
      display.value += ` = ${result}\n`;  // hasil ditambah baris baru
    } catch (error) {
      document.getElementById("display").value += ` = Error\n`;
    }
  }
  

// Inisialisasi saat halaman dimuat
window.onload = function() {
    display = document.getElementById('display');
    
    // Tambahkan tombol untuk membuka dan menutup tanda kurung untuk mendukung ekspresi seperti 8-(-3)
    const buttonsContainer = document.querySelector('.buttons');
    
    // Periksa apakah kita perlu menambahkan tombol tanda kurung
    if (buttonsContainer && !document.querySelector('button[onclick="addParenthesis()"]')) {
        // Temukan baris pertama (yang memiliki operator lanjutan)
        const firstRow = Array.from(buttonsContainer.children).slice(0, 4);
        
        // Ganti tombol sin dan cos dengan tombol tanda kurung
        // (Anda dapat menyesuaikan ini berdasarkan preferensi tata letak Anda)
        const sinButton = document.querySelector('button[onclick="calculateSin()"]');
        const cosButton = document.querySelector('button[onclick="calculateCos()"]');
        
        if (sinButton && cosButton) {
            // Buat tombol tanda kurung
            const openParenButton = document.createElement('button');
            openParenButton.className = 'advanced-operator';
            openParenButton.textContent = '(';
            openParenButton.onclick = addParenthesis;
            
            const closeParenButton = document.createElement('button');
            closeParenButton.className = 'advanced-operator';
            closeParenButton.textContent = ')';
            closeParenButton.onclick = closeParenthesis;
            
            // Ganti tombol
            buttonsContainer.replaceChild(openParenButton, sinButton);
            buttonsContainer.replaceChild(closeParenButton, cosButton);
        }
    }
};

function addToHistory(expression, result) {
    const historyList = document.getElementById('history-list');
    if (!historyList) return;

    const item = document.createElement('div');
    item.className = 'history-item';
    item.innerHTML = `
        <div class="history-expression">${expression}</div>
        <div class="history-result">${result}</div>
    `;

    // Klik item history akan menampilkan kembali ekspresi
    item.onclick = () => {
        display.value = expression;
    };

    historyList.prepend(item);
}

function clearHistory() {
    const historyList = document.getElementById('history-list');
    if (historyList) historyList.innerHTML = '';
}

function calculateResult() {
    try {
        if (/\/0(?![0-9.])/.test(display.value)) {
            alert("Tidak bisa melakukan pembagian dengan angka nol!");
            display.value = 'Error';
            return;
        }

        let expression = display.value;
        const openParenCount = (expression.match(/\(/g) || []).length;
        const closeParenCount = (expression.match(/\)/g) || []).length;

        if (openParenCount > closeParenCount) {
            expression += ')'.repeat(openParenCount - closeParenCount);
        }

        const result = eval(expression);
        addToHistory(expression, result);
        display.value = result;
    } catch (error) {
        display.value = 'Error';
    }
}

function insertPi() {
    const piApprox = (22 / 7).toFixed(5); // Menampilkan 3.14286 dengan 5 angka desimal
    appendToDisplay(piApprox); // Memanggil fungsi appendToDisplay untuk menampilkan hasilnya
}

function appendToDisplay(value) {
    const display = document.getElementById('display');
    display.value += value; // Menambahkan nilai ke dalam input display
}

