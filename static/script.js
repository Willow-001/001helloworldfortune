const REPORT_TYPES = {
    career: "Career",
    love: "Love",
    life: "Life trajectory",
    personality: "Personality",
    wuxing: "Five elements / Wu Xing",
    wealth: "Wealth",
    study: "Study / PhD luck",
};

const HEAVENLY_STEMS = [
    { name: "甲", element: "木", yinYang: "阳" },
    { name: "乙", element: "木", yinYang: "阴" },
    { name: "丙", element: "火", yinYang: "阳" },
    { name: "丁", element: "火", yinYang: "阴" },
    { name: "戊", element: "土", yinYang: "阳" },
    { name: "己", element: "土", yinYang: "阴" },
    { name: "庚", element: "金", yinYang: "阳" },
    { name: "辛", element: "金", yinYang: "阴" },
    { name: "壬", element: "水", yinYang: "阳" },
    { name: "癸", element: "水", yinYang: "阴" },
];

const EARTHLY_BRANCHES = [
    { name: "子", animal: "鼠", element: "水", yinYang: "阳" },
    { name: "丑", animal: "牛", element: "土", yinYang: "阴" },
    { name: "寅", animal: "虎", element: "木", yinYang: "阳" },
    { name: "卯", animal: "兔", element: "木", yinYang: "阴" },
    { name: "辰", animal: "龙", element: "土", yinYang: "阳" },
    { name: "巳", animal: "蛇", element: "火", yinYang: "阴" },
    { name: "午", animal: "马", element: "火", yinYang: "阳" },
    { name: "未", animal: "羊", element: "土", yinYang: "阴" },
    { name: "申", animal: "猴", element: "金", yinYang: "阳" },
    { name: "酉", animal: "鸡", element: "金", yinYang: "阴" },
    { name: "戌", animal: "狗", element: "土", yinYang: "阳" },
    { name: "亥", animal: "猪", element: "水", yinYang: "阴" },
];

const ELEMENTS = ["木", "火", "土", "金", "水"];
const ELEMENT_NAMES = {
    木: "Wood",
    火: "Fire",
    土: "Earth",
    金: "Metal",
    水: "Water",
};

const SEASONAL_TENDENCIES = {
    1: ["冬末", "水", "土"],
    2: ["初春", "木", "火"],
    3: ["仲春", "木", "火"],
    4: ["春末", "土", "木"],
    5: ["初夏", "火", "土"],
    6: ["仲夏", "火", "土"],
    7: ["夏末", "土", "金"],
    8: ["初秋", "金", "水"],
    9: ["仲秋", "金", "水"],
    10: ["秋末", "土", "金"],
    11: ["初冬", "水", "木"],
    12: ["仲冬", "水", "木"],
};

function safeInt(value, fallback = 0) {
    const parsed = Number.parseInt(value, 10);
    return Number.isNaN(parsed) ? fallback : parsed;
}

function getYearPillar(year) {
    return {
        stem: HEAVENLY_STEMS[((year - 4) % 10 + 10) % 10],
        branch: EARTHLY_BRANCHES[((year - 4) % 12 + 12) % 12],
    };
}

function getHourBranch(hour) {
    return EARTHLY_BRANCHES[Math.floor((hour + 1) / 2) % 12];
}

function getHourStem(year, month, day, hour) {
    return HEAVENLY_STEMS[(year + month + day + hour) % 10];
}

function getBalanceText(yinCount, yangCount) {
    if (yangCount > yinCount) {
        return "阳气略显，倾向于主动表达、快速决策，但也需要留意节奏与耐心";
    }

    if (yinCount > yangCount) {
        return "阴气略显，倾向于观察、沉淀与细腻判断，但也需要适度增加行动感";
    }

    return "阴阳较为均衡，倾向于在理性判断与实际行动之间寻找平衡";
}

function buildElementCounts(...items) {
    const counts = Object.fromEntries(ELEMENTS.map((element) => [element, 0]));
    items.forEach((item) => {
        counts[item] += 1;
    });
    return counts;
}

function pickElement(counts, picker) {
    return Object.entries(counts).sort((a, b) => picker(a[1], b[1]))[0][0];
}

function getBirthProfile(data) {
    const year = safeInt(data.birth_year);
    const month = safeInt(data.birth_month);
    const day = safeInt(data.birth_day);
    const hour = safeInt(data.birth_hour);
    const yearPillar = getYearPillar(year);
    const hourStem = getHourStem(year, month, day, hour);
    const hourBranch = getHourBranch(hour);
    const [seasonName, seasonElement, supportiveElement] = SEASONAL_TENDENCIES[month] || SEASONAL_TENDENCIES[1];
    const dayElement = ELEMENTS[(year + month + day) % ELEMENTS.length];
    const elementCounts = buildElementCounts(
        yearPillar.stem.element,
        yearPillar.branch.element,
        hourStem.element,
        hourBranch.element,
        seasonElement,
        dayElement
    );
    const strongestElement = pickElement(elementCounts, (a, b) => b - a);
    const softElement = pickElement(elementCounts, (a, b) => a - b);
    const pillars = [yearPillar.stem, yearPillar.branch, hourStem, hourBranch];
    const yinCount = pillars.filter((item) => item.yinYang === "阴").length;
    const yangCount = 4 - yinCount;
    const luckyNumber = (year + month * 3 + day + hour) % 9 + 1;

    return {
        name: data.name?.trim() || "Mystery Star",
        gender: data.gender?.trim() || "Optional",
        birthYear: year,
        birthMonth: month,
        birthDay: day,
        birthHour: hour,
        birthplace: data.birthplace?.trim() || "Somewhere under the sky",
        element: strongestElement,
        elementEn: ELEMENT_NAMES[strongestElement],
        softElement,
        yearPillar: `${yearPillar.stem.name}${yearPillar.branch.name}`,
        hourPillar: `${hourStem.name}${hourBranch.name}`,
        hourBranch,
        seasonName,
        supportiveElement,
        yinCount,
        yangCount,
        luckyNumber,
        balanceText: getBalanceText(yinCount, yangCount),
    };
}

function getLifePhase(profile) {
    const phases = [
        ["早年积累、中年发力", "你更容易在经验逐渐成形之后打开局面"],
        ["先试探后稳定", "你的人生节奏常见于先多方尝试，再逐渐收束方向"],
        ["阶段转换明显", "你在关键节点容易遇到环境变化，也容易借变化重新定位"],
        ["后劲较足", "你适合通过长期训练形成优势，不太适合只看短期结果"],
    ];
    const index = (profile.birthYear + profile.birthMonth + profile.birthDay + profile.birthHour) % phases.length;
    return phases[index];
}

function getForecastWindow(profile) {
    const currentYear = new Date().getFullYear();
    const windows = [
        `${currentYear} 至 ${currentYear + 1} 年`,
        `${currentYear + 1} 至 ${currentYear + 2} 年`,
        "未来三年",
    ];
    return windows[(profile.birthYear + profile.birthHour + profile.luckyNumber) % windows.length];
}

function makeBasis(profile, focus) {
    return `命理依据（简短）：以年柱 ${profile.yearPillar}、时柱 ${profile.hourPillar} 和${profile.seasonName}月令作简化参考；五行只作为背景，用来观察${focus}。`;
}

function generateFortune(sectionKey, profile) {
    const [lifePhase, phaseExplanation] = getLifePhase(profile);
    const forecastWindow = getForecastWindow(profile);
    const name = profile.name;
    const fortunes = {
        career: {
            summary: `核心判断：从命盘结构看，${name} 的事业不是靠一时冲刺取胜，而是更容易在专业能力、责任边界和稳定口碑中逐步抬升。`,
            basis: makeBasis(profile, "事业发展节奏、外部机会与后期执行力"),
            realWorld: `未来趋势：${forecastWindow} 可能更适合主动争取清晰项目、职位职责或长期合作机会。需要注意的是，若环境变化较快，你反而要先定标准，再谈速度。`,
            advice: "行动建议：适合把精力放在可积累的技能、证书、作品或管理经验上。遇到新机会时，优先判断它是否能扩大你的专业可信度，而不是只看短期回报。",
        },
        love: {
            summary: "核心判断：感情关系模式倾向于先观察、后投入；一旦确认安全感和价值观，关系会更容易走向稳定。",
            basis: makeBasis(profile, "情感表达方式、亲密关系中的主动与保留"),
            realWorld: `未来趋势：未来一段时间可能更适合建立稳定沟通，而不是被短暂热度带着走。${profile.balanceText}，这会让你在关系里既重视回应，也重视分寸。`,
            advice: "行动建议：适合主动表达真实需求，同时观察对方是否能持续兑现承诺。需要注意的是，不要把冷静误解为疏离，也不要把强烈情绪误判为长期适配。",
        },
        life: {
            summary: `核心判断：整体来看，你的人生节奏呈现“${lifePhase}”的倾向，${phaseExplanation}。`,
            basis: makeBasis(profile, "人生阶段变化、关键节点与后劲"),
            realWorld: `未来趋势：${forecastWindow} 容易出现重新排序目标的信号，可能是工作重心、居住环境、人际圈或学习方向的调整。变化未必剧烈，但会影响你对未来的判断。`,
            advice: "行动建议：适合保留弹性计划，把大目标拆成季度或半年节点。需要注意的是，真正重要的变化往往不是突然发生，而是在你连续做出几个小选择后形成。",
        },
        personality: {
            summary: "核心判断：你的核心性格倾向是外在保持理性，内在有较强判断标准；对真正重要的事，会表现出持续而不轻易妥协的一面。",
            basis: makeBasis(profile, "天干外显气质、地支内在反应与阴阳平衡"),
            realWorld: `未来趋势：未来一段时间，你可能更容易意识到自己适合什么、不适合什么。时支落在${profile.hourBranch.name}，暗示后期判断力会随经验增加而更稳定。`,
            advice: "行动建议：适合把敏感度用于识别机会和风险，而不是反复内耗。面对复杂选择时，先写出底线、优先级和可放弃项，会更快看清方向。",
        },
        wuxing: {
            summary: `核心判断：五行只作背景参考，当前结构显示你较容易依靠${profile.element}所代表的气质形成优势，同时需要补足${profile.softElement}所象征的弹性。`,
            basis: makeBasis(profile, "个人能量偏向与生活节奏的调和点"),
            realWorld: "未来趋势：未来一段时间，生活质量的提升不一定来自更用力，而可能来自更会分配精力。越是任务密集，越需要给自己留出恢复和整理的空间。",
            advice: `行动建议：不必过度追求五行细节，适合把它理解为生活提醒：发挥已有优势，同时用规律作息、稳定运动或清晰计划来补足${profile.softElement}对应的不足。`,
        },
        wealth: {
            summary: "核心判断：财运倾向于通过能力变现、资源整合和长期规划积累，不适合把希望完全放在短线机会或情绪消费上。",
            basis: makeBasis(profile, "资源管理、机会承接力与风险边界"),
            realWorld: `未来趋势：${forecastWindow} 可能出现新的收入尝试、合作机会或支出压力。需要注意的是，机会和成本可能同时出现，越要提前算清投入产出。`,
            advice: "行动建议：适合主动争取能提升身价的方向，例如技能升级、作品沉淀、稳定副业或更清晰的谈判条件。大额决定建议延迟一天再确认，避免被短期情绪推着走。",
        },
        study: {
            summary: "核心判断：学习与深造运偏向长期型，适合做需要持续阅读、结构化表达和独立判断的方向。",
            basis: makeBasis(profile, "学习吸收力、长期专注度与后期发展潜力"),
            realWorld: `未来趋势：未来一段时间可能更适合准备考试、申请、论文、研究计划或专业转型。时支为${profile.hourBranch.name}，说明越到后期，越需要稳定环境来释放专注力。`,
            advice: "行动建议：适合建立固定阅读和输出节奏。若考虑 PhD 或长期研究，不要只看热情，也要评估导师、资源、时间成本和心理耐受度。",
        },
    };

    return fortunes[sectionKey];
}

function renderReportPicker() {
    const picker = document.querySelector("#reportPicker");
    if (!picker) return;

    picker.innerHTML = Object.entries(REPORT_TYPES)
        .map(([key, label], index) => `
            <label class="check-card">
                <input type="checkbox" name="report_types" value="${key}" ${index === 0 ? "checked" : ""}>
                <span>${label}</span>
            </label>
        `)
        .join("");
}

function handleFormSubmit() {
    const form = document.querySelector("#fortuneForm");
    const formNote = document.querySelector("#formNote");
    if (!form) return;

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        const formData = new FormData(form);
        const selectedReports = formData.getAll("report_types");

        if (selectedReports.length === 0) {
            formNote.textContent = "Please choose at least one report section before generating your report.";
            formNote.classList.add("warning");
            return;
        }

        const payload = {
            name: formData.get("name"),
            gender: formData.get("gender"),
            birth_year: formData.get("birth_year"),
            birth_month: formData.get("birth_month"),
            birth_day: formData.get("birth_day"),
            birth_hour: formData.get("birth_hour"),
            birthplace: formData.get("birthplace"),
            report_types: selectedReports,
        };

        sessionStorage.setItem("aiFortuneMasterForm", JSON.stringify(payload));
        window.location.href = "results.html";
    });
}

function createSummaryItem(label, value) {
    return `
        <div>
            <span>${label}</span>
            <strong>${value}</strong>
        </div>
    `;
}

function renderResultsPage() {
    const summaryBand = document.querySelector("#summaryBand");
    const fortuneList = document.querySelector("#fortuneList");
    const resultTitle = document.querySelector("#resultTitle");
    if (!summaryBand || !fortuneList || !resultTitle) return;

    const saved = sessionStorage.getItem("aiFortuneMasterForm");
    if (!saved) {
        summaryBand.innerHTML = "";
        fortuneList.innerHTML = `
            <div class="empty-state">
                No birth information found. Please return to the form and generate a new report.
            </div>
        `;
        return;
    }

    const data = JSON.parse(saved);
    const profile = getBirthProfile(data);
    const selectedReports = data.report_types || [];
    const birthDate = `${profile.birthYear}-${String(profile.birthMonth).padStart(2, "0")}-${String(profile.birthDay).padStart(2, "0")}`;

    resultTitle.textContent = `${profile.name}'s Fortune`;
    summaryBand.innerHTML = [
        createSummaryItem("Name", profile.name),
        createSummaryItem("Gender", profile.gender),
        createSummaryItem("Birth date", birthDate),
        createSummaryItem("Birth hour", `${String(profile.birthHour).padStart(2, "0")}:00`),
        createSummaryItem("Birthplace", profile.birthplace),
        createSummaryItem("Cosmic hints", `${profile.yearPillar} / ${profile.hourPillar} / ${profile.elementEn}`),
    ].join("");

    fortuneList.innerHTML = selectedReports
        .filter((key) => REPORT_TYPES[key])
        .map((key) => {
            const fortune = generateFortune(key, profile);
            return `
                <article class="fortune-card">
                    <h2>${REPORT_TYPES[key]}</h2>
                    <div class="fortune-detail">
                        <p>${fortune.summary}</p>
                        <p>${fortune.basis}</p>
                        <p>${fortune.realWorld}</p>
                        <p>${fortune.advice}</p>
                    </div>
                </article>
            `;
        })
        .join("");
}

renderReportPicker();
handleFormSubmit();
renderResultsPage();
