// 建立CTA結構 S
const div = document.createElement("div");
div.setAttribute("id", "activity_cta");

div.innerHTML = `
<a  href="${CTAdata.href}"id="${CTAdata.lnkID}" pastr="${CTAdata.pastr}">
<picture>
<source srcset="${CTAdata.spImg}" media="(max-width: 1000px)">
<img src="${CTAdata.pcImg}" alt="MDN">
</picture>
</a>
`;
document.body.appendChild(div);
// 建立CTA結構 E

const Link = document.querySelector("#activity_cta a");
const cta = document.querySelector("#activity_cta");
if (CTAdata.href.charAt(0) == "#") {
    Link.setAttribute("class", "scrollLink");
}

// 手機慢滑時 scrollY 會在臨界點附近抖動，進出用不同門檻避免閃爍
const CTA_EDGE = 36;
let ctaVisible = false;

function applyCtaLayout() {
    const show = CTAdata.variation;
    if (show == 1) {
        const width = window.innerWidth;
        if (width >= 1000) {
            cta.style.cssText = `
            position: fixed;
            right: 2%;
            bottom: 2%;
            width: 12%;
            z-index:999`;
        } else {
            cta.style.cssText = `
            position: fixed;
            width: 100%;
            right: 0;
            bottom: 0;
            z-index:999`;
        }
    } else if (show == 2) {
        cta.style.cssText = `
        position: fixed;
        right: 50%;
        transform: translate(50%, 0%);
        bottom: 8px;
        width: 80%;
        max-width: calc(var(--w) * 0.8);
        z-index: 999;`;
    } else if (show == 3) {
        cta.style.cssText = `
            position: fixed;
            right: 2%;
            bottom: 2%;
            width: clamp(125px ,11vw ,400px);
            z-index:999`;
    }
    cta.style.display = ctaVisible ? "block" : "none";
}

function docTop(el) {
    return el.getBoundingClientRect().top + window.scrollY;
}

function updateCtaVisibility() {
    const startEl = document.getElementById("ctaStart");
    const endEl = document.getElementById("ctaEnd");
    if (!startEl || !endEl) return;

    const y = window.scrollY;
    const start = docTop(startEl);
    const end = docTop(endEl);

    if (ctaVisible) {
        if (y <= start || y >= end) ctaVisible = false;
    } else if (y > start + CTA_EDGE && y < end - CTA_EDGE) {
        ctaVisible = true;
    }

    cta.style.display = ctaVisible ? "block" : "none";
}

applyCtaLayout();
updateCtaVisibility();

window.addEventListener("resize", () => {
    applyCtaLayout();
    updateCtaVisibility();
});
window.addEventListener("scroll", updateCtaVisibility, { passive: true });
