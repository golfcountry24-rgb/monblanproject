$(".date-field").each(function () {
    const field = $(this);
    const input = field.find("input");
    const clear = field.find(".clear");
    const calendar = field.find(".calendar");

    input.datepicker({
        dateFormat: "dd-mm-yy",
        minDate: new Date(2026, 5, 24),
        maxDate: new Date(2027, 5, 30),

        onSelect() {
            clear.removeClass("hidden");
        }
    });

    calendar.on("click", function () {
        input.datepicker("show");
    });

    clear.on("click", function () {
        input.val("");

        clear.addClass("hidden");
    });

});


document.addEventListener('DOMContentLoaded', function () {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');
    tabButtons.forEach(btn => {
        btn.addEventListener('click', function () {
            const tab = this.getAttribute('data-tab');
            tabButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            tabPanes.forEach(p => {
                if (p.getAttribute('data-tab') === tab) {
                p.classList.add('active');
                } else {
                p.classList.remove('active');
                }
            });
        });
    });
});







