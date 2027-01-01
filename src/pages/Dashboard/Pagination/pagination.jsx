import ReactPaginate from "react-paginate";
import "./pagination.css";

/**
 * Reusable pager.
 *
 * @param {number}   page            current page (1-based)
 * @param {number}   pageCount       total number of pages
 * @param {function} onPageChange    (nextPage: number) => void
 * @param {number}   [marginPages]   pages shown at the edges (default 1)
 * @param {number}   [pageRange]     pages shown around current (default 1)
 */
export default function PaginatedItems({
  page,
  pageCount,
  onPageChange,
  marginPages = 2,
  pageRange = 1,
}) {
  // react-paginate is 0-based internally; we expose 1-based to the parent
  const handlePageClick = (event) => {
    onPageChange(event.selected + 1);
  };

  if (pageCount <= 1) return null;

  return (
    <ReactPaginate
      breakLabel="..."
      nextLabel="next ›"
      previousLabel="‹ prev"
      onPageChange={handlePageClick}
      pageRangeDisplayed={pageRange}
      marginPagesDisplayed={marginPages}
      pageCount={pageCount}
      forcePage={page - 1}
      renderOnZeroPageCount={null}
      containerClassName="pagination"
      pageLinkClassName="page-link"
      previousLinkClassName="page-link"
      nextLinkClassName="page-link"
      breakLinkClassName="page-link"
      activeClassName="active"
      disabledClassName="disabled"
    />
  );
}