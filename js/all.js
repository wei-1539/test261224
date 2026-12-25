// 收合功能
function scrollShow(scrollID) {
    const show = document.querySelector(scrollID)
    show.classList.toggle("show")
}

// bg_10 影片：進頁直接載入，自動播放並循環，且維持靜音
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
        const playPromise = movie.play();
        if (playPromise && playPromise.catch) playPromise.catch(() => {});
    };

    armMovie();
    playMovie();

    ["loadedmetadata", "loadeddata", "canplay", "canplaythrough"].forEach((evt) => {
        movie.addEventListener(evt, playMovie);
    });
    movie.addEventListener("ended", () => {
        movie.currentTime = 0;
        playMovie();
    });

    // Safari 離屏會暫停，回到畫面再播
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

    // 載入完成、版面穩定後才啟用 transition，避免初始載入閃爍
    window.addEventListener("load", () => {
        requestAnimationFrame(() =>
            requestAnimationFrame(() => document.documentElement.classList.add("nav_ready"))
        );
    });

    function setOpen(open) {
        btn.classList.toggle("open", open);
        menu.classList.toggle("open", open);
        btn.setAttribute("aria-expanded", open);
    }

    // 跨過 1200px 斷點時，選單會從電腦版狀態「動畫」到手機版狀態而閃一下
    // → 調整視窗期間先關掉 transition，停止 200ms 後再開回來
    // iOS 捲動時網址列收合也會觸發 resize（只有高度變），所以只看寬度
    let resizeTimer;
    let lastWidth = window.innerWidth;
    window.addEventListener("resize", () => {
        if (window.innerWidth === lastWidth) return;
        lastWidth = window.innerWidth;
        document.documentElement.classList.remove("nav_ready");
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => document.documentElement.classList.add("nav_ready"), 200);
    });

    // 進頁一律關閉（含 iOS 上一頁 / bfcache 還原回來的情況）
    setOpen(false);
    window.addEventListener("pageshow", () => setOpen(false));

    btn.addEventListener("click", () => setOpen(!menu.classList.contains("open")));
    // 點選單連結後自動收起
    menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
})();
