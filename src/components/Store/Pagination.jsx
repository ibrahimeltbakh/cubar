export default function Pagination({
  totalPages,
  setCurrentPage,
  currentPage,
}) {
  return (
    <div className="flex items-center justify-center gap-2">
      <button
        className={`px-3 py-1 rounded border ${
          currentPage === 1
            ? "text-[#A3A3A3] border-[#D0D0D2] cursor-not-allowed"
            : "text-black border-[var(--main-color)]"
        }`}
        onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
        disabled={currentPage === 1}>
        Prev
      </button>
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
        <button
          key={page}
          className={`px-3 py-1 rounded border ${
            page === currentPage
              ? "bg-[var(--main-color)] text-white border-[var(--main-color)]"
              : "text-black border-[var(--main-color)]"
          }`}
          onClick={() => setCurrentPage(page)}>
          {page}
        </button>
      ))}
      <button
        className={`px-3 py-1 rounded border ${
          currentPage === totalPages
            ? "text-[#A3A3A3] border-[#D0D0D2] cursor-not-allowed"
            : "text-black border-[var(--main-color)]"
        }`}
        onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
        disabled={currentPage === totalPages}>
        Next
      </button>
    </div>
  );
}
