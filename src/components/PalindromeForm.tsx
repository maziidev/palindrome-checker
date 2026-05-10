type PalindromeFormProps = {
  text: string;
  onTextChange: (value: string) => void;
  onSubmit: (event: React.ChangeEvent<HTMLFormElement>) => void;
  isDisabled: boolean;
};

export default function PalindromeForm({
  text,
  onTextChange,
  onSubmit,
  isDisabled,
}: PalindromeFormProps) {
  return (
    <form action="" className="space-y-4" onSubmit={onSubmit}>
      <input
        type="text"
        value={text}
        onChange={(e) => {
          onTextChange(e.target.value);
        }}
        className="w-full rounded-xl border border-zinc-700 bg-zinc-800 px-4 py-3 outline-none focus:border-zinc-500"
        placeholder="Enter text..."
      />

      <button
        disabled={isDisabled}
        type="submit"
        className={`
  w-full
  rounded-xl
  py-3
  font-semibold
  transition
  ${
    isDisabled
      ? 'bg-zinc-700 cursor-not-allowed'
      : 'bg-blue-600 hover:bg-blue-500 active:scale-[0.99]'
  }
`}>
        Check Palindrome
      </button>
    </form>
  );
}
