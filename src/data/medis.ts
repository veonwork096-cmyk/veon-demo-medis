// All facts on the page come from veon/client.json (ids in comments). Nothing here is invented.

export const phone = { display: "0 800 50 17 50", href: "tel:0800501750" }; // company.contacts.phones
export const email = { display: "info@medis.com.ua", href: "mailto:info@medis.com.ua" }; // company.contacts.emails
export const telegram = { handle: "@Lab_Medis_bot", href: "https://t.me/Lab_Medis_bot" }; // company.contacts.messengers
export const socials = [
  { label: "Instagram", href: "https://www.instagram.com/medis_lab/" },
  { label: "YouTube", href: "https://www.youtube.com/@laboratoryMeDis" },
]; // socials (allowed by the project lead for the demo)
export const hours = ["Пн–Пт 07:00–20:00", "Сб 08:00–20:00", "Нд 08:00–17:00"]; // company.contacts.hours
export const legal = {
  name: "ПП «МЕДІС»",
  fullName: "Приватне підприємство «МЕДІС»",
  edrpou: "30203135",
  postalCode: "79019",
  city: "Львів",
  street: "вул. Куліша, 47/1А",
  license: "АЕ №571840 від 25.12.2014",
}; // C-006

// company.geography (C-004): 50 settlements, Lviv first with 33 branches.
export const lvivBranches = 33;
export const cities: string[] = [
  "Львів", "Бережани", "Болехів", "Борислав", "Броди", "Брюховичі", "Буськ", "Великий Любінь", "Великі Мости",
  "Винники", "Городок", "Давидів", "Делятин", "Дрогобич", "Жидачів", "Жовква", "Жовтанці", "Завадівка",
  "Заліщики", "Зимна Вода", "Золочів", "Івано-Франківськ", "Кам’янка-Бузька", "Коломия", "Комарно", "Красне",
  "Моршин", "Мостиська", "Новий Розділ", "Новояворівськ", "Перемишляни", "Пустомити", "Радехів", "Рогатин",
  "Рудки", "Рудно", "Самбір", "Сколе", "Снятин", "Сокаль", "Сокільники", "Стрий", "Судова Вишня", "Східниця",
  "Тернопіль", "Трускавець", "Турка", "Чортків", "Шептицький", "Яворів",
];

// company.products_services — 12 categories.
export const categories = [
  "ТОП-50", "Жіночі аналізи", "Чоловічі аналізи", "Біохімічні дослідження", "Генетичні дослідження",
  "Цитологічні дослідження", "Мікробіологічні дослідження", "Моніторинг лікарських препаратів", "Онкомаркери",
  "Показники згортання крові", "Ургентні аналізи", "Діагностика інфекційних захворювань",
];

// C-007, C-016: online price (−10%), regular price, term, code where published.
export interface Analysis { name: string; online: string; regular: string; term: string; code?: string; }
export const featured: Analysis = { name: "Загальний аналіз крові (ЗАК), автоматизований", online: "252", regular: "280", term: "1 день" };
export const analyses: Analysis[] = [
  { name: "D-димери", online: "315", regular: "350", term: "1 день", code: "123" },
  { name: "HBsAg", online: "490,50", regular: "545", term: "1 день", code: "083" },
  { name: "17-ОНР", online: "315", regular: "350", term: "4 дні" },
];

// C-015
export const homeVisit = { lviv: "450", region: "350" };

// C-009
export const clinics = [
  { name: "Медичний центр Мрія", town: "Дрогобич" },
  { name: "Центр сімейної медицини Турбота", town: "Славське" },
  { name: "MEDHALL", town: "Долина" },
  { name: "Дитяча клініка «Малеча»", town: "Борислав" },
  { name: "Клініка Медок", town: "Івано-Франкове" },
  { name: "StepMed", town: "Пустомити" },
  { name: "Desnytsia Med", town: "Самбір" },
];

export const note = "Розділ у розробці";
