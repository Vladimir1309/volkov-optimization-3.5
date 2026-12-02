/*
 * ФИО: Великий Владимир Павлович
 * Группа: 53-03
 * Дата: 02.12.2026
 * Практическая работа 3.5, Задание 1: Медленный рейтинг товаров
 * Было: O(N^2) -> Стало: O(N log N) (встроенный sort) / O(N^2) с ранним выходом O(N) (оптимизированный bubble sort)
 */

const basePrices = []; // Стиль / Trivial: Заменил конструктор new Array() на литерал массива []

// 1. Оптимизированный bubble sort без мутации исходного массива
function optimizedBubbleSort(arr) {
    const result = [...arr]; // Логика / Major: Копируем массив, дабы не мутировать исходные данные
    const len = result.length;

    for (let i = 0; i < len - 1; i++) {
        let swapped = false; // Оптимизация / Major: Флаг раннего выхода, если массив уже отсортирован

        for (let j = 0; j < len - 1 - i; j++) { // Оптимизация / Major: Убрал выход за границы (j + 1) и сократил проходы по отсортированному хвосту
            if (result[j] > result[j + 1]) {
                const temp = result[j];
                result[j] = result[j + 1];
                result[j + 1] = temp;
                swapped = true;
            }
        }

        if (!swapped) {
            break;
        }
    }

    return result;
}

// 2. Встроенная сортировка с числовым компаратором
const sortedPrices = [...basePrices].sort((a, b) => a - b); // Оптимизация / Major: Переход на встроенный .sort() за O(N log N) с числовым компаратором
console.log('Отсортированные цены:', sortedPrices);

// 3. Нагрузочное тестирование на 35 000 элементов
const TEST_SIZE = 35000;
const testPrices = Array.from({ length: TEST_SIZE }, () => Math.floor(Math.random() * 100000));

// Наивная версия (исходный алгоритм)
const naiveCopy = [...testPrices];
console.time('Naive Bubble Sort (35k)');
for (let i = 0; i < naiveCopy.length; i++) {
    for (let j = 0; j < naiveCopy.length; j++) {
        if (naiveCopy[j] > naiveCopy[j + 1]) {
            const temp = naiveCopy[j];
            naiveCopy[j] = naiveCopy[j + 1];
            naiveCopy[j + 1] = temp;
        }
    }
}
console.timeEnd('Naive Bubble Sort (35k)');

// Оптимизированный Bubble Sort
console.time('Optimized Bubble Sort (35k)');
optimizedBubbleSort(testPrices);
console.timeEnd('Optimized Bubble Sort (35k)');

// Встроенный Array.prototype.sort()
console.time('Built-in .sort() (35k)');
const fastSorted = [...testPrices].sort((a, b) => a - b);
console.timeEnd('Built-in .sort() (35k)');