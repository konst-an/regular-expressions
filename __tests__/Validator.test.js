import Validator from '../src/Validator';

test('Корректное имя пользователя', () => {
    const validator = new Validator();
    expect(validator.validateUsername('User123Name')).toBe(true);
});

test('Ошибка: если есть запрещённые символы', () => {
    const validator = new Validator();
    expect(validator.validateUsername('User@123')).toBe(false);
});

test('Ошибка: имя пользователя начинается не с буквы', () => {
    const validator = new Validator();
    expect(validator.validateUsername('1User')).toBe(false);
});

test('Ошибка: имя пользователя заканчивается не буквой ', () => {
    const validator = new Validator();
    expect(validator.validateUsername('User_')).toBe(false);
});

test('Ошибка: более трёх цифр подряд', () => {
    const validator = new Validator();
    expect(validator.validateUsername('User1234Name')).toBe(false);
});

