import React from 'react';
import { Platform, SafeAreaView, StatusBar, StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';

export default function App() {
  const myHtml = `
<!DOCTYPE html>
<html class="light" lang="ko"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" name="viewport"/>
<title>통합 메인 대시보드</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;500;700&display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet"/>
<script id="tailwind-config">
    tailwind.config = {
        darkMode: "class",
        theme: {
            extend: {
                colors: {
                    "primary": "#60df20",
                    "sage": "#6f8764",
                    "sage-light": "#d1dcc7",
                    "butter": "#fcf8e3",
                    "background-light": "#fcf8e3",
                    "background-dark": "#162111",
                },
                fontFamily: {
                    "display": ["Inter", "Noto Sans KR", "sans-serif"]
                },
                borderRadius: {
                    "card": "22px",
                    "button": "20px"
                },
            },
        },
    }
</script>
<style type="text/tailwindcss">
    @layer base {
        body {
            @apply font-display bg-background-light dark:bg-background-dark text-[#131711] dark:text-white min-h-screen;
            font-family: 'Inter', 'Noto Sans KR', sans-serif;
        }
    }
    .material-symbols-outlined {
        font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
    }
    .rounded-card { border-radius: 22px; }
    .rounded-btn { border-radius: 20px; }
    ::-webkit-scrollbar { display: none; }
</style>
</head>
<body class="pb-28 select-none">
<div class="flex items-center bg-transparent p-4 pb-2 justify-between sticky top-0 z-10 backdrop-blur-sm">
    <div class="flex size-10 items-center justify-center rounded-card bg-sage-light/30 dark:bg-sage/20">
        <span class="material-symbols-outlined text-sage dark:text-sage-light">calendar_today</span>
    </div>
    <h2 class="text-[#131711] dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center">대시보드</h2>
    <div class="flex w-10 items-center justify-end">
        <button class="flex size-10 cursor-pointer items-center justify-center rounded-card bg-white/50 dark:bg-white/10 shadow-sm border border-sage-light/20">
            <span class="material-symbols-outlined text-sage dark:text-sage-light">notifications</span>
        </button>
    </div>
</div>

<div class="px-4 py-4">
    <div class="bg-sage-light/40 dark:bg-sage/20 rounded-card p-5 border border-sage-light/50 dark:border-sage/30">
        <div class="flex items-center gap-3">
            <div class="size-10 rounded-card bg-white dark:bg-sage-light/20 flex items-center justify-center">
                <span class="material-symbols-outlined text-sage dark:text-sage-light">smart_toy</span>
            </div>
            <div>
                <p class="text-sage dark:text-sage-light text-xs font-medium">반가워요!</p>
                <p class="text-[#131711] dark:text-white text-base font-bold">오늘 할 일을 확인해 보세요.</p>
            </div>
        </div>
    </div>
</div>

<div class="px-4 pt-0">
    <div class="bg-white/60 dark:bg-white/5 rounded-card p-4 shadow-sm border border-sage-light/20">
        <div class="flex items-center justify-between mb-4 px-1">
            <button class="size-8 flex items-center justify-center rounded-card hover:bg-sage-light/30">
                <span class="material-symbols-outlined text-sage dark:text-sage-light text-sm">chevron_left</span>
            </button>
            <p class="text-[#131711] dark:text-white text-sm font-bold">2023년 10월</p>
            <button class="size-8 flex items-center justify-center rounded-card hover:bg-sage-light/30">
                <span class="material-symbols-outlined text-sage dark:text-sage-light text-sm">chevron_right</span>
            </button>
        </div>
        <div class="grid grid-cols-7 gap-1">
            <div class="flex flex-col items-center gap-2"><p class="text-sage/60 dark:text-sage-light/60 text-[10px] font-bold">월</p><button class="w-9 h-9 flex items-center justify-center text-xs font-medium dark:text-white">2</button></div>
            <div class="flex flex-col items-center gap-2"><p class="text-sage/60 dark:text-sage-light/60 text-[10px] font-bold">화</p><button class="w-9 h-9 flex items-center justify-center text-xs font-medium dark:text-white">3</button></div>
            <div class="flex flex-col items-center gap-2"><p class="text-sage/60 dark:text-sage-light/60 text-[10px] font-bold">수</p><button class="w-9 h-9 flex items-center justify-center text-xs font-medium dark:text-white">4</button></div>
            <div class="flex flex-col items-center gap-2"><p class="text-sage/60 dark:text-sage-light/60 text-[10px] font-bold">목</p><button class="w-9 h-9 flex items-center justify-center rounded-card bg-primary text-white font-bold text-xs shadow-md">5</button></div>
            <div class="flex flex-col items-center gap-2"><p class="text-sage/60 dark:text-sage-light/60 text-[10px] font-bold">금</p><button class="w-9 h-9 flex items-center justify-center text-xs font-medium dark:text-white">6</button></div>
            <div class="flex flex-col items-center gap-2"><p class="text-sage/60 dark:text-sage-light/60 text-[10px] font-bold text-blue-400">토</p><button class="w-9 h-9 flex items-center justify-center text-xs font-medium dark:text-white">7</button></div>
            <div class="flex flex-col items-center gap-2"><p class="text-sage/60 dark:text-sage-light/60 text-[10px] font-bold text-red-400">일</p><button class="w-9 h-9 flex items-center justify-center text-xs font-medium dark:text-white">8</button></div>
        </div>
    </div>
</div>

<div class="flex items-center justify-between px-5 pt-6 pb-2">
    <h3 class="text-sage dark:text-sage-light text-lg font-bold tracking-tight">기간별 할 일</h3>
    <button class="text-sage/60 dark:text-sage-light/60 text-xs font-medium">모두 보기</button>
</div>
<div class="px-4 py-2">
    <div class="flex items-stretch justify-between gap-4 rounded-card bg-white dark:bg-white/5 p-4 shadow-sm border border-sage-light/20">
        <div class="flex flex-[2_2_0px] flex-col justify-between">
            <div class="flex flex-col gap-1">
                <div class="flex items-center gap-2">
                    <span class="px-2 py-0.5 rounded-btn bg-primary/20 text-sage text-[10px] font-bold">진행 중</span>
                </div>
                <p class="text-[#131711] dark:text-white text-base font-bold">자격증 공부</p>
                <p class="text-sage/70 dark:text-sage-light/70 text-xs font-normal">10.01 - 10.15</p>
            </div>
            <button class="flex min-w-[80px] cursor-pointer items-center justify-center rounded-btn h-8 px-4 bg-sage-light/30 dark:bg-sage/40 text-sage dark:text-white text-xs font-medium w-fit mt-3">상세보기</button>
        </div>
        <div class="w-20 h-20 bg-center bg-no-repeat bg-cover rounded-card shrink-0 bg-sage/10" style="background-image: url('https://picsum.photos/200');"></div>
    </div>
</div>

<div class="flex items-center justify-between px-5 pt-6 pb-2">
    <h3 class="text-sage dark:text-sage-light text-lg font-bold tracking-tight">데일리 루틴</h3>
    <button class="size-8 flex items-center justify-center rounded-card bg-primary/20 text-sage">
        <span class="material-symbols-outlined text-sm font-bold">add</span>
    </button>
</div>
<div class="px-4 py-2 space-y-3 mb-24"> <div class="flex items-center justify-between bg-white/40 dark:bg-white/5 rounded-card p-4 border border-sage-light/30">
        <div class="flex items-center gap-3">
            <div class="size-8 rounded-card bg-primary flex items-center justify-center text-white">
                <span class="material-symbols-outlined text-lg">check</span>
            </div>
            <span class="text-[#131711] dark:text-white font-medium text-sm">명상하기 (10분)</span>
        </div>
        <span class="text-sage/50 text-[11px] font-bold">완료</span>
    </div>
    <div class="flex items-center justify-between bg-white dark:bg-white/10 rounded-card p-4 shadow-sm border border-sage-light/30">
        <div class="flex items-center gap-3">
            <div class="size-8 rounded-card border-2 border-sage-light dark:border-sage/40 flex items-center justify-center"></div>
            <span class="text-[#131711] dark:text-white font-medium text-sm">비타민 먹기</span>
        </div>
        <span class="text-sage/50 text-[11px] font-bold">08:00</span>
    </div>
</div>

<div class="fixed bottom-0 left-0 right-0 p-4 z-50">
    <div class="max-w-md mx-auto h-18 bg-white/90 dark:bg-sage/90 backdrop-blur-md rounded-card flex items-center justify-around px-4 shadow-xl border border-sage-light/30">
        <button class="flex flex-col items-center justify-center gap-1 text-sage font-bold">
            <span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">home</span>
            <span class="text-[10px]">홈</span>
        </button>
        <button class="flex flex-col items-center justify-center gap-1 text-sage/50 dark:text-white/60">
            <span class="material-symbols-outlined">chat_bubble</span>
            <span class="text-[10px]">AI 채팅</span>
        </button>
        <button class="flex flex-col items-center justify-center gap-1 text-sage/50 dark:text-white/60">
            <span class="material-symbols-outlined">task_alt</span>
            <span class="text-[10px]">일정</span>
        </button>
        <button class="flex flex-col items-center justify-center gap-1 text-sage/50 dark:text-white/60">
            <span class="material-symbols-outlined">settings</span>
            <span class="text-[10px]">설정</span>
        </button>
    </div>
</div>
</body>
</html>
  `;

  return (
    <SafeAreaView style={styles.container}>
      <WebView 
        source={{ html: myHtml }} 
        style={{ flex: 1, backgroundColor: '#fcf8e3' }} 
        originWhitelist={['*']}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fcf8e3',
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
  },
});