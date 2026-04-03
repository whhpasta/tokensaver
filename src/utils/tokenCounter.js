function countTokens(text) {
  const encoder = new TextEncoder();
  const bytes = encoder.encode(text);
  return Math.ceil(bytes.length / 4);
}

module.exports = {
  countTokens
};