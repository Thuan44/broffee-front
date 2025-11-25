import * as React from 'react';

// Small shadcn-style table primitives used across pages

export const Table = ({ className, children, ...props }: React.HTMLAttributes<HTMLTableElement>) => (
  // keep table itself neutral and let outer container control rounded corners / background
  <table className={`w-full text-sm bg-transparent ${className ?? ''}`} {...props}>
    {children}
  </table>
);

export const TableHeader = ({ children, className, ...props }: React.HTMLAttributes<HTMLTableSectionElement>) => (
  <thead className={`bg-gray-50/60 text-left text-sm text-gray-700 ${className ?? ''}`} {...props}>
    {children}
  </thead>
);

export const TableBody = ({ children, className, ...props }: React.HTMLAttributes<HTMLTableSectionElement>) => (
  <tbody className={`divide-y divide-gray-100/60 ${className ?? ''}`} {...props}>
    {children}
  </tbody>
);

export const TableRow = ({ children, className, ...props }: React.HTMLAttributes<HTMLTableRowElement>) => (
  <tr className={`border-transparent text-gray-700 ${className ?? ''}`} {...props}>
    {children}
  </tr>
);

export const TableHead = ({ children, className, ...props }: React.ThHTMLAttributes<HTMLTableCellElement>) => (
  <th className={`px-4 py-3 text-sm text-gray-700 ${className ?? ''}`} {...props}>
    {children}
  </th>
);

export const TableCell = ({ children, className, ...props }: React.TdHTMLAttributes<HTMLTableCellElement>) => (
  <td className={`px-4 py-3 text-sm text-gray-600 ${className ?? ''}`} {...props}>
    {children}
  </td>
);

export default Table;
