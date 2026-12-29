var WEEKLY_SCHEDULE = [
    {
        date: '2026-12-29T19:00:00+03:00', // 29.12.2026 21:00 по Казахстану
        name: 'Больше Притворщиков',
        image: 'images/вариатор-больше-притворщиков.webp',
        bannerImage: 'banners/баннер больше притворщиков.webp',
        description: 'Больше самозванцев в испытании.'
    },
    {
        date: '2027-01-05T19:00:00+03:00', // 05.01.2027 21:00 по Казахстану
        name: 'Запертые Двери',
        image: 'images/вариатор-запертые-двери.webp',
        bannerImage: 'banners/баннер запертые двери.webp',
        description: 'Дополнительные запертые на замок двери в испытании.'
    },
    {
        date: '2027-01-12T19:00:00+03:00', // 12.01.2027 21:00 по Казахстану
        name: 'Без Оживлении',
        image: 'images/вариатор-без-оживлении.webp',
        bannerImage: 'banners/баннер без оживлении.webp',
        description: 'Шприцы (в кооперативе) и таблетки возрождения (в соло) не могут быть найдены в испытании. Нет возрождений в соло.'
    }
];
// ============================================================
// АКТИВНЫЙ ВАРИАТОР НА ТЕКУЩИЙ МОМЕНТ
// ============================================================
function getActiveWeeklyVariator() {
    var now = new Date();
    var active = null;

    for (var i = 0; i < WEEKLY_SCHEDULE.length; i++) {
        var item = WEEKLY_SCHEDULE[i];
        var itemDate = new Date(item.date);
        if (itemDate <= now) {
            active = item;
        } else {
            break;
        }
    }

    if (!active && WEEKLY_SCHEDULE.length > 0) {
        active = WEEKLY_SCHEDULE[0];
    }

    return active;
}

// ============================================================
// СЛЕДУЮЩИЙ ВАРИАТОР
// ============================================================
function getNextWeeklyVariator() {
    var now = new Date();
    for (var i = 0; i < WEEKLY_SCHEDULE.length; i++) {
        if (new Date(WEEKLY_SCHEDULE[i].date) > now) {
            return WEEKLY_SCHEDULE[i];
        }
    }
    return null;
}

// ============================================================
// ЭКСПОРТ
// ============================================================
window.WEEKLY_SCHEDULE = WEEKLY_SCHEDULE;
window.getActiveWeeklyVariator = getActiveWeeklyVariator;
window.getNextWeeklyVariator = getNextWeeklyVariator;
