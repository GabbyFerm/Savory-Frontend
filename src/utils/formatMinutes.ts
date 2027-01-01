/** Long times are easier to read in hours: 180 becomes "3 h" and 90 becomes "1 h 30 min" */
export const formatMinutes = (minutes: number) => {
  const hours = Math.floor(minutes / 60);
  const restMinutes = minutes % 60;

  return [hours > 0 && `${hours} h`, restMinutes > 0 && `${restMinutes} min`]
    .filter(Boolean)
    .join(" ");
};
