'use client';

import {
  DataTable,
  DataTableBody,
  DataTableCell,
  DataTableContent,
  DataTableHead,
  DataTableHeader,
  DataTableRow,
} from '@/components/data-table/data-table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import React from 'react';

export function UsersTableContent() {
  const [selectedUsers, setSelectedUsers] = React.useState([]);
  const [filteredUsers, setFilteredUsers] = React.useState(users);

  // Handle select all checkbox
  const handleSelectAll = (checked) => {
    if (checked) {
      setSelectedUsers(filteredUsers.map((p) => p.id));
    } else {
      setSelectedUsers([]);
    }
  };

  // Handle individual user selection
  const handleSelectUser = (userId, checked) => {
    if (checked) {
      setSelectedUsers((prev) => [...prev, userId]);
    } else {
      setSelectedUsers((prev) => prev.filter((id) => id !== userId));
    }
  };

  return (
    <div>
      {/* control  */}
      <div className='mb-4 flex items-center sm:justify-end'>
        <Link href={'/dashboard/settings/users/add'}>
          <Button>Add User</Button>
        </Link>
      </div>
      {/* table  */}
      <DataTable className='overflow-hidden rounded-xl md:rounded-[24px] dark:bg-gray-900'>
        <DataTableContent>
          <DataTableHeader>
            <DataTableRow isHeader>
              <DataTableHead className='w-[40px] pl-5'>
                <Checkbox
                  checked={
                    filteredUsers.length > 0 && selectedUsers.length === filteredUsers.length
                  }
                  onCheckedChange={handleSelectAll}
                />
              </DataTableHead>
              <DataTableHead>User</DataTableHead>
              <DataTableHead>Status</DataTableHead>
              <DataTableHead>Role</DataTableHead>
            </DataTableRow>
          </DataTableHeader>
          <DataTableBody>
            {filteredUsers.map((user, index) => (
              <DataTableRow
                key={user.id}
                className={filteredUsers?.length === index + 1 ? 'border-none' : ''}
              >
                <DataTableCell className='h-14 w-[40px] pl-5'>
                  <Checkbox
                    checked={selectedUsers.includes(user.id)}
                    onCheckedChange={(checked) => handleSelectUser(user.id, !!checked)}
                  />
                </DataTableCell>
                <DataTableCell className='text-sm whitespace-nowrap'>{user.email}</DataTableCell>
                <DataTableCell>
                  <Badge
                    className={cn(
                      'text-sm whitespace-nowrap',
                      user.status === 'Active'
                        ? 'bg-green-500/20 text-green-500'
                        : user.status === 'Pending'
                          ? 'bg-orange-500/10 text-orange-500'
                          : '',
                    )}
                  >
                    {user.status}
                  </Badge>
                </DataTableCell>
                <DataTableCell className='text-sm whitespace-nowrap'>{user.role}</DataTableCell>
              </DataTableRow>
            ))}
          </DataTableBody>
        </DataTableContent>
      </DataTable>
    </div>
  );
}

const users = [
  {
    id: 1,
    email: 'dorcus@roadsmartsolution.com',
    status: 'Active',
    role: 'Store Owner',
  },
  {
    id: 2,
    email: 'sucrod@roadsmartsolution.com',
    status: 'Pending',
    role: 'Manager',
  },
];
