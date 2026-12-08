export const getDateAndTime = () => {
  const dateTime = `${new Date().toLocaleDateString()} - ${new Date().toLocaleTimeString()}}`;
  return dateTime;
};
