type HistoryItem = {
  text: string;
  result: boolean;
};
type HistoryListProps = {
  history: HistoryItem[];
};

function HistoryList({ history }: HistoryListProps) {
  if (history.length === 0) {
    return <p className="mt-6 text-sm text-zinc-500">No checks yet.</p>;
  }
  return (
    <div className="mt-6">
      <h2 className="mb-3 text-lg font-semibold">History</h2>

      <ul className="space-y-3">
        {history.map((item, idx) => (
          <li
            className="rounded-xl border border-zinc-800 bg-zinc-950 p-4 flex items-center justify-between"
            key={idx}>
            <span className="text-zinc-300 break-all">{item.text}</span>
            <span>{item.result ? '✅' : '❌'}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default HistoryList;
