// 中医经方辨证系统 - 主程序
// 基于倪海厦伤寒论和金匮要略

// 全局状态管理
const DiagnosisState = {
    currentStep: 0,
    selectedSymptoms: [],
    suspectedChannels: [],
    selectedChannel: null,
    selectedPattern: null,
    selectedFormula: null,
    questionResults: {},
    progressSteps: {
        1: 'pending',
        2: 'pending',
        3: 'pending'
    }
};

// DOM元素缓存
const DOMCache = {};

// 初始化
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // 初始化六经匹配显示
    initializeChannels();
    
    // 绑定事件
    bindEvents();
    
    console.log('中医经方辨证系统初始化完成');
}

// 初始化六经卡片
function initializeChannels() {
    const channels = ['taiyang', 'yangming', 'shaoyang', 'taiyin', 'shaoyin', 'jueyin'];
    channels.forEach(channel => {
        const element = document.getElementById(`${channel}Match`);
        if (element) {
            element.textContent = '';
        }
    });
}

// 绑定事件
function bindEvents() {
    // 输入框快捷键
    const mainSymptomsInput = document.getElementById('mainSymptoms');
    if (mainSymptomsInput) {
        mainSymptomsInput.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                startDiagnosis();
            }
        });
    }
}

// 添加症状
function addSymptom(symptom) {
    const input = document.getElementById('mainSymptoms');
    if (input) {
        const currentText = input.value.trim();
        if (currentText) {
            // 检查是否已存在
            if (!currentText.includes(symptom)) {
                input.value = currentText + '、' + symptom;
            }
        } else {
            input.value = symptom;
        }
    }
}

// 开始辨证
function startDiagnosis() {
    const symptomsInput = document.getElementById('mainSymptoms');
    if (!symptomsInput) return;
    
    const symptomsText = symptomsInput.value.trim();
    if (!symptomsText) {
        alert('请输入症状');
        return;
    }
    
    // 解析症状
    DiagnosisState.selectedSymptoms = symptomsText
        .split(/[,，、]/)
        .map(s => s.trim())
        .filter(s => s.length > 0);
    
    console.log('输入症状:', DiagnosisState.selectedSymptoms);
    
    // 显示进度
    showProgress();
    
    // 匹配六经
    matchChannels();
}

// 显示进度条
function showProgress() {
    const progressSection = document.getElementById('progressSection');
    if (progressSection) {
        progressSection.style.display = 'block';
    }
    
    updateProgressStep(1, 'active');
}

// 更新进度步骤
function updateProgressStep(step, status) {
    const stepElement = document.getElementById(`step${step}`);
    if (stepElement) {
        stepElement.className = `progress-step ${status}`;
        const statusElement = stepElement.querySelector('.step-status');
        if (statusElement) {
            switch(status) {
                case 'active':
                    statusElement.textContent = '进行中';
                    break;
                case 'completed':
                    statusElement.textContent = '已完成';
                    break;
                case 'pending':
                    statusElement.textContent = '待确认';
                    break;
            }
        }
    }
}

// 匹配六经
function matchChannels() {
    const symptoms = DiagnosisState.selectedSymptoms;
    const channels = KnowledgeBase.sixChannels;
    const channelMatches = {};
    
    // 六经关键词匹配
    const channelKeywords = {
        taiyang: ['发热', '恶寒', '恶风', '汗出', '无汗', '头痛', '项强', '脉浮', '身痛', '咳嗽', '气喘', '鼻鸣'],
        yangming: ['但热不寒', '口渴', '便秘', '潮热', '谵语', '脉洪大', '脉沉实', '腹痛拒按', '高热', '大汗'],
        shaoyang: ['往来寒热', '胸胁苦满', '心烦', '喜呕', '默默不欲食', '口苦', '咽干', '忽冷忽热'],
        taiyin: ['腹满', '腹痛', '呕吐', '腹泻', '食欲不振', '脉沉弱', '四肢冷', '但寒不热'],
        shaoyin: ['但欲寐', '恶寒蜷卧', '手足冷', '脉微细', '下利清谷', '心悸', '眩晕', '无热'],
        jueyin: ['消渴', '气上撞心', '心中疼热', '饥不欲食', '上吐下泻', '寒热错杂', '厥冷']
    };
    
    // 计算每个经的匹配度
    Object.keys(channelKeywords).forEach(channel => {
        const keywords = channelKeywords[channel];
        let matchCount = 0;
        let matchedKeywords = [];
        
        symptoms.forEach(symptom => {
            keywords.forEach(keyword => {
                if (symptom.includes(keyword) || keyword.includes(symptom)) {
                    matchCount++;
                    matchedKeywords.push(keyword);
                }
            });
        });
        
        channelMatches[channel] = {
            count: matchCount,
            keywords: matchedKeywords,
            percentage: Math.min(100, (matchCount / keywords.length) * 100)
        };
    });
    
    // 更新显示
    Object.keys(channelMatches).forEach(channel => {
        const element = document.getElementById(`${channel}Match`);
        if (element) {
            const match = channelMatches[channel];
            if (match.count > 0) {
                element.textContent = `匹配 ${match.count} 项`;
            }
        }
    });
    
    // 找出最可能的经
    let maxMatch = 0;
    let probableChannel = null;
    
    Object.keys(channelMatches).forEach(channel => {
        if (channelMatches[channel].count > maxMatch) {
            maxMatch = channelMatches[channel].count;
            probableChannel = channel;
        }
    });
    
    // 自动选择最可能的经
    if (probableChannel) {
        setTimeout(() => {
            selectChannel(probableChannel);
        }, 500);
    }
    
    DiagnosisState.suspectedChannels = Object.entries(channelMatches)
        .sort((a, b) => b[1].count - a[1].count)
        .map(entry => entry[0]);
}

// 选择六经
function selectChannel(channelId) {
    const channels = KnowledgeBase.sixChannels;
    const channel = channels[channelId];
    
    if (!channel) return;
    
    DiagnosisState.selectedChannel = channelId;
    
    // 更新卡片选中状态
    document.querySelectorAll('.channel-card').forEach(card => {
        card.classList.remove('selected');
    });
    
    const selectedCard = document.querySelector(`.channel-card[data-channel="${channelId}"]`);
    if (selectedCard) {
        selectedCard.classList.add('selected');
    }
    
    // 显示辨证详情
    showDiagnosisDetail(channelId, channel);
    
    // 更新进度
    updateProgressStep(1, 'completed');
    updateProgressStep(2, 'active');
}

// 显示辨证详情
function showDiagnosisDetail(channelId, channel) {
    const detailSection = document.getElementById('diagnosisDetail');
    if (!detailSection) return;
    
    detailSection.style.display = 'block';
    
    // 更新标题
    const titleElement = document.getElementById('selectedChannelTitle');
    if (titleElement) {
        titleElement.textContent = `已选：${channel.name} - ${channel.description}`;
    }
    
    // 显示证型列表
    const patternsList = document.getElementById('patternsList');
    if (!patternsList) return;
    
    patternsList.innerHTML = '';
    
    // 获取该经的所有方剂
    const formulas = channel.formulas;
    const symptoms = DiagnosisState.selectedSymptoms;
    
    // 计算每个方剂的匹配度
    const formulaMatches = [];
    
    Object.keys(formulas).forEach(formulaKey => {
        const formula = formulas[formulaKey];
        let matchCount = 0;
        
        formula.symptoms.forEach(symptom => {
            symptoms.forEach(inputSymptom => {
                if (inputSymptom.includes(symptom) || symptom.includes(inputSymptom)) {
                    matchCount++;
                }
            });
        });
        
        formulaMatches.push({
            key: formulaKey,
            formula: formula,
            matchCount: matchCount
        });
    });
    
    // 按匹配度排序
    formulaMatches.sort((a, b) => b.matchCount - a.matchCount);
    
    // 渲染证型
    formulaMatches.forEach((item, index) => {
        const patternDiv = document.createElement('div');
        patternDiv.className = 'pattern-item';
        patternDiv.setAttribute('data-formula-key', item.key);
        
        // 计算匹配百分比
        const matchPercent = Math.min(100, Math.round((item.matchCount / item.formula.symptoms.length) * 100));
        
        patternDiv.innerHTML = `
            <div class="pattern-header">
                <span class="pattern-name">${item.formula.name} - ${item.formula.pattern}</span>
                <span class="pattern-match-score">匹配度 ${matchPercent}%</span>
            </div>
            <div class="pattern-symptoms">
                ${item.formula.symptoms.map(s => `<span class="tag">${s}</span>`).join('')}
            </div>
            <div class="pattern-formula">点击查看详情 →</div>
        `;
        
        patternDiv.onclick = () => selectPattern(item.key, item.formula, channelId);
        
        patternsList.appendChild(patternDiv);
    });
}

// 选择证型
function selectPattern(formulaKey, formula, channelId) {
    DiagnosisState.selectedPattern = {
        key: formulaKey,
        formula: formula,
        channelId: channelId
    };
    
    // 更新选中状态
    document.querySelectorAll('.pattern-item').forEach(item => {
        item.classList.remove('selected');
    });
    
    const selectedItem = document.querySelector(`.pattern-item[data-formula-key="${formulaKey}"]`);
    if (selectedItem) {
        selectedItem.classList.add('selected');
    }
    
    // 显示方剂详情
    showFormulaDetail(formula, channelId);
    
    // 更新进度
    updateProgressStep(2, 'completed');
    updateProgressStep(3, 'active');
}

// 显示方剂详情
function showFormulaDetail(formula, channelId) {
    const placeholder = document.getElementById('formulaPlaceholder');
    const detail = document.getElementById('formulaDetail');
    
    if (placeholder) placeholder.style.display = 'none';
    if (detail) detail.style.display = 'block';
    
    // 填充方剂信息
    document.getElementById('formulaName').textContent = formula.name;
    document.getElementById('formulaPattern').textContent = formula.pattern;
    document.getElementById('formulaChannel').textContent = KnowledgeBase.sixChannels[channelId].name;
    document.getElementById('formulaComposition').textContent = formula.ingredients;
    document.getElementById('formulaEffects').textContent = formula.indications;
    document.getElementById('formulaNotes').textContent = formula.note || '请遵医嘱服用';
    
    // 显示症状列表
    const indicationsContent = document.getElementById('formulaIndications');
    if (indicationsContent) {
        indicationsContent.innerHTML = formula.symptoms
            .map(s => `<span class="indication-tag">${s}</span>`)
            .join('');
    }
    
    // 显示需要确认的问题
    renderQuestions(formula.questions);
}

// 渲染确认问题
function renderQuestions(questions) {
    const questionsSection = document.getElementById('formulaQuestionsSection');
    const questionsList = document.getElementById('formulaQuestions');
    
    if (!questionsSection || !questionsList) return;
    
    questionsList.innerHTML = '';
    
    questions.forEach((question, index) => {
        const questionItem = document.createElement('div');
        questionItem.className = 'question-item';
        questionItem.setAttribute('data-index', index);
        
        questionItem.innerHTML = `
            <span class="question-number">${index + 1}</span>
            <span class="question-text">${question}</span>
            <span class="question-status pending">待确认</span>
        `;
        
        // 点击确认
        questionItem.onclick = () => showConfirmModal(index, question);
        
        questionsList.appendChild(questionItem);
    });
}

// 显示确认弹窗
let currentQuestionIndex = 0;
let currentQuestion = '';

function showConfirmModal(index, question) {
    currentQuestionIndex = index;
    currentQuestion = question;
    
    const modal = document.getElementById('questionModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalQuestion = document.getElementById('modalQuestion');
    const modalOptions = document.getElementById('modalOptions');
    
    if (!modal) return;
    
    modalTitle.textContent = `确认症状 ${index + 1}`;
    modalQuestion.textContent = question;
    
    modalOptions.innerHTML = `
        <div class="modal-option" onclick="selectAnswer(true)">有 ✓</div>
        <div class="modal-option" onclick="selectAnswer(false)">无 ✗</div>
    `;
    
    modal.style.display = 'flex';
    
    // 重置选中状态
    document.querySelectorAll('.modal-option').forEach(opt => {
        opt.classList.remove('selected');
    });
}

let selectedAnswer = null;

function selectAnswer(isYes) {
    selectedAnswer = isYes;
    
    document.querySelectorAll('.modal-option').forEach(opt => {
        opt.classList.remove('selected');
    });
    
    event.target.classList.add('selected');
}

function confirmAnswer() {
    if (selectedAnswer === null) {
        alert('请选择是或否');
        return;
    }
    
    // 保存答案
    DiagnosisState.questionResults[currentQuestionIndex] = selectedAnswer;
    
    // 更新问题状态显示
    const questionItem = document.querySelector(`.question-item[data-index="${currentQuestionIndex}"]`);
    if (questionItem) {
        const statusElement = questionItem.querySelector('.question-status');
        if (statusElement) {
            statusElement.className = `question-status ${selectedAnswer ? 'confirmed' : 'negative'}`;
            statusElement.textContent = selectedAnswer ? '符合' : '不符合';
        }
    }
    
    // 关闭弹窗
    closeModal();
    
    // 检查是否所有问题都已确认
    checkAllQuestionsAnswered();
}

function closeModal() {
    const modal = document.getElementById('questionModal');
    if (modal) {
        modal.style.display = 'none';
    }
    selectedAnswer = null;
}

// 检查所有问题是否已确认
function checkAllQuestionsAnswered() {
    const questions = DiagnosisState.selectedPattern?.formula?.questions || [];
    const answeredCount = Object.keys(DiagnosisState.questionResults).length;
    
    if (answeredCount >= questions.length) {
        // 所有问题已确认，准备最终诊断
        calculateFinalDiagnosis();
    } else {
        // 自动显示下一个问题
        const nextUnanswered = questions.findIndex((_, i) => DiagnosisState.questionResults[i] === undefined);
        if (nextUnanswered >= 0) {
            setTimeout(() => {
                showConfirmModal(nextUnanswered, questions[nextUnanswered]);
            }, 500);
        }
    }
}

// 计算最终诊断
function calculateFinalDiagnosis() {
    // 统计回答
    const answers = Object.values(DiagnosisState.questionResults);
    const positiveCount = answers.filter(a => a).length;
    const negativeCount = answers.filter(a => !a).length;
    
    // 计算匹配度
    const questions = DiagnosisState.selectedPattern?.formula?.questions || [];
    const matchPercentage = Math.round((positiveCount / questions.length) * 100);
    
    DiagnosisState.selectedFormula = {
        ...DiagnosisState.selectedPattern,
        matchPercentage: matchPercentage,
        positiveAnswers: positiveCount,
        negativeAnswers: negativeCount
    };
    
    // 更新进度
    updateProgressStep(3, 'completed');
    
    // 显示最终诊断
    showFinalDiagnosis();
}

// 显示最终诊断
function showFinalDiagnosis() {
    const finalSection = document.getElementById('finalDiagnosis');
    const summary = document.getElementById('diagnosisSummary');
    
    if (!finalSection || !summary) return;
    
    finalSection.style.display = 'block';
    
    const formula = DiagnosisState.selectedFormula;
    const channel = KnowledgeBase.sixChannels[formula.channelId];
    
    summary.innerHTML = `
        <div class="diagnosis-item">
            <span class="diagnosis-label">六经辨证</span>
            <span class="diagnosis-value">${channel.name}</span>
        </div>
        <div class="diagnosis-item">
            <span class="diagnosis-label">证型</span>
            <span class="diagnosis-value">${formula.formula.pattern}</span>
        </div>
        <div class="diagnosis-item">
            <span class="diagnosis-label">推荐方剂</span>
            <span class="diagnosis-value">${formula.formula.name}</span>
        </div>
        <div class="diagnosis-item">
            <span class="diagnosis-label">方剂组成</span>
            <span class="diagnosis-value">${formula.formula.ingredients}</span>
        </div>
        <div class="diagnosis-item">
            <span class="diagnosis-label">功效</span>
            <span class="diagnosis-value">${formula.formula.indications}</span>
        </div>
        <div class="diagnosis-item">
            <span class="diagnosis-label">匹配度</span>
            <span class="diagnosis-value">${formula.matchPercentage}%（${formula.positiveAnswers}/${formula.formula.questions.length}项症状符合）</span>
        </div>
        <div class="diagnosis-item">
            <span class="diagnosis-label">倪师叮嘱</span>
            <span class="diagnosis-value" style="font-style: italic;">${formula.formula.note || '请遵医嘱服用'}</span>
        </div>
    `;
    
    // 滚动到底部
    finalSection.scrollIntoView({ behavior: 'smooth' });
}

// 确认方剂
function confirmFormula() {
    // 开始确认问题
    const questions = DiagnosisState.selectedPattern?.formula?.questions || [];
    
    if (questions.length > 0) {
        showConfirmModal(0, questions[0]);
    } else {
        calculateFinalDiagnosis();
    }
}

// 重置诊断
function resetDiagnosis() {
    // 重置状态
    DiagnosisState.currentStep = 0;
    DiagnosisState.selectedSymptoms = [];
    DiagnosisState.suspectedChannels = [];
    DiagnosisState.selectedChannel = null;
    DiagnosisState.selectedPattern = null;
    DiagnosisState.selectedFormula = null;
    DiagnosisState.questionResults = {};
    DiagnosisState.progressSteps = { 1: 'pending', 2: 'pending', 3: 'pending' };
    
    // 清空输入
    document.getElementById('mainSymptoms').value = '';
    
    // 隐藏结果
    document.getElementById('progressSection').style.display = 'none';
    document.getElementById('diagnosisDetail').style.display = 'none';
    document.getElementById('formulaPlaceholder').style.display = 'block';
    document.getElementById('formulaDetail').style.display = 'none';
    document.getElementById('finalDiagnosis').style.display = 'none';
    
    // 重置卡片状态
    document.querySelectorAll('.channel-card').forEach(card => {
        card.classList.remove('selected');
    });
    
    // 重置六经匹配显示
    initializeChannels();
    
    // 重置进度
    [1, 2, 3].forEach(step => {
        updateProgressStep(step, 'pending');
    });
    
    console.log('诊断已重置');
}

// 导出状态（用于调试）
function getDiagnosisState() {
    return DiagnosisState;
}