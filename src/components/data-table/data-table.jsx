import { cn } from '@/lib/utils';
import * as React from 'react';

const DataTable = React.forwardRef((props, ref) => {
  const { className, children, ...rest } = props;
  return (
    <div
      ref={ref}
      className={cn(
        'shadow-table mt-6 w-full overflow-hidden !rounded-2xl',
        className,
      )}
      {...rest}
    >
      <div>{children}</div>
    </div>
  );
});
DataTable.displayName = 'DataTable';

const DataTableHeading = React.forwardRef((props, ref) => {
  const { className, children, title, ...rest } = props;
  return (
    <div
      ref={ref}
      className={cn('flex items-center justify-between gap-2 px-4 py-6', className)}
      {...rest}
    >
      <h2 className='text-foreground text-lg font-medium'>{title}</h2>
      {children}
    </div>
  );
});
DataTableHeading.displayName = 'DataTableHeading';

const DataTableContent = React.forwardRef((props, ref) => {
  const { className, children, ...rest } = props;
  return (
    <div className='overflow-x-auto'>
      <table ref={ref} className={cn('w-full table-fixed dark:bg-gray-900', className)} {...rest}>
        {children}
      </table>
    </div>
  );
});
DataTableContent.displayName = 'DataTableContent';

const DataTableHeader = React.forwardRef((props, ref) => {
  const { className, children, ...rest } = props;
  return (
    <thead ref={ref} className={cn('', className)} {...rest}>
      {children}
    </thead>
  );
});
DataTableHeader.displayName = 'DataTableHeader';

const DataTableBody = React.forwardRef((props, ref) => {
  const { className, children, ...rest } = props;
  return (
    <tbody ref={ref} className={cn('', className)} {...rest}>
      {children}
    </tbody>
  );
});
DataTableBody.displayName = 'DataTableBody';

const DataTableRow = React.forwardRef((props, ref) => {
  const { className, isHeader = false, children, ...rest } = props;
  return (
    <tr
      ref={ref}
      className={cn(
        isHeader ? '!h-12' : '!h-10 border-b border-[#F5F5F5] dark:border-[#232323]',
        className,
      )}
      {...rest}
    >
      {children}
    </tr>
  );
});
DataTableRow.displayName = 'DataTableRow';

const DataTableHead = React.forwardRef((props, ref) => {
  const { className, children, ...rest } = props;
  return (
    <th
      ref={ref}
      className={cn('text-paragraph bg-primary/6 px-4 py-4 text-left !font-semibold w-[132px]', className)}
      {...rest}
    >
      {children}
    </th>
  );
});
DataTableHead.displayName = 'DataTableHead';

const DataTableCell = React.forwardRef((props, ref) => {
  const { className, children, ...rest } = props;
  return (
    <td ref={ref} className={cn('text-paragraph w-[132px] px-4 !py-2 !font-medium', className)} {...rest}>
      {children}
    </td>
  );
});
DataTableCell.displayName = 'DataTableCell';

const DataTableFooter = React.forwardRef((props, ref) => {
  const { className, children, ...rest } = props;
  return (
    <div
      ref={ref}
      className={cn('flex items-center justify-between px-6 py-2.5', className)}
      {...rest}
    >
      {children}
    </div>
  );
});
DataTableFooter.displayName = 'DataTableFooter';

export {
  DataTable,
  DataTableBody,
  DataTableCell,
  DataTableContent,
  DataTableFooter,
  DataTableHead,
  DataTableHeader,
  DataTableHeading,
  DataTableRow,
};
