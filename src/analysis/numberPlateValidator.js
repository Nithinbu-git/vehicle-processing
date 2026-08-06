function validateIndianPlate(text) {
  if (!text) {
    return {
      numberPlate: null,
      isValid: false,
    };
  }

  // Remove spaces and special characters
  const cleaned = text
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "");

  // Standard Indian vehicle registration format
  const regex = /[A-Z]{2}[0-9]{2}[A-Z]{1,2}[0-9]{4}/;

  const match = cleaned.match(regex);

  if (!match) {
    return {
      numberPlate: null,
      isValid: false,
    };
  }

  return {
    numberPlate: match[0],
    isValid: true,
  };
}

module.exports = validateIndianPlate;