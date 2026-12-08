/** Хоча б одна велика літера будь-якого алфавіту (латиниця, кирилиця тощо). */
export const UPPERCASE_LETTERS_REGEXPS = /\p{Lu}/u;

/** Хоча б один спецсимвол: усе, що не літера, не цифра і не пробіл (!, @, #, _, - тощо). */
export const SPECIAL_SYMBOLS_REGEXP = /[^\p{L}\p{N}\s]/u;
