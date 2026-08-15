
document.addEventListener("DOMContentLoaded", () => {
  const persianNumbers = "۰۱۲۳۴۵۶۷۸۹";

  function convertNumbers(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      node.nodeValue = node.nodeValue.replace(
        /\d/g,
        number => persianNumbers[number]
      );
      return;
    }

    if (
      node.nodeType === Node.ELEMENT_NODE &&
      !["SCRIPT", "STYLE", "TEXTAREA", "INPUT"].includes(node.tagName)
    ) {
      node.childNodes.forEach(convertNumbers);
    }
  }

  convertNumbers(document.body);
});

