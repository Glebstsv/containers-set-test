import { Team } from '../src/team';

const character1 = { name: 'Воин' };
const character2 = { name: 'Маг' };
const character3 = { name: 'Лучник' };

describe('Класс Team', () => {
  let team;

  beforeEach(() => {
    team = new Team();
  });

  test('Создание пустой команды', () => {
    expect(team.members.size).toBe(0);
  });

  test('Добавление персонажа в команду', () => {
    team.add(character1);
    expect(team.members.size).toBe(1);
    expect(team.members.has(character1)).toBe(true);
  });

  test('Ошибка при добавлении дубликата персонажа', () => {
    team.add(character1);
    expect(() => team.add(character1)).toThrow('Персонаж уже добавлен в команду');
  });

  test('Добавление нескольких уникальных персонажей', () => {
    team.addAll(character1, character2, character3);
    expect(team.members.size).toBe(3);
  });

  test('Игнорирование дубликатов при массовом добавлении', () => {
    team.addAll(character1, character2, character1, character3);
    expect(team.members.size).toBe(3);
  });

  test('Преобразование в массив', () => {
    team.addAll(character1, character2, character3);
    const array = team.toArray();
    
    expect(Array.isArray(array)).toBe(true);
    expect(array.length).toBe(3);
    expect(array).toContain(character1);
    expect(array).toContain(character2);
    expect(array).toContain(character3);
  });

  test('Преобразование пустой команды в массив', () => {
    const array = team.toArray();
    expect(Array.isArray(array)).toBe(true);
    expect(array.length).toBe(0);
  });
});