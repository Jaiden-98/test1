const { createApp, ref, computed } = Vue;

createApp({
    setup() {
        // 1. 상태 변수 (title 변수를 추가하여 에러 원천 차단)
        const step = ref('main'); 
        const title = ref('교육용 시뮬레이터'); 
        const foundCount = ref(0);
        const activeQuiz = ref(null);

        // 2. 정답 데이터
const targets = ref([
    { 
        id: 1, x: 31.4, y: 33.0, w: 8, h: 8, 
        question: "금식 환자에게 식사가 제공되어 있습니다. 어떻게 할까요?", 
        options: ["그냥 둔다", "즉시 식이를 회수하고 교육한다"], answer: 1, found: false 
    },
    { 
        id: 2, x: 58.7, y: 25.8, w: 7, h: 7, 
        question: "모니터의 심박수가 비정상적입니다.", 
        options: ["V/S 측정 및 보고", "기기 오류이니 재부팅"], answer: 0, found: false 
    },
    { 
        id: 3, x: 77.7, y: 22.5, w: 10, h: 10, 
        question: "간호사들이 스테이션에서 잡담을 하고 있습니다.", 
        options: ["함께 대화한다", "환자 관찰에 집중하도록 주의 전달"], answer: 1, found: false 
    },
    { 
        id: 4, x: 42.8, y: 45.5, w: 8, h: 8, 
        question: "흡인성 폐렴 위험 환자의 침상 각도가 낮습니다.", 
        options: ["상체를 30도 이상 올린다", "편하게 수평을 유지한다"], answer: 0, found: false 
    },
    { 
        id: 5, x: 57.1, y: 57.7, w: 7, h: 7, 
        question: "환자의 산소 라인이 이탈되어 있습니다.", 
        options: ["즉시 재연결 및 산소포화도 확인", "보호자에게 연결 요청"], answer: 0, found: false 
    },
    { 
        id: 6, x: 17.6, y: 88.9, w: 10, h: 8, 
        question: "낙상 위험(Risk of fall) 표지판이 없거나 사이드레일이 내려가 있습니다.", 
        options: ["사이드레일 고정 및 표지판 부착", "환자가 원하면 내려둔다"], answer: 0, found: false 
    }
]);

        // 3. 계산된 속성
        const isFinished = computed(() => foundCount.value === 5);

        // 4. 함수들
        const startRoom = (roomNumber) => {
            console.log(`Room ${roomNumber} 시작`);
            step.value = 'room';
        };

        const handleImageClick = (e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width) * 100;
            const y = ((e.clientY - rect.top) / rect.height) * 100;
            console.log(`클릭 좌표 - x: ${x.toFixed(1)}%, y: ${y.toFixed(1)}%`);
        };

        const openQuiz = (target) => {
            activeQuiz.value = target;
        };

        const submitAnswer = (idx) => {
            if (idx === activeQuiz.value.answer) {
                alert("정답입니다!");
                activeQuiz.value.found = true;
                foundCount.value++;
            } else {
                alert("틀렸습니다. 다시 시도해 보세요!");
            }
            activeQuiz.value = null;
        };

        // ⭐ 마지막에 return 하는 객체에 모든 변수/함수가 포함되어야 함
        return {
            step, title, foundCount, activeQuiz, targets, isFinished,
            startRoom, handleImageClick, openQuiz, submitAnswer
        };
    }
}).mount('#app');