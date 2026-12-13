import Button from "./Button";

/** Simple numbered pagination. Wire onPageChange to your fetch. */
export default function Pagination({ currentPage = 1, totalPages = 1, onPageChange }) {
  if (totalPages <= 1) return null;
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav aria-label="Pagination" className="mt-7 flex flex-wrap justify-center gap-2">
      <Button variant="outline" iconOnly aria-label="Previous page" disabled={currentPage === 1} onClick={() => onPageChange?.(currentPage - 1)}>
        ‹
      </Button>
      {pages.map((page) => (
        <Button
          key={page}
          variant={page === currentPage ? "primary" : "outline"}
          iconOnly
          aria-current={page === currentPage ? "page" : undefined}
          onClick={() => onPageChange?.(page)}
        >
          {page}
        </Button>
      ))}
      <Button variant="outline" iconOnly aria-label="Next page" disabled={currentPage === totalPages} onClick={() => onPageChange?.(currentPage + 1)}>
        ›
      </Button>
    </nav>
  );
}
