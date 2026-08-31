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
