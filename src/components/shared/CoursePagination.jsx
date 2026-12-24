"use client"
import { Pagination } from '@heroui/react';
import Link from 'next/link';


const CoursePagination = ({data}) => {
    const page=data.page;
    const totalPages=data.totalPages
    const pages=[];
    for(let i=1; i<=totalPages;i++){
        pages.push(i)
    }
    console.log(pages);
    return (
         <Pagination size="sm">
          
          <Pagination.Content>
            <Pagination.Item>
              <Pagination.Previous 
                isDisabled={page === 1}
              
              >
                <Link className='flex items-center' href={`/courses?page=${page-1}`}>
                <Pagination.PreviousIcon />
                Prev</Link>
              </Pagination.Previous>
            </Pagination.Item>
            {pages.map((p) => (
              <Pagination.Item key={p}>
                <Link href={`/courses?page=${p}`}>
                    <Pagination.Link isActive={p === page}>
                  {p}
                </Pagination.Link>
                </Link>
              </Pagination.Item>
            ))}
            <Pagination.Item>
              <Pagination.Next
                isDisabled={page === totalPages}
                
              >
               <Link className='flex items-center' href={`/courses?page=${page+1}`}>
                 Next
                <Pagination.NextIcon />
               </Link>
              </Pagination.Next>
            </Pagination.Item>
          </Pagination.Content>
        </Pagination>
    );
};

export default CoursePagination;