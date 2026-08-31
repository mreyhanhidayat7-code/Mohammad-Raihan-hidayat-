// Array penampung data pengaduan (mencoba ambil dari LocalStorage terlebih dahulu)
let complaints = JSON.parse(localStorage.getItem('complaints_data')) || [];

const complaintForm = document.getElementById('complaintForm');
const complaintGrid = document.getElementById('complaintGrid');
const filterPriority = document.getElementById('filterPriority');

// Inisialisasi tampilan awal
document.addEventListener('DOMContentLoaded', () => {
    renderCards(complaints);
});

// Event Listener Submit Form
complaintForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const newComplaint = {
        id: Date.now(),
        name: document.getElementById('studentName').value,
        studentClass: document.getElementById('studentClass').value,
        category: document.getElementById('category').value,
        priority: document.getElementById('priority').value,
        content: document.getElementById('content').value,
        date: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })
    };

    complaints.unshift(newComplaint); // Tambahkan ke paling awal
    saveAndRender();
    complaintForm.reset();
});

// Filter Data berdasarkan Prioritas
filterPriority.addEventListener('change', function () {
    const selected = this.value;
    if (selected === 'Semua') {
        renderCards(complaints);
    } else {
        const filtered = complaints.filter(item => item.priority === selected);
        renderCards(filtered);
    }
});

// Fungsi Menghapus Data
function deleteComplaint(id) {
    complaints = complaints.filter(item => item.id !== id);
    saveAndRender();
}

// Fungsi Simpan ke LocalStorage dan Render Ulang
function saveAndRender() {
    localStorage.setItem('complaints_data', JSON.stringify(complaints));
    const currentFilter = filterPriority.value;
    if (currentFilter === 'Semua') {
        renderCards(complaints);
    } else {
        renderCards(complaints.filter(item => item.priority === currentFilter));
    }
}

// Fungsi Render Kartu ke HTML
function renderCards(data) {
    complaintGrid.innerHTML = '';

    if (data.length === 0) {
        complaintGrid.innerHTML = `
            <div class="empty-state">
                <i class='bx bx-inbox' style="font-size: 40px; margin-bottom: 8px;"></i>
                <p>Belum ada pengaduan yang dicatat.</p>
            </div>
        `;
        return;
    }

    data.forEach(item => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <div class="card-header">
                <div class="card-user">
                    <h4>${escapeHTML(item.name)}</h4>
                    <span>${escapeHTML(item.studentClass)}</span>
                </div>
                <span class="badge ${item.priority}">${item.priority}</span>
            </div>
            <div class="card-body">
                <span class="card-category">${escapeHTML(item.category)}</span>
                <p class="card-text">${escapeHTML(item.content)}</p>
            </div>
            <div class="card-footer">
                <span><i class='bx bx-time-five'></i> ${item.date}</span>
                <button class="btn-delete" onclick="deleteComplaint(${item.id})" title="Hapus Laporan">
                    <i class='bx bx-trash'></i>
                </button>
            </div>
        `;
        complaintGrid.appendChild(card);
    });
}

// Keamanan sederhana mencegah XSS Injection
function escapeHTML(str) {
    return str.replace(/[&<>'"]/g, 
        tag => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            "'": '&#39;',
            '"': '&quot;'
        }[tag] || tag)
    );
}
 
 // ==========================================
// 1. ELEMEN & DATA AWAL
// ==========================================
const complaintForm = document.getElementById('complaintForm');
const complaintGrid = document.getElementById('complaintGrid');
const filterPriority = document.getElementById('filterPriority');

// Ambil data pengaduan dari LocalStorage saat pertama dibuka
let complaints = JSON.parse(localStorage.getItem('complaints_data')) || [];

// ==========================================
// 2. EVENT LISTENERS
// ==========================================

// Render data saat halaman selesai dimuat
document.addEventListener('DOMContentLoaded', renderComplaints);

// Simpan data baru saat form dikirim
complaintForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const newComplaint = {
        id: Date.now(),
        name: document.getElementById('studentName').value,
        studentClass: document.getElementById('studentClass').value,
        category: document.getElementById('category').value,
        priority: document.getElementById('priority').value,
        content: document.getElementById('content').value,
        date: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })
    };

    complaints.unshift(newComplaint);
    saveData();
    complaintForm.reset();
});

// Update filter saat dropdown diganti
filterPriority.addEventListener('change', renderComplaints);

// SINKRONISASI REALTIME ANTAR TAB
// Berjalan otomatis di tab 2 ketika tab 1 menambah/menghapus data
window.addEventListener('storage', (e) => {
    if (e.key === 'complaints_data') {
        complaints = JSON.parse(e.newValue) || [];
        renderComplaints();
    }
});

// ==========================================
// 3. FUNGSI UTAMA (LOGIKA & TAMPILAN)
// ==========================================

// Simpan data ke LocalStorage
function saveData() {
    localStorage.setItem('complaints_data', JSON.stringify(complaints));
    renderComplaints();
}

// Hapus pengaduan berdasarkan ID
function deleteComplaint(id) {
    complaints = complaints.filter(item => item.id !== id);
    saveData();
}

// Tampilkan data ke layar sesuai filter
function renderComplaints() {
    const filter = filterPriority.value;
    const filteredData = (filter === 'Semua') 
        ? complaints 
        : complaints.filter(item => item.priority === filter);

    complaintGrid.innerHTML = '';

    // Tampilan jika data kosong
    if (filteredData.length === 0) {
        complaintGrid.innerHTML = `
            <div class="empty-state">
                <i class='bx bx-inbox' style="font-size: 40px; margin-bottom: 8px;"></i>
                <p>Belum ada pengaduan yang dicatat.</p>
            </div>`;
        return;
    }

    // Tampilkan setiap kartu pengaduan
    filteredData.forEach(item => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <div class="card-header">
                <div class="card-user">
                    <h4>${escapeHTML(item.name)}</h4>
                    <span>${escapeHTML(item.studentClass)}</span>
                </div>
                <span class="badge ${item.priority}">${item.priority}</span>
            </div>
            <div class="card-body">
                <span class="card-category">${escapeHTML(item.category)}</span>
                <p class="card-text">${escapeHTML(item.content)}</p>
            </div>
            <div class="card-footer">
                <span><i class='bx bx-time-five'></i> ${item.date}</span>
                <button class="btn-delete" onclick="deleteComplaint(${item.id})" title="Hapus Laporan">
                    <i class='bx bx-trash'></i>
                </button>
            </div>`;
        complaintGrid.appendChild(card);
    });
}

// Pengaman teks dari serangan XSS
function escapeHTML(str) {
    return str.replace(/[&<>'"]/g, tag => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;'
    }[tag] || tag));
}
