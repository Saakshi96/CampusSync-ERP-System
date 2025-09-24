// utils/dateFormatter.js
export const formatDate = async(isoDate, format = "dd-mm-yyyy") => {
  if (!isoDate) return "";

  const date = new Date(isoDate);
  if (isNaN(date)) return "";

  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0"); // month is 0-based
  const year = date.getFullYear();

  switch (format) {
    case "dd-mm-yyyy":
      return `${day}-${month}-${year}`;
    case "mm-dd-yyyy":
      return `${month}-${day}-${year}`;
    case "yyyy-mm-dd":
      return `${year}-${month}-${day}`;
    case "full":
      return date.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      });
    default:
      return `${day}-${month}-${year}`;
  }
};
