// 收合功能
function scrollShow(scrollID) {
    const show = document.querySelector(scrollID)
    // 答案圖收在 0 高度裡，lazy 可能還沒寫入 src，展開前先補上
    const img = show && show.querySelector("img[data-src]")
    if (img && !img.getAttribute("src")) img.src = img.dataset.src
    show.classList.toggle("show")
}

// bg_10 影片：lazy 載入後自動播放並循環，且維持靜音
(function () {
    const movie = document.querySelector(".thing10-movie");
    if (!movie) return;

    const armMovie = () => {
        movie.muted = true;
        movie.defaultMuted = true;
        movie.playsInline = true;
        movie.controls = false;
        movie.loop = true;
        movie.setAttribute("muted", "");
        movie.setAttribute("playsinline", "");
        movie.setAttribute("webkit-playsinline", "");
    };

    const playMovie = () => {
        armMovie();
        if (!movie.getAttribute("src")) return;
        const playPromise = movie.play();
        if (playPromise && playPromise.catch) playPromise.catch(() => {});
    };

    armMovie();

    ["loadedmetadata", "loadeddata", "canplay", "canplaythrough"].forEach((evt) => {
        movie.addEventListener(evt, playMovie);
    });
    movie.addEventListener("ended", () => {
        movie.currentTime = 0;
        playMovie();
    });

    // lazy.js 稍後才寫入 src；進到畫面再播（Safari 離屏會暫停）
    new MutationObserver(() => {
        if (movie.getAttribute("src")) playMovie();
    }).observe(movie, { attributes: true, attributeFilter: ["src"] });

    new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) playMovie();
            });
        },
        { threshold: 0.2 }
    ).observe(movie);

    // iOS 低耗電模式會擋自動播放，第一次觸控再試
    const unlock = () => {
        playMovie();
        window.removeEventListener("touchstart", unlock);
        window.removeEventListener("click", unlock);
    };
    window.addEventListener("touchstart", unlock, { passive: true });
    window.addEventListener("click", unlock);

    document.addEventListener("visibilitychange", () => {
        if (!document.hidden) playMovie();
    });
})();


// 導覽列：手機漢堡選單
(function () {
    const btn = document.querySelector(".nav_toggle");
    const menu = document.getElementById("navMenu");
    if (!btn || !menu) return;

    function setOpen(open) {
        btn.classList.toggle("open", open);
        menu.classList.toggle("open", open);
        btn.setAttribute("aria-expanded", open);
    }

    btn.addEventListener("click", () => setOpen(!menu.classList.contains("open")));
    // 點選單連結後自動收起
    menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
})();
