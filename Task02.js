/*
 * ФИО: Великий Владимир Павлович
 * Группа: 53-03
 * Дата: 02.12.2026
 * Практическая работа 3.5, Задание 2: Дырявый бан-лист и фильтр дубликатов
 * Было: O(N^2) -> Стало: O(N)
 */

const bannedId = ['user_1', 'TEST_USER', 'TEST_USER', 'user_2', 'user_1', 'TEST_USER', 'user_3']; // Стиль / Trivial: Одинарные кавычки

function filterBannedUsers(ids) {
    const seen = new Set(); // Оптимизация / Major: Используем Set для проверки дубликатов за O(1) вместо .includes() за O(N)
    const result = [];

    for (let i = 0; i < ids.length; i++) { // Логика / Blocker: Заменил мутирующий splice() в цикле на сбор в новый массив, дабы не пропускать подряд идущих TEST_USER
        const currentId = ids[i];

        if (currentId === 'TEST_USER' || seen.has(currentId)) {
            continue;
        }

        seen.add(currentId);
        result.push(currentId);
    }

    return result;
}

const uniqueBanned = filterBannedUsers(bannedId);
console.log('Итоговый бан-лист:', uniqueBanned);

// Нагрузочное тестирование на 50 000 записей
const TEST_SIZE = 50000;
const bigBannedList = Array.from({ length: TEST_SIZE }, (_, idx) =>
    idx % 5 === 0 ? 'TEST_USER' : `user_${idx % 1000}`
);

// Исходный алгоритм (splice + includes)
const legacyList = [...bigBannedList];
console.time('Legacy splice + includes (50k)');
for (let i = 0; i < legacyList.length; i++) {
    if (legacyList[i] === 'TEST_USER') {
        legacyList.splice(i, 1);
    }
}
const legacyUnique = [];
for (let i = 0; i < legacyList.length; i++) {
    if (!legacyUnique.includes(legacyList[i])) {
        legacyUnique.push(legacyList[i]);
    }
}
console.timeEnd('Legacy splice + includes (50k)');

// Оптимизированный алгоритм на Set
console.time('Optimized Set single-pass (50k)');
filterBannedUsers(bigBannedList);
console.timeEnd('Optimized Set single-pass (50k)');