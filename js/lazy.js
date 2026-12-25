// 影片接近視窗才寫入 src，避免 一進頁就抓整支 mp4
(function () {
    const medias = document.querySelectorAll("video.lazy[data-src], iframe.lazy[data-src]");
    if (!medias.length) return;

    const loadMedia = (el) => {
        if (el.getAttribute("src") || !el.dataset.src) return;

        if (el.tagName === "VIDEO") {
            // iOS 要在寫入 src 前就處於靜音 + inline，之後 autoplay / play() 才會過
            el.muted = true;
            el.defaultMuted = true;
            el.playsInline = true;
            el.setAttribute("muted", "");
            el.setAttribute("playsinline", "");
            el.setAttribute("webkit-playsinline", "");
            el.preload = "auto";
        }

        el.src = el.dataset.src;

        // Safari 動態指定 src 後不會自己開始載，一定要 load()
        if (el.tagName === "VIDEO") el.load();
    };

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                loadMedia(entry.target);
                observer.unobserve(entry.target);
            });
        },
        { rootMargin: "200px" }
    );

    medias.forEach((el) => observer.observe(el));
})();
