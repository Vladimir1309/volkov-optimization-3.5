/*
 * ФИО: Великий Владимир Павлович
 * Группа: 53-03
 * Дата: 02.12.2026
 * Практическая работа 3.5, Задание 4: Умный рейтинг олимпиады
 * Было: O(N^2) по памяти и сломанный компаратор -> Стало: O(N log N) сортировка и O(N) частотный анализ
 */

const results = [];

while (true) {
    const val = prompt('Введите балл или статус (пусто — стоп):'); // Стиль / Trivial: Одинарные кавычки

    if (val === null || val.trim() === '') { // Логика / Blocker: Поменял порядок проверок на null и .trim(), дабы избежать TypeError при нажатии «Отмена»
        break;
    }

    results.push(val.trim());
}

// Транзитивный компаратор: сначала конечные числа по возрастанию, затем строки по алфавиту
function compareResults(a, b) {
    const numA = Number(a);
    const numB = Number(b);
    const isNumA = Number.isFinite(numA); // Логика / Major: Number.isFinite отсекает строку 'Infinity' как текстовый статус
    const isNumB = Number.isFinite(numB);

    if (isNumA && isNumB) {
        return numA - numB;
    }
    if (isNumA) {
        return -1;
    }
    if (isNumB) {
        return 1;
    }

    return String(a).localeCompare(String(b)); // Логика / Blocker: Убрал баг с оператором запятая и заменил на localeCompare
}

// Частотный анализ через Map за O(N)
function getFrequencyMap(arr) {
    const stats = new Map(); // Оптимизация / Major: Подсчет частоты за один проход O(N) через Map

    for (let i = 0; i < arr.length; i++) {
        const item = arr[i];
        stats.set(item, (stats.get(item) || 0) + 1);
    }

    return stats;
}

const sortedResults = [...results].sort(compareResults); // Логика / Major: Скопировал массив через [...results], дабы не мутировать исходный список
const frequencyStats = getFrequencyMap(results);
// Оптимизация / Minor: Убрал мертвый код с ручной конкатенацией строки output в цикле

console.log('Рейтинг: ' + sortedResults.join('; '));
console.log('Исходный: ' + results.join('; '));
console.log('Частотная сводка:', Object.fromEntries(frequencyStats));

// Нагрузочное тестирование на 40 000 смешанных записей
const TEST_SIZE = 40000;
const samplePool = ['100', '85', '42', '95', 'Неявка', 'Дисквалификация', 'Infinity', '70'];
const bigResults = Array.from({ length: TEST_SIZE }, (_, i) => samplePool[i % samplePool.length]);

console.time('Sort + Map frequency analysis (40k)');
const sortedBig = [...bigResults].sort(compareResults);
const bigStats = getFrequencyMap(bigResults);
console.timeEnd('Sort + Map frequency analysis (40k)');
