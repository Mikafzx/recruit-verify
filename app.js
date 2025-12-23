// ===== Internationalization (i18n) =====
const i18n = {
    zh: {
        subtitle: '招聘流程验证平台',
        validator_label: '验证人员',
        validator_placeholder: '请输入您的姓名',
        upload_title: '上传招聘流程文件',
        upload_formats: '支持 JSON, TXT, DOCX, PDF 格式',
        select_file: '选择文件',
        drop_hint: '或拖拽文件至此处',
        progress_label: '验证进度',
        progress_completed: '已完成',
        filter_all: '全部',
        filter_pending: '待验证',
        filter_pass: '已通过',
        filter_modify: '需修改',
        filter_delete: '已删除',
        filter_hold: '待定',
        new_file: '新文件',
        reset: '重置',
        export: '导出结果',
        footer_text: '外包公司招聘验证平台',
        loading: '正在处理...',
        section_judgement: '验证判定',
        section_modification: '修改内容 (如需修改请填写)',
        modification_placeholder: '如果内容需要修改，请在此输入正确的内容...',
        validator_name: '验证人',
        validate_time: '验证时间',
        status_pending: '待验证',
        toast_upload_success: '文件上传成功！',
        toast_upload_error: '文件处理失败',
        toast_marked_as: '已标记为',
        toast_exported: '验证结果已导出',
        toast_reset: '所有验证结果已重置',
        toast_restored: '已恢复上次的验证进度',
        toast_enter_name: '请先输入验证人员姓名',
        toast_no_data: '没有数据可导出',
        confirm_reset: '确定要重置所有验证结果吗？此操作不可撤销。',
        empty_no_data: '暂无数据',
        empty_no_match: '没有符合条件的项目',
        file_loaded: '已加载',
        judgement_pass: '通过',
        judgement_modify: '需修改',
        judgement_delete: '删除',
        judgement_hold: '待定',
        stage_1: '阶段1: 需求洞察',
        stage_2: '阶段2: 寻源筛选',
        stage_3: '阶段3: 评估选拔',
        stage_4: '阶段4: 谈判入职',
        stage_imported: '导入数据'
    },
    en: {
        subtitle: 'Recruitment Process Validation',
        validator_label: 'Validator',
        validator_placeholder: 'Enter your name',
        upload_title: 'Upload Recruitment Process File',
        upload_formats: 'Supports JSON, TXT, DOCX, PDF formats',
        select_file: 'Select File',
        drop_hint: 'Or drag & drop here',
        progress_label: 'Validation Progress',
        progress_completed: 'completed',
        filter_all: 'All',
        filter_pending: 'Pending',
        filter_pass: 'Passed',
        filter_modify: 'Modify',
        filter_delete: 'Deleted',
        filter_hold: 'On Hold',
        new_file: 'New File',
        reset: 'Reset',
        export: 'Export',
        footer_text: 'Outsourcing Recruitment Validation Platform',
        loading: 'Processing...',
        section_judgement: 'Validation Judgement',
        section_modification: 'Modification Content (fill if needed)',
        modification_placeholder: 'If content needs modification, enter the correct content here...',
        validator_name: 'Validator',
        validate_time: 'Validation Time',
        status_pending: 'Pending',
        toast_upload_success: 'File uploaded successfully!',
        toast_upload_error: 'Failed to process file',
        toast_marked_as: 'Marked as',
        toast_exported: 'Validation results exported',
        toast_reset: 'All validation results have been reset',
        toast_restored: 'Previous validation progress restored',
        toast_enter_name: 'Please enter validator name first',
        toast_no_data: 'No data to export',
        confirm_reset: 'Are you sure you want to reset all validation results? This action cannot be undone.',
        empty_no_data: 'No data available',
        empty_no_match: 'No matching items found',
        file_loaded: 'Loaded',
        judgement_pass: 'Pass',
        judgement_modify: 'Modify',
        judgement_delete: 'Delete',
        judgement_hold: 'Hold',
        stage_1: 'Stage 1: Requirement Insight',
        stage_2: 'Stage 2: Sourcing & Screening',
        stage_3: 'Stage 3: Evaluation & Selection',
        stage_4: 'Stage 4: Negotiation & Onboarding',
        stage_imported: 'Imported Data'
    }
};

let currentLang = 'zh';

// ===== Global State =====
let validationData = null;
let currentStage = null;
let currentFilter = 'all';
let allItems = [];

// ===== DOM Elements =====
const elements = {
    uploadSection: document.getElementById('uploadSection'),
    validationSection: document.getElementById('validationSection'),
    uploadArea: document.getElementById('uploadArea'),
    fileInput: document.getElementById('fileInput'),
    fileInfo: document.getElementById('fileInfo'),
    globalJudger: document.getElementById('globalJudger'),
    stageNav: document.getElementById('stageNav'),
    itemsContainer: document.getElementById('itemsContainer'),
    progressFill: document.getElementById('progressFill'),
    progressText: document.getElementById('progressText'),
    toast: document.getElementById('toast'),
    loadingOverlay: document.getElementById('loadingOverlay')
};

// ===== Initialization =====
document.addEventListener('DOMContentLoaded', () => {
    initLanguageSwitch();
    initFileUpload();
    initFilterButtons();
    loadFromLocalStorage();
    applyLanguage();
});

// ===== Language Switch =====
function initLanguageSwitch() {
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentLang = btn.dataset.lang;
            localStorage.setItem('language', currentLang);
            applyLanguage();
            if (validationData) {
                renderStageNav();
                renderItems();
            }
        });
    });
    
    // Load saved language preference
    const savedLang = localStorage.getItem('language');
    if (savedLang) {
        currentLang = savedLang;
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.lang === currentLang);
        });
    }
}

function applyLanguage() {
    document.body.className = `lang-${currentLang}`;
    
    // Update static elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.dataset.i18n;
        if (i18n[currentLang][key]) {
            el.textContent = i18n[currentLang][key];
        }
    });
    
    // Update placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.dataset.i18nPlaceholder;
        if (i18n[currentLang][key]) {
            el.placeholder = i18n[currentLang][key];
        }
    });
}

function t(key) {
    return i18n[currentLang][key] || key;
}

// ===== File Upload Handling =====
function initFileUpload() {
    const uploadArea = elements.uploadArea;
    const fileInput = elements.fileInput;

    // Click to upload
    uploadArea.addEventListener('click', () => fileInput.click());

    // File input change
    fileInput.addEventListener('change', handleFileSelect);

    // Drag and drop
    uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadArea.classList.add('dragover');
    });

    uploadArea.addEventListener('dragleave', () => {
        uploadArea.classList.remove('dragover');
    });

    uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadArea.classList.remove('dragover');
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            processFile(files[0]);
        }
    });
}

function handleFileSelect(e) {
    const file = e.target.files[0];
    if (file) {
        processFile(file);
    }
}

async function processFile(file) {
    showLoading(true);
    
    const fileName = file.name.toLowerCase();
    const fileExtension = fileName.split('.').pop();
    
    try {
        let data;
        
        switch (fileExtension) {
            case 'json':
                data = await parseJSON(file);
                break;
            case 'txt':
                data = await parseTXT(file);
                break;
            case 'docx':
                data = await parseDOCX(file);
                break;
            case 'pdf':
                data = await parsePDF(file);
                break;
            default:
                throw new Error('Unsupported file format');
        }
        
        validationData = data;
        processValidationData();
        showFileInfo(file);
        showValidationSection();
        saveToLocalStorage();
        showToast(t('toast_upload_success'), 'success');
        
    } catch (error) {
        console.error('Error processing file:', error);
        showToast(`${t('toast_upload_error')}: ${error.message}`, 'error');
    } finally {
        showLoading(false);
    }
}

// ===== File Parsers =====
async function parseJSON(file) {
    const text = await file.text();
    return JSON.parse(text);
}

async function parseTXT(file) {
    const text = await file.text();
    
    // Try to parse as JSON first
    try {
        return JSON.parse(text);
    } catch {
        // If not JSON, create a simple structure from text lines
        const lines = text.split('\n').filter(line => line.trim());
        return convertLinesToData(lines);
    }
}

async function parseDOCX(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = async (e) => {
            try {
                const arrayBuffer = e.target.result;
                const result = await mammoth.extractRawText({ arrayBuffer });
                const text = result.value;
                
                // Try to parse as JSON
                try {
                    resolve(JSON.parse(text));
                } catch {
                    // Convert text to structured data
                    const lines = text.split('\n').filter(line => line.trim());
                    resolve(convertLinesToData(lines));
                }
            } catch (error) {
                reject(error);
            }
        };
        reader.onerror = reject;
        reader.readAsArrayBuffer(file);
    });
}

async function parsePDF(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = async (e) => {
            try {
                const typedArray = new Uint8Array(e.target.result);
                const pdf = await pdfjsLib.getDocument(typedArray).promise;
                
                let fullText = '';
                for (let i = 1; i <= pdf.numPages; i++) {
                    const page = await pdf.getPage(i);
                    const textContent = await page.getTextContent();
                    const pageText = textContent.items.map(item => item.str).join(' ');
                    fullText += pageText + '\n';
                }
                
                // Try to parse as JSON
                try {
                    resolve(JSON.parse(fullText));
                } catch {
                    // Convert text to structured data
                    const lines = fullText.split('\n').filter(line => line.trim());
                    resolve(convertLinesToData(lines));
                }
            } catch (error) {
                reject(error);
            }
        };
        reader.onerror = reject;
        reader.readAsArrayBuffer(file);
    });
}

function convertLinesToData(lines) {
    // Create a simple structure for plain text data
    const items = lines.map((line, index) => ({
        id: `ITEM-${String(index + 1).padStart(3, '0')}`,
        category: 'Fact',
        original_comment: line.trim(),
        judgement: '',
        judged_by: '',
        modified_content: '',
        judge_date: ''
    }));
    
    return {
        metadata: {
            source_file: 'uploaded_text',
            created_at: new Date().toISOString().split('T')[0],
            total_items: items.length,
            judgement_options: ['通过', '需修改', '删除', '待定']
        },
        Imported_Data: items
    };
}

// ===== Data Processing =====
function processValidationData() {
    allItems = [];
    
    // Get all stages (keys that are arrays)
    Object.keys(validationData).forEach(key => {
        if (Array.isArray(validationData[key])) {
            validationData[key].forEach((item, index) => {
                allItems.push({
                    ...item,
                    _stageName: key,
                    _index: index
                });
            });
        }
    });
    
    renderStageNav();
    if (allItems.length > 0) {
        const stages = getStages();
        if (stages.length > 0) {
            setActiveStage(stages[0]);
        }
    }
    updateProgress();
}

function getStages() {
    return Object.keys(validationData).filter(key => Array.isArray(validationData[key]));
}

function getStageDisplayName(stageName) {
    const nameMap = {
        zh: {
            'Stage_1_Requirement_Insight': '阶段1: 需求洞察',
            'Stage_2_Sourcing_Screening': '阶段2: 寻源筛选',
            'Stage_3_Evaluation_Selection': '阶段3: 评估选拔',
            'Stage_4_Negotiation_Onboarding': '阶段4: 谈判入职',
            'Imported_Data': '导入数据'
        },
        en: {
            'Stage_1_Requirement_Insight': 'Stage 1: Requirement Insight',
            'Stage_2_Sourcing_Screening': 'Stage 2: Sourcing & Screening',
            'Stage_3_Evaluation_Selection': 'Stage 3: Evaluation & Selection',
            'Stage_4_Negotiation_Onboarding': 'Stage 4: Negotiation & Onboarding',
            'Imported_Data': 'Imported Data'
        }
    };
    return nameMap[currentLang][stageName] || stageName.replace(/_/g, ' ');
}

// ===== Rendering =====
function renderStageNav() {
    const stages = getStages();
    
    elements.stageNav.innerHTML = stages.map(stage => {
        const items = validationData[stage];
        const displayName = getStageDisplayName(stage);
        return `
            <button class="stage-btn" data-stage="${stage}">
                ${displayName}
                <span class="count">${items.length}</span>
            </button>
        `;
    }).join('');
    
    // Add click handlers
    elements.stageNav.querySelectorAll('.stage-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            setActiveStage(btn.dataset.stage);
        });
    });
    
    // Re-apply active state
    if (currentStage) {
        const activeBtn = elements.stageNav.querySelector(`[data-stage="${currentStage}"]`);
        if (activeBtn) activeBtn.classList.add('active');
    }
}

function setActiveStage(stageName) {
    currentStage = stageName;
    
    // Update button states
    elements.stageNav.querySelectorAll('.stage-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.stage === stageName);
    });
    
    renderItems();
}

function renderItems() {
    if (!currentStage || !validationData[currentStage]) {
        elements.itemsContainer.innerHTML = `
            <div class="empty-state">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <path d="M9 12h6m-3-3v6m-7 4h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                </svg>
                <p>${t('empty_no_data')}</p>
            </div>
        `;
        return;
    }
    
    const items = validationData[currentStage];
    let filteredItems = items;
    
    // Apply filter
    if (currentFilter !== 'all') {
        if (currentFilter === 'pending') {
            filteredItems = items.filter(item => !item.judgement);
        } else {
            filteredItems = items.filter(item => item.judgement === currentFilter);
        }
    }
    
    if (filteredItems.length === 0) {
        elements.itemsContainer.innerHTML = `
            <div class="empty-state">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                </svg>
                <p>${t('empty_no_match')}</p>
            </div>
        `;
        return;
    }
    
    elements.itemsContainer.innerHTML = filteredItems.map((item, filteredIndex) => {
        const originalIndex = items.indexOf(item);
        return renderItemCard(item, originalIndex);
    }).join('');
    
    // Add event listeners
    initItemEventListeners();
}

function getJudgementLabel(judgement) {
    const labels = {
        zh: {
            '通过': '通过',
            '需修改': '需修改',
            '删除': '删除',
            '待定': '待定'
        },
        en: {
            '通过': 'Pass',
            '需修改': 'Modify',
            '删除': 'Delete',
            '待定': 'Hold'
        }
    };
    return labels[currentLang][judgement] || judgement;
}

function renderItemCard(item, index) {
    const judgementOptions = validationData.metadata?.judgement_options || ['通过', '需修改', '删除', '待定'];
    const statusClass = item.judgement ? item.judgement : 'pending';
    const cardClass = item.judgement ? `judged-${item.judgement}` : '';
    const statusLabel = item.judgement ? getJudgementLabel(item.judgement) : t('status_pending');
    
    return `
        <div class="item-card ${cardClass}" data-stage="${currentStage}" data-index="${index}">
            <div class="item-header">
                <div class="item-meta">
                    <span class="item-id">${item.id}</span>
                    <span class="item-category ${item.category}">${item.category}</span>
                </div>
                <span class="item-status ${statusClass}">${statusLabel}</span>
            </div>
            
            <div class="item-content">
                ${item.original_comment}
            </div>
            
            <div class="item-actions">
                <div class="judgement-section">
                    <label class="section-label">${t('section_judgement')}</label>
                    <div class="judgement-buttons">
                        ${judgementOptions.map(option => `
                            <button class="judgement-btn ${option} ${item.judgement === option ? 'selected' : ''}" 
                                    data-option="${option}">
                                ${getJudgementLabel(option)}
                            </button>
                        `).join('')}
                    </div>
                </div>
                
                <div class="modification-section">
                    <label class="section-label">${t('section_modification')}</label>
                    <textarea class="modification-input" 
                              placeholder="${t('modification_placeholder')}"
                              data-field="modified_content">${item.modified_content || ''}</textarea>
                </div>
            </div>
            
            <div class="item-footer">
                <div class="judge-info">
                    <span>${t('validator_name')}: ${item.judged_by || '-'}</span>
                    <span>${t('validate_time')}: ${item.judge_date || '-'}</span>
                </div>
            </div>
        </div>
    `;
}

function initItemEventListeners() {
    // Judgement buttons
    document.querySelectorAll('.judgement-btn').forEach(btn => {
        btn.addEventListener('click', handleJudgementClick);
    });
    
    // Modification inputs
    document.querySelectorAll('.modification-input').forEach(input => {
        input.addEventListener('change', handleModificationChange);
        input.addEventListener('blur', handleModificationChange);
    });
}

// ===== Event Handlers =====
function handleJudgementClick(e) {
    const btn = e.target;
    const card = btn.closest('.item-card');
    const stage = card.dataset.stage;
    const index = parseInt(card.dataset.index);
    const option = btn.dataset.option;
    
    // Get global judger name
    const judgerName = elements.globalJudger.value.trim();
    if (!judgerName) {
        showToast(t('toast_enter_name'), 'warning');
        elements.globalJudger.focus();
        return;
    }
    
    // Update data
    const item = validationData[stage][index];
    item.judgement = option;
    item.judged_by = judgerName;
    item.judge_date = getCurrentDateTime();
    
    // Update UI
    updateItemCard(card, item);
    updateProgress();
    saveToLocalStorage();
    
    showToast(`${t('toast_marked_as')}: ${getJudgementLabel(option)}`, 'success');
}

function handleModificationChange(e) {
    const input = e.target;
    const card = input.closest('.item-card');
    const stage = card.dataset.stage;
    const index = parseInt(card.dataset.index);
    
    // Update data
    validationData[stage][index].modified_content = input.value;
    saveToLocalStorage();
}

function updateItemCard(card, item) {
    // Update status badge
    const statusEl = card.querySelector('.item-status');
    statusEl.textContent = item.judgement ? getJudgementLabel(item.judgement) : t('status_pending');
    statusEl.className = `item-status ${item.judgement || 'pending'}`;
    
    // Update card border
    card.className = `item-card ${item.judgement ? `judged-${item.judgement}` : ''}`;
    
    // Update judgement buttons
    card.querySelectorAll('.judgement-btn').forEach(btn => {
        btn.classList.toggle('selected', btn.dataset.option === item.judgement);
    });
    
    // Update footer info
    const footerInfo = card.querySelector('.judge-info');
    footerInfo.innerHTML = `
        <span>${t('validator_name')}: ${item.judged_by || '-'}</span>
        <span>${t('validate_time')}: ${item.judge_date || '-'}</span>
    `;
}

// ===== Filter Handling =====
function initFilterButtons() {
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            renderItems();
        });
    });
}

// ===== Progress Tracking =====
function updateProgress() {
    const total = allItems.length;
    const completed = allItems.filter(item => item.judgement).length;
    const percentage = total > 0 ? (completed / total) * 100 : 0;
    
    elements.progressFill.style.width = `${percentage}%`;
    elements.progressText.textContent = `${completed} / ${total} ${t('progress_completed')}`;
}

// ===== Export Functionality =====
function exportData() {
    if (!validationData) {
        showToast(t('toast_no_data'), 'error');
        return;
    }
    
    // Update metadata
    validationData.metadata = {
        ...validationData.metadata,
        exported_at: getCurrentDateTime(),
        export_by: elements.globalJudger.value || 'Unknown'
    };
    
    const jsonString = JSON.stringify(validationData, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = `validation_result_${getCurrentDate()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    showToast(t('toast_exported'), 'success');
}

function resetAllJudgements() {
    if (!validationData) return;
    
    if (!confirm(t('confirm_reset'))) {
        return;
    }
    
    // Reset all items
    Object.keys(validationData).forEach(key => {
        if (Array.isArray(validationData[key])) {
            validationData[key].forEach(item => {
                item.judgement = '';
                item.judged_by = '';
                item.modified_content = '';
                item.judge_date = '';
            });
        }
    });
    
    processValidationData();
    saveToLocalStorage();
    showToast(t('toast_reset'), 'success');
}

function uploadNewFile() {
    // Clear current data and show upload section
    localStorage.removeItem('validationData');
    validationData = null;
    allItems = [];
    currentStage = null;
    
    elements.validationSection.style.display = 'none';
    elements.uploadSection.style.display = 'flex';
    elements.fileInfo.classList.remove('visible');
    elements.fileInput.value = '';
}

// ===== Local Storage =====
function saveToLocalStorage() {
    if (validationData) {
        localStorage.setItem('validationData', JSON.stringify(validationData));
        localStorage.setItem('globalJudger', elements.globalJudger.value);
    }
}

function loadFromLocalStorage() {
    const savedData = localStorage.getItem('validationData');
    const savedJudger = localStorage.getItem('globalJudger');
    
    if (savedJudger) {
        elements.globalJudger.value = savedJudger;
    }
    
    if (savedData) {
        try {
            validationData = JSON.parse(savedData);
            processValidationData();
            showValidationSection();
            showToast(t('toast_restored'), 'success');
        } catch (error) {
            console.error('Error loading saved data:', error);
        }
    }
}

// ===== UI Helpers =====
function showValidationSection() {
    elements.uploadSection.style.display = 'none';
    elements.validationSection.style.display = 'block';
}

function showFileInfo(file) {
    const sizeKB = (file.size / 1024).toFixed(2);
    elements.fileInfo.innerHTML = `
        <strong>${t('file_loaded')}:</strong> ${file.name} (${sizeKB} KB)
    `;
    elements.fileInfo.classList.add('visible');
}

function showLoading(show) {
    elements.loadingOverlay.classList.toggle('visible', show);
}

function showToast(message, type = 'info') {
    elements.toast.textContent = message;
    elements.toast.className = `toast visible ${type}`;
    
    setTimeout(() => {
        elements.toast.classList.remove('visible');
    }, 3000);
}

// ===== Utility Functions =====
function getCurrentDateTime() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    return `${year}-${month}-${day} ${hours}:${minutes}`;
}

function getCurrentDate() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${year}${month}${day}`;
}

// ===== Global judger change handler =====
elements.globalJudger.addEventListener('change', saveToLocalStorage);
