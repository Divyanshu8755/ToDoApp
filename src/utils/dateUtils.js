export function getWeekRange(dateString) {
    const date = new Date(dateString); 
    const day = date.getDay();
  
    const diffToMonday = day === 0 ? -6 : 1 - day;
    const startOfWeek = new Date(date);
    startOfWeek.setDate(date.getDate() + diffToMonday);
  
    const endOfWeek = new Date(startOfWeek);
    endOfWeek.setDate(startOfWeek.getDate() + 6);
  
    const format = (d) =>
      d.toLocaleDateString("en-US", { month: "short", day: "2-digit" });
  
    return {
      start: format(startOfWeek),
      end: format(endOfWeek),
      label: `${format(startOfWeek)} - ${format(endOfWeek)}`,
    };
  }
  