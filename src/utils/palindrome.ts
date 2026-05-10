export function isPalindrome(text: string) {
  const cleanedText = text.toLowerCase().replace(/[^a-z0-9]/g, '');
  const reversedText = cleanedText.split('').reverse().join('');

  return cleanedText === reversedText;
}
