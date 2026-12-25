import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";

// dist/domain/gregorianCalendar.js
var MONTH_DAYS, isGregorianCalendarDay;
function init_gregorianCalendar() {
	return (init_gregorianCalendar = __esmMin((() => {
		MONTH_DAYS = [
			31,
			28,
			31,
			30,
			31,
			30,
			31,
			31,
			30,
			31,
			30,
			31
		];
		isGregorianCalendarDay = (year, month, day) => {
			const days = MONTH_DAYS[month - 1] ?? 0;
			const leapDay = month === 2 && year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
			return day >= 1 && day <= days + Number(leapDay);
		};
	})))();
}

export { init_gregorianCalendar, isGregorianCalendarDay };