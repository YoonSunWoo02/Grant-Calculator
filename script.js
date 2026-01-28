function calculateBenefits() {
    const age = document.getElementById('age').value;
    const income = document.getElementById('income').value;
    const region = document.getElementById('region').value;
    
    const resultDiv = document.getElementById('result');
    const policyList = document.getElementById('policy-list');
    const totalAmount = document.getElementById('total-amount');

    if (!age || !income) {
        alert("정보를 모두 입력해 주세요!");
        return;
    }

    let totalBenefit = 0;
    let items = [];

    // 2026 청년 정책 데이터 로직 (예시)
    if (age >= 19 && age <= 34) {
        items.push({ name: "청년도약계좌", text: "정부 기여금 연 최대 48만원" });
        totalBenefit += 48;

        if (income <= 240) {
            items.push({ name: "청년 월세 지원", text: "매달 20만원 지원 (연 최대 240만원)" });
            totalBenefit += 240;
        }

        if (region === 'seoul') {
            items.push({ name: "서울 청년수당", text: "매달 50만원 지원 (최대 300만원)" });
            totalBenefit += 300;
        }
    }

    // 결과 출력
    policyList.innerHTML = items.map(item => `
        <li class="flex items-start gap-3">
            <span class="bg-blue-100 text-blue-600 rounded-full px-2 text-sm">✓</span>
            <div>
                <strong class="text-gray-800 block">${item.name}</strong>
                <span class="text-sm text-gray-500">${item.text}</span>
            </div>
        </li>
    `).join('');

    totalAmount.innerText = `연 최대 ${totalBenefit.toLocaleString()}만원+`;
    resultDiv.classList.remove('hidden');
    
    // 결과창으로 스크롤 이동
    resultDiv.scrollIntoView({ behavior: 'smooth' });
}