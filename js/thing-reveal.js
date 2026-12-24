// bg_01（FV）元素進場動畫：gsap.set 先藏起來 → ScrollTrigger 進入視窗時播放
// 需在 clip-reveal.js 之後載入（它已 registerPlugin 並把 scroll-behavior 改成 auto）
gsap.registerPlugin(ScrollTrigger);

const bg01 = ".bg_01";

// 1. 預設狀態：全部先消失
gsap.set([`${bg01} .thing01-1`, `${bg01} .thing01-2`], {
    autoAlpha: 0,
    y: 100,
});
// 01-7、01-8 從左邊滑進來
gsap.set([`${bg01} .thing01-7`, `${bg01} .thing01-8`], {
    autoAlpha: 0,
    x: 50,
});
gsap.set(
    [
        `${bg01} .thing01-3`,
        `${bg01} .thing01-4`,
        `${bg01} .thing01-5`,
        `${bg01} .thing01-6`,
    ],
    { autoAlpha: 0, y: 100, scale: 0.6, transformOrigin: "50% 50%" }
);

// 2. 標題：載入時已在視窗內（FV）→ ScrollTrigger 一建立就會直接播放，不會卡住
gsap.timeline({
    scrollTrigger: {
        trigger: `${bg01} .thing01-1`,
        start: "top 90%",
        once: true,
    },
})
    // 位移用長時間 + expo.out（快速滑入、很長的緩停），淡入用短時間，兩者分開才不會死板
    .to(`${bg01} .thing01-1`, { y: 0, duration: 1.6, ease: "expo.out" })
    .to(
        `${bg01} .thing01-1`,
        { autoAlpha: 1, duration: 0.7, ease: "power1.out" },
        "<" // 跟上一個同時開始
    )
    .to(`${bg01} .thing01-2`, { y: 0, duration: 1.6, ease: "expo.out" }, "<0.25")
    .to(
        `${bg01} .thing01-2`,
        { autoAlpha: 1, duration: 1.2, ease: "back.out(1.2)" },
        "<"
    )
    // 接著 01-7、01-8，每個比前一個晚 0.25 秒
    .to(`${bg01} .thing01-7`, { x: 0, duration: 1.6, ease: "expo.out" }, "<0.5")
    .to(
        `${bg01} .thing01-7`,
        { autoAlpha: 1, duration: 0.7, ease: "power1.out" },
        "<"
    )
    .to(`${bg01} .thing01-8`, { x: 0, duration: 1.6, ease: "expo.out" }, "<0.25")
    .to(
        `${bg01} .thing01-8`,
        { autoAlpha: 1, duration: 0.7, ease: "power1.out" },
        "<"
    );

// 3. 四個圓圖：滑到時依序彈出
gsap.to(
    [
        `${bg01} .thing01-3`,
        `${bg01} .thing01-4`,
        `${bg01} .thing01-5`,
        `${bg01} .thing01-6`,
    ],
    {
        autoAlpha: 1,
        y: 0,
        scale: 1,
        duration: 1.2,
        ease: "back.out(1.2)", // 數字越小回彈越輕
        stagger: 0.25,
        scrollTrigger: {
            trigger: `${bg01} .thing01-3`,
            start: "top 85%", // 第一顆頂部到達視窗 85% 處時觸發
            once: true,
        },
    }
);

// 4. bg_09 thing09-1：從模糊到清楚
gsap.fromTo(
    ".bg_09 .thing09-1",
    { filter: "blur(15px)" },
    {
        filter: "blur(0px)",
        duration: 1.4,
        ease: "power2.out",
        scrollTrigger: {
            trigger: ".bg_09 .thing09-1",
            start: "top 60%",
            // 順序：往下進入 / 往下離開 / 往上回進入 / 往上離開
            toggleActions: "play none none reverse", // 往上滑回 start 之前就倒著播（回撥），再往下滑會重播
        },
    }
);
