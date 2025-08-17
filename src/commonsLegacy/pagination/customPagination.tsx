import {
	PaginationContent,
	PaginationItem,
	PaginationPrevious,
	PaginationLink,
	PaginationEllipsis,
	PaginationNext,
	Pagination,
} from './paginationComponents';

const lastPageNumber: number = 17; //TODO: read url to get current page number
const currentPageNumber: number = 1; //TODO: read url to get current page number

const isCurrentPageCloseToLastPage = currentPageNumber + 2 > lastPageNumber;
const paginationFormat = [-1, 0, 1];
const endPaginationFormat = [0, 1, 2];

const CustomPagination: React.FC = () => {
	return (
		<Pagination>
			<PaginationContent>
				<PaginationItem>
					<PaginationPrevious
						href='#' //TODO: get to prev page/ last page if first already
						className='bg-secondaryColor rounded-full flex'
					/>
				</PaginationItem>
				<div
					className={`flex bg-secondaryColor rounded-full p-1 ${
						isCurrentPageCloseToLastPage && 'flex flex-row-reverse'
					}`}
				>
					{(currentPageNumber !== lastPageNumber && currentPageNumber !== 1
						? paginationFormat
						: endPaginationFormat
					).map((pagesOrderIndex) => (
						<PaginationItem
							key={pagesOrderIndex}
							className={`${pagesOrderIndex === 0 && 'bg-selectBlue rounded-full'}`}
						>
							<PaginationLink href='#' className={`${pagesOrderIndex === 0 && 'text-white'}`}>
								{currentPageNumber + pagesOrderIndex * (isCurrentPageCloseToLastPage ? -1 : 1)}
							</PaginationLink>
						</PaginationItem>
					))}

					<PaginationItem>
						<PaginationEllipsis />
					</PaginationItem>
					<PaginationItem>
						<PaginationLink href='#'>{isCurrentPageCloseToLastPage ? 1 : lastPageNumber}</PaginationLink>
					</PaginationItem>
				</div>
				<PaginationItem>
					<PaginationNext href='#' className='bg-secondaryColor rounded-full flex' />
				</PaginationItem>
			</PaginationContent>
		</Pagination>
	);
};

export default CustomPagination;
