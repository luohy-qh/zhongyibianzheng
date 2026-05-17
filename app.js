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
    // 先从药方中提取所有症状并构建症状分类
    buildSymptomCategoriesFromFormulas();
    
    initializeApp();
});

// 从所有药方中提取症状并构建分类系统
function buildSymptomCategoriesFromFormulas() {
    // 收集所有药方的症状，并按症状性质和身体部位分类
    const allSymptoms = {
        '发热恶寒类': new Set(),
        '头颈症状': new Set(),
        '胸胁症状': new Set(),
        '心腹症状': new Set(),
        '四肢症状': new Set(),
        '二便症状': new Set(),
        '精神症状': new Set(),
        '舌脉症状': new Set()
    };
    
    // 定义症状关键词分类规则
    const categoryKeywords = {
        '发热恶寒类': ['发热', '恶寒', '恶风', '有汗', '无汗', '潮热', '蒸蒸', '往来寒热', '发热恶寒', '微热', '大汗', '汗出', '但头汗出', '手足汗出', '自汗', '盗汗', '大汗出', '时时汗出'],
        '头颈症状': ['头痛', '头晕', '项背', '项强', '颈项', '目眩', '头重', '头摇', '眉棱', '巅顶', '头项', '面赤', '面色', '口苦', '口干', '咽干', '咽痛', '口燥', '口中', '目赤', '鼻鸣', '鼻煽', '耳鸣', '耳聋', '齿痛', '咽痒'],
        '胸胁症状': ['胸闷', '胸痛', '胸满', '胸胁', '胁下', '胁痛', '心悸', '怔忡', '心慌', '心痛', '心烦', '心懊憹', '气上冲', '气喘', '咳嗽', '咳逆', '咳唾', '痰', '喘', '短气', '喉中', '喘息'],
        '心腹症状': ['心下', '胃中', '腹满', '腹痛', '腹胀', '腹中', '腹大', '呕', '吐', '干呕', '呕吐', '噫气', '食', '能食', '不能食', '饥', '食欲', '恶心', '呃逆', '消化'],
        '四肢症状': ['身痛', '身重', '身肿', '身黄', '骨节', '腰痛', '四肢', '手足', '腿软', '膝胫', '痿软', '瘫痪', '身尽重', '不可转侧', '身体', '肌肤', '振振', '四肢拘急', '四肢疼痛'],
        '二便症状': ['小便', '大便', '便秘', '下利', '下利清谷', '不大便', '小便不利', '小便数', '小便难', '水样便', '脓血', '热利', '寒利', '遗尿', '失禁', '里急后重'],
        '精神症状': ['烦躁', '谵语', '但欲寐', '嗜睡', '失眠', '不得眠', '不得卧', '惊悸', '恐惧', '健忘', '恍惚', '神志', '郑声', '独语', '其人如狂', '其人发狂', '昏厥', '躁烦', '烦惊'],
        '舌脉症状': ['脉浮', '脉沉', '脉紧', '脉数', '脉迟', '脉滑', '脉涩', '脉弦', '脉细', '脉弱', '脉微', '脉洪', '脉实', '脉虚', '脉缓', '脉弦', '舌尖', '舌苔', '舌质', '舌红', '舌淡']
    };
    
    // 遍历所有六经药方
    Object.entries(KnowledgeBase.sixChannels).forEach(([channelKey, channel]) => {
        if (channel.formulas) {
            Object.values(channel.formulas).forEach(formula => {
                if (formula.symptoms) {
                    formula.symptoms.forEach(symptom => {
                        // 根据关键词分类
                        let categorized = false;
                        for (const [category, keywords] of Object.entries(categoryKeywords)) {
                            if (keywords.some(keyword => symptom.includes(keyword) || keyword.includes(symptom))) {
                                allSymptoms[category].add(symptom);
                                categorized = true;
                                break;
                            }
                        }
                        // 未分类的归入其他
                        if (!categorized) {
                            allSymptoms['精神症状'].add(symptom);
                        }
                    });
                }
            });
        }
    });
    
    // 构建KnowledgeBase.symptomCategories
    KnowledgeBase.symptomCategories = Object.entries(allSymptoms)
        .filter(([category, symptomsSet]) => symptomsSet.size > 0)
        .map(([category, symptomsSet]) => ({
            category,
            items: Array.from(symptomsSet)
        }));
    
    console.log('症状分类系统已从药方中动态构建');
    console.log('共', KnowledgeBase.symptomCategories.length, '个分类');
    KnowledgeBase.symptomCategories.forEach(cat => {
        console.log(cat.category + ': ' + cat.items.length + ' 个症状');
    });
}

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
        titleElement.textContent = `${channel.name} - ${channel.description}`;
    }
    
    // 显示证型列表
    const patternsList = document.getElementById('patternsList');
    if (!patternsList) return;
    
    patternsList.innerHTML = '';
    
    // 获取所有六经的所有方剂
    const allFormulas = [];
    const symptoms = DiagnosisState.selectedSymptoms;
    
    console.log('开始辨证，用户输入症状:', symptoms);
    
    // 遍历所有六经收集方剂
    Object.keys(KnowledgeBase.sixChannels).forEach(chId => {
        const ch = KnowledgeBase.sixChannels[chId];
        if (ch.formulas) {
            Object.keys(ch.formulas).forEach(formulaKey => {
                const formula = ch.formulas[formulaKey];
                let matchCount = 0;
                let matchedSymptoms = new Set();
                
                // 计算与用户输入症状的匹配
                // 遍历用户输入的每个症状
                symptoms.forEach(inputSymptom => {
                    // 检查是否与药方的任何症状匹配
                    formula.symptoms.forEach(formulaSymptom => {
                        if (inputSymptom.includes(formulaSymptom) || formulaSymptom.includes(inputSymptom)) {
                            if (!matchedSymptoms.has(formulaSymptom)) {
                                matchCount++;
                                matchedSymptoms.add(formulaSymptom);
                            }
                        }
                    });
                });
                
                console.log(`方剂: ${formula.name}, 匹配数: ${matchCount}, 匹配症状:`, Array.from(matchedSymptoms));
                
                // 只添加有匹配的方剂
                if (matchCount > 0) {
                    allFormulas.push({
                        key: formulaKey,
                        formula: formula,
                        channelId: chId,
                        channelName: ch.name,
                        matchCount: matchCount,
                        matchedSymptoms: Array.from(matchedSymptoms)
                    });
                }
            });
        }
    });
    
    console.log('所有匹配的方剂（排序前）:', allFormulas.map(f => `${f.formula.name}: ${f.matchCount}`));
    
    // 按匹配度排序（从高到低）
    allFormulas.sort((a, b) => {
        // 首先按匹配数量降序
        if (b.matchCount !== a.matchCount) {
            return b.matchCount - a.matchCount;
        }
        // 如果匹配数量相同，按匹配百分比降序
        const aPercent = (a.matchCount / a.formula.symptoms.length) * 100;
        const bPercent = (b.matchCount / b.formula.symptoms.length) * 100;
        return bPercent - aPercent;
    });
    
    console.log('排序后的方剂:', allFormulas.map(f => `${f.formula.name}: ${f.matchCount}`));
    
    // 渲染证型
    allFormulas.forEach((item, index) => {
        const patternDiv = document.createElement('div');
        patternDiv.className = 'pattern-item';
        patternDiv.setAttribute('data-formula-key', item.key);
        patternDiv.setAttribute('data-channel', item.channelId);
        
        // 计算匹配百分比（基于方剂总症状数）
        const matchPercent = Math.min(100, Math.round((item.matchCount / item.formula.symptoms.length) * 100));
        
        // 标记匹配的项
        const matchedTags = item.matchedSymptoms.map(s => `<span class="tag matched">${s}</span>`).join('');
        const otherTags = item.formula.symptoms
            .filter(s => !item.matchedSymptoms.includes(s))
            .map(s => `<span class="tag">${s}</span>`)
            .join('');
        
        patternDiv.innerHTML = `
            <div class="pattern-header">
                <span class="pattern-name">${item.formula.name}</span>
                <span class="pattern-channel-badge">${item.channelName}</span>
                <span class="pattern-match-score">匹配 ${item.matchCount} 项 (${matchPercent}%)</span>
            </div>
            <div class="pattern-description">${item.formula.pattern}</div>
            <div class="pattern-symptoms">
                ${matchedTags}${otherTags}
            </div>
            <div class="pattern-formula">点击查看详情 →</div>
        `;
        
        patternDiv.onclick = () => selectPattern(item.key, item.formula, item.channelId);
        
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

// 完整症状选择功能
let selectedSymptomsList = [];

// 显示完整症状列表模态框
function showAllSymptomsModal() {
    const modal = document.getElementById('symptomsModal');
    const categoryList = document.getElementById('symptomsCategoryList');

    if (!modal || !categoryList) return;

    // 获取当前输入的症状
    const currentInput = document.getElementById('mainSymptoms').value;
    selectedSymptomsList = currentInput ? currentInput.split(/[,，、]/).map(s => s.trim()).filter(s => s.length > 0) : [];

    // 渲染症状分类列表
    renderSymptomsCategoryList();

    // 更新已选数量
    updateSelectedCount();

    // 显示模态框
    modal.style.display = 'flex';
}

// 渲染症状分类列表
function renderSymptomsCategoryList() {
    const categoryList = document.getElementById('symptomsCategoryList');
    if (!categoryList || !KnowledgeBase.symptomCategories) return;

    categoryList.innerHTML = '';

    KnowledgeBase.symptomCategories.forEach((category, categoryIndex) => {
        const categoryDiv = document.createElement('div');
        categoryDiv.className = 'symptom-category';
        categoryDiv.setAttribute('data-category', category.category);

        const categoryHTML = `
            <div class="symptom-category-header">
                <span class="symptom-category-title">${category.category}</span>
                <button class="symptom-category-toggle" onclick="toggleCategorySymptom('${category.category}')">
                    全选
                </button>
            </div>
            <div class="symptom-items">
                ${category.items.map((symptom, symptomIndex) => {
                    const isSelected = selectedSymptomsList.includes(symptom);
                    return `
                        <div class="symptom-checkbox-item ${isSelected ? 'selected' : ''}"
                             data-symptom="${symptom}"
                             data-category="${category.category}"
                             onclick="toggleSymptomSelection('${symptom}', this)">
                            <div class="checkbox"></div>
                            <span class="symptom-label">${symptom}</span>
                        </div>
                    `;
                }).join('')}
            </div>
        `;

        categoryDiv.innerHTML = categoryHTML;
        categoryList.appendChild(categoryDiv);
    });
}

// 切换单个症状选择状态
function toggleSymptomSelection(symptom, element) {
    const index = selectedSymptomsList.indexOf(symptom);

    if (index > -1) {
        // 取消选择
        selectedSymptomsList.splice(index, 1);
        element.classList.remove('selected');
    } else {
        // 添加选择
        selectedSymptomsList.push(symptom);
        element.classList.add('selected');
    }

    updateSelectedCount();
}

// 更新已选症状数量
function updateSelectedCount() {
    const countElement = document.getElementById('selectedSymptomCount');
    if (countElement) {
        countElement.textContent = selectedSymptomsList.length;
    }
}

// 全选/取消全选某分类的症状
function toggleCategorySymptom(categoryName) {
    const category = KnowledgeBase.symptomCategories.find(c => c.category === categoryName);
    if (!category) return;

    // 检查是否该分类症状已全部选中
    const allSelected = category.items.every(item => selectedSymptomsList.includes(item));

    if (allSelected) {
        // 取消全选
        category.items.forEach(item => {
            const index = selectedSymptomsList.indexOf(item);
            if (index > -1) {
                selectedSymptomsList.splice(index, 1);
            }
            const element = document.querySelector(`.symptom-checkbox-item[data-symptom="${item}"]`);
            if (element) {
                element.classList.remove('selected');
            }
        });
    } else {
        // 全选
        category.items.forEach(item => {
            if (!selectedSymptomsList.includes(item)) {
                selectedSymptomsList.push(item);
            }
            const element = document.querySelector(`.symptom-checkbox-item[data-symptom="${item}"]`);
            if (element) {
                element.classList.add('selected');
            }
        });
    }

    updateSelectedCount();
}

// 清空所有选择
function clearSelectedSymptoms() {
    selectedSymptomsList = [];

    // 更新所有元素状态
    document.querySelectorAll('.symptom-checkbox-item').forEach(element => {
        element.classList.remove('selected');
    });

    updateSelectedCount();
}

// 确认选择的症状
function confirmSelectedSymptoms() {
    const input = document.getElementById('mainSymptoms');
    if (input && selectedSymptomsList.length > 0) {
        input.value = selectedSymptomsList.join('、');
    }

    closeSymptomsModal();
}

// 关闭症状选择模态框
function closeSymptomsModal() {
    const modal = document.getElementById('symptomsModal');
    if (modal) {
        modal.style.display = 'none';
    }
}