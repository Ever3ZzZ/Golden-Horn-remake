/**
 * Единая точка правды для контактных данных сайта.
 * Раньше телефон был «зашит» в HTML в пяти местах (и в одном месте — с опечаткой).
 * Теперь меняем в одном файле — обновляется везде.
 */
export const SITE = {
  name: "Goldenhorn Cafe & Bistro",
  city: "Würzburg",
  addressLine1: "Mainzer Straße 21",
  addressLine2: "97084 Würzburg",
  phoneDisplay: "068 096 241 958",
  /** Для ссылки tel: номер без пробелов */
  phoneHref: "tel:068096241958",
  logo: "/assets/logo.png",
  openingHours: {
    closedDay: "Montag Ruhetag",
    regular: "Dienstag - Sonntag 10:00 - 22:00 Uhr",
    pickup: "Täglich von 11:30 - 22:00 Uhr",
  },
  mapsEmbedUrl:
    "https://www.google.com/maps?q=Goldenhorn%20Cafe%20%26%20Bistro%20Mainzer%20Stra%C3%9Fe%2021%2097702%20Würzburg&output=embed",
} as const;
