// 收合功能
function scrollShow(scrollID) {
    const show = document.querySelector(scrollID)
    show.classList.toggle("show")
}

// bg_10 影片：lazy 載入後自動播放並循環，且維持靜音
(function () {
    const movie = document.querySelector(".thing10-movie");
    if (!movie) return;

    movie.muted = true;
    movie.defaultMuted = true;
    movie.playsInline = true;
    movie.controls = false;
    movie.loop = true;

    const playMovie = () => {
        movie.muted = true;
        const playPromise = movie.play();
        if (playPromise && playPromise.catch) playPromise.catch(() => {});
    };

    movie.addEventListener("loadeddata", playMovie);
    movie.addEventListener("canplay", playMovie);
    movie.addEventListener("ended", () => {
        movie.currentTime = 0;
        playMovie();
    });

    // lazy.js 稍後才寫入 src，監看後再播一次
    new MutationObserver(() => {
        if (movie.getAttribute("src")) playMovie();
    }).observe(movie, { attributes: true, attributeFilter: ["src"] });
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
