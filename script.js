// 달력 데이터 생성
function generateCalendarData(year, month) {
    const firstDay = new Date(year, month - 1, 1);
    const lastDay = new Date(year, month, 0);
    const daysInMonth = lastDay.getDate();
    const startDayOfWeek = firstDay.getDay();

    return {
        year,
        month,
        daysInMonth,
        startDayOfWeek,
        firstDay,
        lastDay
    };
}

// 달력 HTML 생성
function createCalendarHTML(calendarData, highlightDates = [], specialDates = []) {
    const { year, month, daysInMonth, startDayOfWeek } = calendarData;
    const dayNames = ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'];

    let html = '<div class="calendar-container"><table class="calendar">';

    // 헤더
    html += '<thead><tr>';
    dayNames.forEach((day, index) => {
        const className = index === 0 ? 'sunday' : index === 6 ? 'saturday' : '';
        html += `<th class="${className}">${day}</th>`;
    });
    html += '</tr></thead><tbody>';

    // 날짜
    let dayCounter = 1;
    let weekCount = Math.ceil((daysInMonth + startDayOfWeek) / 7);

    for (let week = 0; week < weekCount; week++) {
        html += '<tr>';
        for (let day = 0; day < 7; day++) {
            if ((week === 0 && day < startDayOfWeek) || dayCounter > daysInMonth) {
                html += '<td class="empty"></td>';
            } else {
                let className = '';
                if (day === 0) className += 'sunday ';
                if (day === 6) className += 'saturday ';
                if (highlightDates.includes(dayCounter)) className += 'highlight ';
                if (specialDates.includes(dayCounter)) className += 'special ';

                html += `<td class="${className}">${dayCounter}</td>`;
                dayCounter++;
            }
        }
        html += '</tr>';
    }

    html += '</tbody></table></div>';
    return html;
}

// 랜덤 숫자 생성
function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// 랜덤 연도 생성 (2020-2030)
function getRandomYear() {
    return randomInt(2020, 2030);
}

// 랜덤 월 생성 (1-12)
function getRandomMonth() {
    return randomInt(1, 12);
}

// 특정 요일이 한 달에 몇 번 있는지 계산
function countDayOfWeek(year, month, targetDayOfWeek) {
    const calendarData = generateCalendarData(year, month);
    let count = 0;

    for (let day = 1; day <= calendarData.daysInMonth; day++) {
        const date = new Date(year, month - 1, day);
        if (date.getDay() === targetDayOfWeek) {
            count++;
        }
    }

    return count;
}

// 문제 생성기
function generateProblems(studentName) {
    const year = getRandomYear(); // 랜덤 연도 생성
    const month = getRandomMonth(); // 랜덤 월 생성
    const calendarData = generateCalendarData(year, month);
    const problems = [];
    const dayNames = ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'];

    // 문제 1: 단위 변환
    const weeks = randomInt(2, 5);
    const yearsConvert = randomInt(2, 4);
    problems.push({
        number: 1,
        content: `
            <p>□ 안에 알맞은 수를 써 보세요.</p>
            <div style="margin-top: 10px;">
                <p>(1) ${weeks}주일 = <span class="blank-line" style="min-width: 70px;"></span>일</p>
                <p style="margin-top: 8px;">(2) ${yearsConvert}년 = <span class="blank-line" style="min-width: 70px;"></span>개월</p>
            </div>
        `
    });

    // 문제 2-3: 달력 보고 답하기
    const highlightDay = randomInt(1, 7);
    const specialDay = randomInt(8, 14);

    const calendarHTML = createCalendarHTML(calendarData, [highlightDay], [specialDay]);
    const holidays = [
        { name: '한글날', altName: '개천절' },
        { name: '어린이날', altName: '어버이날' },
        { name: '광복절', altName: '삼일절' }
    ];
    const holiday = holidays[randomInt(0, holidays.length - 1)];
    const calendarNote = `<p class="calendar-note">${highlightDay} ${holiday.name} / ${specialDay} ${holiday.altName}</p>`;

    problems.push({
        number: 2,
        content: `
            <p>[2~4] 아래의 ${month}월 달력을 보고 물음에 답하세요.</p>
            ${calendarHTML}
            ${calendarNote}
        `,
        isGroup: true
    });

    // 문제 2: 위의 달력을 완성해 보세요
    problems.push({
        number: 2,
        content: `<p>위의 달력을 완성해 보세요.</p>`
    });

    // 문제 3: 생일 찾기
    problems.push({
        number: 3,
        content: `
            <p>달력을 보고 지호와 재은이의 생일을 써 보세요.</p>
            <div class="answer-box" style="margin-top: 10px;">
                <p>지호: 내 생일은 ${holiday.name} 1주일 후인 <span class="blank-line" style="min-width: 60px;"></span>월 <span class="blank-line" style="min-width: 60px;"></span>일이야.</p>
                <p style="margin-top: 8px;">재은: 내 생일은 ${month}월의 마지막 날인 <span class="blank-line" style="min-width: 60px;"></span>월 <span class="blank-line" style="min-width: 60px;"></span>일이야.</p>
            </div>
        `
    });

    // 문제 4: 특정 요일 세기
    const countDayOfWeekNum = randomInt(0, 6);
    const countDayName = dayNames[countDayOfWeekNum];

    problems.push({
        number: 4,
        content: `
            <p>${countDayName}은 모두 몇 번 있나요?</p>
            <div class="answer-box">
                <span class="answer-label">답</span>
                <span class="blank-line" style="min-width: 100px;"></span>번
            </div>
        `
    });

    // 문제 5: 기간 계산 (한 달 내)
    const startDate1 = randomInt(10, 19);
    const endDate1 = randomInt(startDate1 + 5, Math.min(startDate1 + 12, calendarData.daysInMonth));
    const startDayName1 = dayNames[new Date(year, month - 1, startDate1).getDay()];
    const endDayName1 = dayNames[new Date(year, month - 1, endDate1).getDay()];

    problems.push({
        number: 5,
        content: `
            <p>사랑이는 ${month}월 ${startDate1}일(${startDayName1})부터 ${month}월 ${endDate1}일(${endDayName1})까지 가족 여행을 가기로 했습니다. 가족 여행을 하는 기간은 모두 며칠인가요?</p>
            <div class="answer-box">
                <span class="answer-label">답</span>
                <span class="blank-line" style="min-width: 100px;"></span>일
            </div>
        `
    });

    // 문제 6: 기간 계산 (다음 달까지)
    const nextMonth = month === 12 ? 1 : month + 1;
    const nextYear = month === 12 ? year + 1 : year;
    const startDate2 = randomInt(19, calendarData.daysInMonth - 5);
    const endDate2 = randomInt(3, 10);
    const startDayName2 = dayNames[new Date(year, month - 1, startDate2).getDay()];
    const endDayName2 = dayNames[new Date(nextYear, nextMonth - 1, endDate2).getDay()];

    problems.push({
        number: 6,
        content: `
            <p>민지는 ${month}월 ${startDate2}일(${startDayName2})부터 ${nextMonth}월 ${endDate2}일(${endDayName2})까지 독서 모임에 참여합니다. 독서 모임 기간은 모두 며칠인가요?</p>
            <div class="answer-box">
                <span class="answer-label">답</span>
                <span class="blank-line" style="min-width: 100px;"></span>일
            </div>
        `
    });

    // 문제 7: 날짜 계산 (며칠 후)
    const baseDate = randomInt(5, 15);
    const daysAfter = randomInt(10, 20);

    problems.push({
        number: 7,
        content: `
            <p>${month}월 ${baseDate}일로부터 ${daysAfter}일 후는 며칠인가요?</p>
            <div class="answer-box">
                <span class="answer-label">답</span>
                <span class="blank-line" style="min-width: 50px;"></span>월 <span class="blank-line" style="min-width: 50px;"></span>일
            </div>
        `
    });

    // 문제 8: 날짜 계산 (며칠 전)
    const baseDate2 = randomInt(20, calendarData.daysInMonth - 3);
    const daysBefore = randomInt(15, 25);

    problems.push({
        number: 8,
        content: `
            <p>${month}월 ${baseDate2}일로부터 ${daysBefore}일 전은 며칠인가요?</p>
            <div class="answer-box">
                <span class="answer-label">답</span>
                <span class="blank-line" style="min-width: 50px;"></span>월 <span class="blank-line" style="min-width: 50px;"></span>일
            </div>
        `
    });

    return { problems, year, month, studentName };
}

// 학습지 렌더링
function renderWorksheet(data) {
    const { problems, year, month, studentName } = data;
    const worksheet = document.getElementById('worksheet');

    const today = new Date();
    const dateStr = `${today.getFullYear()}년 ${today.getMonth() + 1}월 ${today.getDate()}일`;

    let html = `
        <div class="worksheet-header">
            <h2 class="worksheet-title">달력 학습지</h2>
            <div class="worksheet-info">
                <span>${dateStr}</span>
                <span>${studentName ? studentName + ' 학생' : '_______________'}</span>
            </div>
        </div>
    `;

    let problemNumber = 1;
    problems.forEach(problem => {
        if (problem.isGroup) {
            html += `
                <div class="problem">
                    <div class="problem-content">
                        ${problem.content}
                    </div>
                </div>
            `;
        } else {
            html += `
                <div class="problem">
                    <div class="problem-number">${problemNumber}. </div>
                    <div class="problem-content">
                        ${problem.content}
                    </div>
                </div>
            `;
            problemNumber++;
        }
    });

    worksheet.innerHTML = html;
}

// 이벤트 리스너
document.getElementById('generateBtn').addEventListener('click', () => {
    const studentName = document.getElementById('studentName').value;

    const data = generateProblems(studentName);
    renderWorksheet(data);
});

document.getElementById('printBtn').addEventListener('click', () => {
    window.print();
});

// 초기 문제 생성
window.addEventListener('load', () => {
    const studentName = document.getElementById('studentName').value;

    const data = generateProblems(studentName);
    renderWorksheet(data);
});
