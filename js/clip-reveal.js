// clip-path 刷出效果（GSAP ScrollTrigger）
// 用法：在任何元素加上 data-clip，可選屬性：
//   data-clip="left | right | top | bottom"  從哪個方向刷出（預設 left）
//   data-clip-delay="0.2"                    延遲秒數（預設 0）
//   data-clip-duration="0.8"                 動畫秒數（預設 0.8）
// 覆蓋 all.css 的 * { scroll-behavior: smooth }，否則 ScrollTrigger 內部歸零量座標時會因為平滑捲動尚未到位而算錯觸發點
// （頁面的錨點平滑捲動已由 jQuery a.scrollLink 處理，不受影響）
document.documentElement.style.scrollBehavior = "auto";
document.body.style.scrollBehavior = "auto";

gsap.registerPlugin(ScrollTrigger);

// 圖片載入會改變頁面高度，觸發點位置要跟著重新計算
let refreshTimer;
document.querySelectorAll("img").forEach((img) => {
    img.addEventListener("load", () => {
        clearTimeout(refreshTimer);
        refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 200);
    });
});

// inset(上 右 下 左)：被裁掉的那一側在起始狀態為 100%
const CLIP_FROM = {
    left: "inset(0% 100% 0% 0%)", // 由左往右刷出
    right: "inset(0% 0% 0% 100%)", // 由右往左刷出
    top: "inset(0% 0% 100% 0%)", // 由上往下刷出
    bottom: "inset(100% 0% 0% 0%)", // 由下往上刷出
};
const CLIP_TO = "inset(0% 0% 0% 0%)";

document.querySelectorAll("[data-clip]").forEach((el) => {
    const dir = el.dataset.clip in CLIP_FROM ? el.dataset.clip : "left";

    gsap.fromTo(
        el,
        { clipPath: CLIP_FROM[dir] },
        {
            clipPath: CLIP_TO,
            duration: parseFloat(el.dataset.clipDuration) || 0.8,
            delay: parseFloat(el.dataset.clipDelay) || 0,
            ease: "power2.out",
            scrollTrigger: {
                trigger: el,
                start: "top 70%", // 元素頂部到達視窗 70% 處時觸發
                // toggleActions: "play none none reset", // 往回滑到 start 之前就重置,再往下滑會重播
                once: true, // 只播一次
            },
        }
    );
});
