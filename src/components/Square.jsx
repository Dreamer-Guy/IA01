export default function Square({ value, onClick, isWinningSquare }) {
  return (
    <button
      onClick={onClick}
      className={`w-20 h-20 border border-gray-400 text-2xl font-bold flex items-center justify-center 
        ${isWinningSquare ? 'bg-yellow-300 text-3xl text-cyan-500' : 'bg-white hover:bg-gray-100'} 
        transition-colors duration-200`}
    >
        {value}
    </button>
  );
}
