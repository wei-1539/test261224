// 影片接近視窗才寫入 src，避免 一進頁就抓整支 mp4
(function () {
    const medias = document.querySelectorAll("video.lazy[data-src], iframe.lazy[data-src]");
    if (!medias.length) return;

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                const el = entry.target;
                if (!el.getAttribute("src") && el.dataset.src) {
                    el.src = el.dataset.src;
                }
                observer.unobserve(el);
            });
        },
        { rootMargin: "200px" }
    );

    medias.forEach((el) => observer.observe(el));
})();
