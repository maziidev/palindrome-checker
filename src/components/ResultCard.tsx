type ResultCardProps = {
  result: boolean;
};

export default function ResultCard({ result }: ResultCardProps) {
  return (
    <div
      className={`
      mt-6
      rounded-xl
      p-4
      text-center
      font-medium
      ${
        result ? 'bg-green-500/20 text-green-300' : 'bg-red-500/20 text-red-300'
      }
    `}>
      {result ? '✅ This is a palindrome' : '❌ Not a palindrome'}
    </div>
  );
}
