// 收合功能
function scrollShow(scrollID) {
    const show = document.querySelector(scrollID)
    show.classList.toggle("show")
}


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
