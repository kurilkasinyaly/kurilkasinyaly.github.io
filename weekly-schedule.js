var WEEKLY_SCHEDULE = [
    {
        date: '2026-12-08T19:00:00+03:00', // 08.12.2026 21:00 по Казахстану
        name: 'Вечная Мерзлота',
        image: 'images/вариатор-вечная-мерзлота.webp',
        bannerImage: 'banners/баннер вечная мерзлота.webp',
        description: 'Постоянные замораживающие температуры в испытании. Найдите источники тепла, чтобы согреться.'
    },
    {
        date: '2026-12-15T19:00:00+03:00', // 15.12.2026 21:00 по Казахстану
        name: 'Резкое Похолодание',
        image: 'images/вариатор-резкое-похолодание.webp',
        bannerImage: 'banners/баннер резкое похолодание.webp',
        description: 'Пространство испытания периодически заполняется пронизывающим холодным воздухом. Прячьтесь, чтобы выжить.'
    },
    {
        date: '2026-12-22T19:00:00+03:00', // 22.12.2026 21:00 по Казахстану
        name: 'Не Шумите',
        image: 'images/вариатор-не шумите.webp',
        bannerImage: 'banners/баннер не шумите.webp',
        description: 'Враги имеют экстремальную чувствительность к звуку, но ослабленное зрение.'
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
