let lazyMedias = ['img', 'video', 'iframe']
let observer_lazy = new IntersectionObserver(function(entries, observer_lazy) {
    /*
    entries.forEach(entry => {
    	if (entry.isIntersecting) {
    		entry.target.src = entry.target.dataset.src;
    		observer_lazy.unobserve(entry.target);
    	}
    });
    //*/
    for (var i in entries) {
        // console.log(entries, i);
        if (entries[i].isIntersecting) {
            // console.log(entries[i] + 'index : ' + lazyMedias.indexOf(entries[i].target.tagName.toLowerCase()));
            if (lazyMedias.indexOf(entries[i].target.tagName.toLowerCase()) == -1) {
                entries[i].target.style.background = entries[i].target.dataset.src
                    // console.log(entries[i].target.dataset.src);
                entries[i].target.style.backgroundSize = 'cover'
            } else {
                const el = entries[i].target;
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
            }
            observer_lazy.unobserve(entries[i].target);
        }
    }
}, {
    rootMargin: "100px"
});

// document.querySelectorAll('.lazy').forEach(o => { observer_lazy.observe(o) });

let lazys = document.querySelectorAll('.lazy')
for (var j in lazys) {
    observer_lazy.observe(lazys.item(j))
}

// FAQ 答案圖被收在 0 高度容器內，IntersectionObserver 可能看不到，區塊靠近時先載入
;(function () {
    const faq = document.getElementById("sec_faq");
    if (!faq) return;
    const loadFaqAnswers = () => {
        faq.querySelectorAll(".close_img img[data-src]").forEach((img) => {
            if (!img.getAttribute("src")) img.src = img.dataset.src;
        });
    };
    new IntersectionObserver(
        (entries, obs) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                loadFaqAnswers();
                obs.disconnect();
            });
        },
        { rootMargin: "200px" }
    ).observe(faq);
})();