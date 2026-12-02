/*
 * ФИО: Великий Владимир Павлович
 * Группа: 53-03
 * Дата: 02.12.2026
 * Практическая работа 3.5, Задание 3: Медленный разворот истории логов
 * Было: O(N^2) -> Стало: O(N)
 */

const rawLogs = ['[10:00] Start', '', ' ', '[10:05] Auth', '[10:12] Error', '', '[10:15] Stop']; // Стиль / Trivial: Одинарные кавычки

function reverseAndCleanLogs(logs) {
    const result = [];

    // Фильтруем пустые записи и разворачиваем порядок за один обратный проход
    for (let i = logs.length - 1; i >= 0; i--) { // Оптимизация / Major: Заменил тяжелый .unshift() на обратный проход с .push() за O(N)
        if (logs[i].trim() !== '') { // Логика / Major: Добавил .trim(), дабы отсеивать пробельные строки
            result.push(logs[i]);
        }
    }

    return result;
}

const reversedLogs = reverseAndCleanLogs(rawLogs);
console.log('Свежие логи сверху:', reversedLogs);

// Нагрузочное тестирование на 50 000 записей
const TEST_SIZE = 50000;
const bigLogs = Array.from({ length: TEST_SIZE }, (_, i) =>
    i % 7 === 0 ? '   ' : `[12:00] Event #${i}`
);

// Исходный алгоритм с .unshift()
console.time('Legacy .unshift() (50k)');
const legacyReversed = [];
for (let i = 0; i < bigLogs.length; i++) {
    if (bigLogs[i] !== '') {
        legacyReversed.unshift(bigLogs[i]);
    }
}
console.timeEnd('Legacy .unshift() (50k)');

// Оптимизированный обратный цикл с .push()
console.time('Optimized reverse loop + .push() (50k)');
reverseAndCleanLogs(bigLogs);
console.timeEnd('Optimized reverse loop + .push() (50k)');