
import React from 'react';
import { Pagination } from 'react-bootstrap';

function Paginacion({ totalItems, itemsPerPage, currentPage, onPageChange }) {
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  const renderPaginationItems = () => {
    const items = [];
    const maxPageNumbersToShow = 5; 

    items.push(
      <Pagination.Item key={1} active={1 === currentPage} onClick={() => onPageChange(1)}>
        1
      </Pagination.Item>
    );

    if (currentPage > maxPageNumbersToShow - 2 && totalPages > maxPageNumbersToShow) {
      items.push(<Pagination.Ellipsis key="ellipsis-start" />);
    }

    let startPage = Math.max(2, currentPage - Math.floor(maxPageNumbersToShow / 2) + 1);
    let endPage = Math.min(totalPages - 1, currentPage + Math.floor(maxPageNumbersToShow / 2));

    if (currentPage < maxPageNumbersToShow - 1 && totalPages > maxPageNumbersToShow) {
        endPage = maxPageNumbersToShow - 1;
    } else if (currentPage > totalPages - (maxPageNumbersToShow - 2) && totalPages > maxPageNumbersToShow) {
        startPage = totalPages - (maxPageNumbersToShow - 2);
    }
    
    startPage = Math.max(2, startPage);

    endPage = Math.min(totalPages - 1, endPage);


    for (let number = startPage; number <= endPage; number++) {
        items.push(
            <Pagination.Item key={number} active={number === currentPage} onClick={() => onPageChange(number)}>
                {number}
            </Pagination.Item>
        );
    }


    if (currentPage < totalPages - (maxPageNumbersToShow - 2) && totalPages > maxPageNumbersToShow) {
      items.push(<Pagination.Ellipsis key="ellipsis-end" />);
    }


    if (totalPages > 1 && !items.some(item => item.key === totalPages)) { 
      items.push(
        <Pagination.Item key={totalPages} active={totalPages === currentPage} onClick={() => onPageChange(totalPages)}>
          {totalPages}
        </Pagination.Item>
      );
    }
    
    return items;
  };

  if (totalPages <= 1) {
    return null; 
  }

  return (
    <div className="d-flex justify-content-center my-4">
      <Pagination>
        <Pagination.First onClick={() => onPageChange(1)} disabled={currentPage === 1} />
        <Pagination.Prev onClick={() => onPageChange(currentPage - 1)} disabled={currentPage === 1} />

        {renderPaginationItems()}

        <Pagination.Next onClick={() => onPageChange(currentPage + 1)} disabled={currentPage === totalPages} />
        <Pagination.Last onClick={() => onPageChange(totalPages)} disabled={currentPage === totalPages} />
      </Pagination>
    </div>
  );
}

export default Paginacion;