export function AddProductButton({
  onClick,
  label,
}: {
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      onClick={onClick}
      className="px-4 py-2.5 bg-gradient-to-r from-blue-600 to-blue-500 text-white font-medium rounded-md shadow-sm hover:from-blue-700 hover:to-blue-600 transition flex items-center gap-1.5 text-sm cursor-pointer whitespace-nowrap"
    >
      <span className="text-base">+</span>
      {label}
    </button>
  );
}