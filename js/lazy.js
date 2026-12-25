// 影片提早 2 個 section 就寫入 src，滑到時比較不會空等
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

    // 從影片所在 section 往前找 2 個 section，當作開始載入的觸發點
    const getEarlyTarget = (el) => {
        const section = el.closest("section");
        if (!section) return el;

        let node = section;
        for (let i = 0; i < 2; i++) {
            let prev = node.previousElementSibling;
            while (prev && prev.tagName !== "SECTION") prev = prev.previousElementSibling;
            if (!prev) break;
            node = prev;
        }
        return node;
    };

    const mediaByTarget = new WeakMap();

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                const media = mediaByTarget.get(entry.target);
                if (media) loadMedia(media);
                observer.unobserve(entry.target);
            });
        },
        { rootMargin: "80px" }
    );

    medias.forEach((el) => {
        const target = getEarlyTarget(el);
        mediaByTarget.set(target, el);

        // 錨點直接跳到中段時，觸發點可能已在畫面上方，立刻載入
        if (target.getBoundingClientRect().top < window.innerHeight + 80) {
            loadMedia(el);
            return;
        }

        observer.observe(target);
    });
})();
