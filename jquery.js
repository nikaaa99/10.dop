
$(document).ready(function () {

    // 1. Плавное изменение прозрачности карточек технологий
    $(".technology-card").hover(
        function () {
            $(this).stop().animate({
                opacity: 0.85
            }, 200);
        },
        function () {
            $(this).stop().animate({
                opacity: 1
            }, 200);
        }
    );

    // 2. Плавное изменение прозрачности карточек направлений
    $(".skill-card").hover(
        function () {
            $(this).stop().animate({
                opacity: 0.85
            }, 200);
        },
        function () {
            $(this).stop().animate({
                opacity: 1
            }, 200);
        }
    );

    // 3. Подсветка пунктов меню при наведении
    $(".nav a").hover(
        function () {
            $(this).stop().animate({
                opacity: 0.7
            }, 150);
        },
        function () {
            $(this).stop().animate({
                opacity: 1
            }, 150);
        }
    );

    // 4. Плавное появление карточек при загрузке страницы
    $(".technology-card, .skill-card").hide().fadeIn(800);

});
