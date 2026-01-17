// DOM Elements
const gridContainer = document.getElementById('grid-container');
const searchInput = document.getElementById('search-input');
const modal = document.getElementById('detail-modal');
const modalTitle = document.getElementById('modal-title');
const modalIcon = document.getElementById('modal-icon');
const modalBody = document.getElementById('modal-body');

/**
 * Initialize Dashboard
 */
function initDashboard() {
    renderGrid();
}

/**
 * Render the Grid of Topics and Standards
 * @param {string} filterQuery - optional search query
 */
function renderGrid(filterQuery = '') {
    const query = filterQuery.toLowerCase();
    gridContainer.innerHTML = '';

    curriculumData.forEach(topic => {
        // Filter standards
        const filteredStandards = topic.standards.filter(s =>
            s.content.toLowerCase().includes(query) ||
            s.code.toLowerCase().includes(query)
        );

        const titleMatch = topic.title.toLowerCase().includes(query);

        if (query && !titleMatch && filteredStandards.length === 0) return;

        // Create Topic Section
        const section = document.createElement('section');
        section.className = 'topic-section';
        section.id = topic.id;

        section.innerHTML = `
            <div class="topic-header">
                <h2>${topic.title}</h2>
            </div>
            <div class="standards-grid">
                ${filteredStandards.map(std => createStandardCard(topic, std)).join('')}
            </div>
        `;

        gridContainer.appendChild(section);
    });

    if (gridContainer.innerHTML === '') {
        gridContainer.innerHTML = `
            <div style="text-align: center; padding: 5rem; color: var(--text-muted);">
                <i class="fa-solid fa-search fa-3x" style="margin-bottom: 1rem; opacity: 0.3;"></i>
                <p>"${filterQuery}"에 대한 검색 결과가 없습니다.</p>
            </div>
        `;
    }
}

/**
 * Create a Standard Card HTML
 */
function createStandardCard(topic, std) {
    return `
        <article class="standard-card">
            <div class="card-tag">${std.code}</div>
            <div class="card-content">${std.content}</div>
            <div class="card-actions">
                <button onclick="openDetail('${topic.id}', '${std.id}', 'explanation')">
                    <i class="fa-solid fa-book-open"></i> 해설
                </button>
                <button onclick="openDetail('${topic.id}', '${std.id}', 'activities')">
                    <i class="fa-solid fa-flask"></i> 탐구활동
                </button>
                <button onclick="openDetail('${topic.id}', '${std.id}', 'considerations')">
                    <i class="fa-solid fa-circle-info"></i> 고려사항
                </button>
            </div>
        </article>
    `;
}

/**
 * Modal logic
 */
window.openDetail = (topicId, stdId, type) => {
    const topic = curriculumData.find(t => t.id === topicId);
    const standard = topic.standards.find(s => s.id === stdId);

    let content = '';
    let title = '';
    let icon = '';

    switch (type) {
        case 'explanation':
            title = '성취기준 해설';
            icon = 'fa-book-open';
            content = standard.explanation || '등록된 해설 내용이 없습니다.';
            content = `<div class="detail-text">${content}</div>`;
            break;
        case 'activities':
            title = '탐구 활동';
            icon = 'fa-flask';
            content = `<ul class="modal-list">${topic.activities.map(a => `<li>${a}</li>`).join('')}</ul>`;
            break;
        case 'considerations':
            title = '성취기준 적용 시 고려 사항';
            icon = 'fa-circle-info';
            content = `<ul class="modal-list">${topic.considerations.map(c => `<li>${c}</li>`).join('')}</ul>`;
            break;
    }

    modalTitle.innerText = title;
    modalIcon.className = `fa-solid ${icon}`;
    modalBody.innerHTML = content;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
};

window.closeModal = () => {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
};

// Close modal on outside click
modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
});

// Search Handler
searchInput.addEventListener('input', (e) => {
    renderGrid(e.target.value);
});

// Initialize on load
document.addEventListener('DOMContentLoaded', initDashboard);
