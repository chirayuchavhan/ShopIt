import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from "react-router-dom";
import ReactPaginate from "react-paginate";

const CustomPagination = ({ resPerPage, filteredProductsCount }) => {
    const [currentPage, setCurrentPage] = useState(1);
    const [searchParams, setSearchParams] = useSearchParams();
    const navigate = useNavigate();
    
    const page = Number(searchParams.get("page")) || 1;

    useEffect(() => {
        setCurrentPage(page);
    }, [page]);

    const handlePageClick = (event) => {
        const newPage = event.selected + 1; // react-paginate is 0-indexed
        setCurrentPage(newPage);
        
        // Update URL params
        const newSearchParams = new URLSearchParams(searchParams);
        newSearchParams.set("page", newPage.toString());
        navigate(`?${newSearchParams.toString()}`, { replace: true });
    };

    const pageCount = Math.ceil(filteredProductsCount / resPerPage);

    return (
        <div className='d-flex justify-content-center my-5'>
            {filteredProductsCount > resPerPage && (
                <ReactPaginate
                    breakLabel="..."
                    nextLabel="Next >"
                    onPageChange={handlePageClick}
                    pageRangeDisplayed={5}
                    pageCount={pageCount}
                    previousLabel="< Prev"
                    renderOnZeroPageCount={null}
                    containerClassName="pagination"
                    pageClassName="page-item"
                    pageLinkClassName="page-link"
                    previousClassName="page-item"
                    previousLinkClassName="page-link"
                    nextClassName="page-item"
                    nextLinkClassName="page-link"
                    activeClassName="active"
                    forcePage={currentPage - 1} // react-paginate is 0-indexed
                />
            )}
        </div>
    );
};

export default CustomPagination;
