const { dataTimeZone } = require("../data-time");
const { catalogError } = require("./catalog");

const DAY_MS = 86_400_000;
const FULL_PREPARATION_DAYS = 30;

function fullSchedule({ eventDate, eventDays = 1, timeZone }, { annual = false } = {}) {
  if (typeof eventDate !== "string" || !/^20\d{2}-\d{2}-\d{2}$/.test(eventDate)) {
    throw catalogError("Indica la fecha del evento.");
  }
  const date = new Date(eventDate + "T00:00:00.000Z");
  if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== eventDate) {
    throw catalogError("La fecha del evento no es válida.");
  }
  if (!Number.isSafeInteger(eventDays) || eventDays < 1) throw catalogError("Indica cuántos días dura el evento.");
  if (annual && eventDays !== 1) throw catalogError("El beneficio anual Business incluye un día de Full 300.");
  if (eventDays > (Date.UTC(9999, 11, 31) - date.getTime()) / DAY_MS || (timeZone !== undefined && typeof timeZone !== "string")) {
    throw catalogError("Revisa los días y la zona horaria del evento.");
  }
  const zone = dataTimeZone(timeZone);
  const formatter = new Intl.DateTimeFormat("en-CA", { year: "numeric", month: "2-digit", day: "2-digit", timeZone: zone });
  const localDate = (instant) => {
    const parts = formatter.formatToParts(instant);
    const year = parts.find(({ type }) => type === "year").value;
    const month = parts.find(({ type }) => type === "month").value.padStart(2, "0");
    const day = parts.find(({ type }) => type === "day").value.padStart(2, "0");
    return year + "-" + month + "-" + day;
  };
  function startOfDay(dayOffset) {
    const utcDay = date.getTime() + dayOffset * DAY_MS;
    const expected = new Date(utcDay).toISOString().slice(0, 10);
    let earlier = utcDay - DAY_MS;
    let later = utcDay + DAY_MS;
    // Find the first instant of the local date, including transitions at midnight.
    while (later - earlier > 1) {
      const middle = Math.floor((earlier + later) / 2);
      if (localDate(middle) < expected) earlier = middle;
      else later = middle;
    }
    return new Date(later);
  }
  const starts = startOfDay(0);
  if (localDate(starts) !== eventDate) throw catalogError("Esa fecha no existe en la zona horaria del evento.");
  return { eventDate, eventDays, timeZone: zone, starts, ends: startOfDay(eventDays), preparesAt: startOfDay(-FULL_PREPARATION_DAYS) };
}

module.exports = { fullSchedule };
