export function getCalendarDays(year: number, month: number): Date[] {
  const firstDayOfMonth = new Date(year, month, 1);

  // Pazartesi başlangıçlı takvim için boş hücre sayısı
  const firstDay = (firstDayOfMonth.getDay() + 6) % 7;

  // Takvimde gösterilecek ilk tarih
  const calendarStartDate = new Date(year, month, 1 - firstDay);

  const days: Date[] = [];

  // 6 haftalık, toplam 42 günlük takvim
  for (let i = 0; i < 42; i++) {
    const date = new Date(calendarStartDate);
    date.setDate(calendarStartDate.getDate() + i);

    days.push(date);
  }

  return days;
}
