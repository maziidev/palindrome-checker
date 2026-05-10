import { useState } from 'react';
import HistoryList from './components/HistoryList';
import PalindromeForm from './components/PalindromeForm';
import ResultCard from './components/ResultCard';
import { isPalindrome } from './utils/palindrome';

export default function App() {
  const [text, setText] = useState('');
  const [result, setResult] = useState<boolean | null>(null);
  const trimmedText = text.trim();
  const isEmpty = trimmedText === '';
  const characterCount = trimmedText.length;
  const [history, setHistory] = useState<
    {
      text: string;
      result: boolean;
    }[]
  >([]);

  function handleSubmit(event: React.ChangeEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isEmpty) {
      return;
    }

    const palindromeResult = isPalindrome(text);
    setResult(palindromeResult);
    setText('');
    setHistory((prevHist) => {
      return [{ text: trimmedText, result: palindromeResult }, ...prevHist];
    });
  }
  return (
    <main className="min-h-screen bg-zinc-950 text-white flex items-center justify-center p-6">
      <section className="w-full max-w-xl rounded-2xl bg-zinc-900 border border-zinc-800 p-8 shadow-2xl">
        <h1 className="text-4xl font-bold tracking-tight mb-3">
          Palindrome Checker
        </h1>

        <p className="text-zinc-400 mb-8">
          Check whether a word or sentence reads the same forward and backward.
        </p>

        <PalindromeForm
          text={text}
          onTextChange={setText}
          onSubmit={handleSubmit}
          isDisabled={isEmpty}
        />
        <p className="mt-4 text-sm text-zinc-500">
          Characters: {characterCount}
        </p>
        {result !== null && <ResultCard result={result} />}

        <HistoryList history={history} />
      </section>
    </main>
  );
}
