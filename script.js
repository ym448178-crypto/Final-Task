function welcomeMessage() {
    const welcomeEl = document.getElementById("welcome");

    if (welcomeEl) {
        welcomeEl.textContent = "أهلاً بكِ في بحث التجارة الإلكترونية (E-Commerce Research)!";
    }

    document.body.classList.toggle("alt-theme");
}   