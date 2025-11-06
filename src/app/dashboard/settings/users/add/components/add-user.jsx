'use client';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Modal, ModalBody, ModalFooter, ModalHeader } from '@/components/ui/modal';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { InfoIcon, PlusCircle, Search } from 'lucide-react';
import { useState } from 'react';

export function AddUserContent() {
  const [authOption, setAuthOption] = useState('required');
  const [roleOpen, setRoleOpen] = useState(false);
  const [permissionOpen, setPermissionOpen] = useState(false);
  const [selectedRole, setSelectedRole] = useState('Assign');
  const [selectedPermission, setSelectedPermission] = useState([]);
  const [createNewRoleModal, setCreateNewRoleModal] = useState(false);

  return (
    <div className='mt-8 space-y-8'>
      {/* Emails Section */}
      <div className='card-box dark:border-gray-900 dark:bg-slate-800'>
        <h3 className='text-heading mb-2 text-sm font-medium'>Emails</h3>
        <Input className='w-full' placeholder='' />
      </div>

      {/* Roles Section */}
      <div className='card-box relative dark:border-gray-900 dark:bg-slate-800'>
        <h3 className='text-heading mb-1 text-sm font-medium'>Roles</h3>
        <p className='text-paragraph mb-4 text-sm'>Assign roles to grant user actions.</p>

        <Button
          variant='outline'
          size='sm'
          className='text-paragraph border-border/50 flex h-[45px] w-full justify-start border font-semibold'
          onClick={() => setRoleOpen(!roleOpen)}
        >
          <PlusCircle className='text-paragraph mr-1 h-4 w-4' />
          {selectedRole}
        </Button>

        {roleOpen && (
          <div className='-mt-12 w-full overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-800'>
            <div className='border-b border-gray-200 p-1 dark:border-slate-700'>
              <div className='relative'>
                <Search className='absolute top-2.5 left-2.5 h-4 w-4 text-gray-400 dark:text-gray-500' />
                <Input
                  type='search'
                  placeholder='Search'
                  className='border-none bg-white pl-9 text-sm dark:bg-slate-800'
                />
              </div>
            </div>

            <div>
              {roles.map((role, index) => (
                <div
                  key={`role-${index}`}
                  className='cursor-pointer p-4 py-2 hover:bg-gray-50 dark:hover:bg-slate-700/50'
                  onClick={() => {
                    setSelectedRole(role.title);
                    setRoleOpen(false);
                  }}
                >
                  <h3 className='mb-1 text-sm font-medium text-gray-900 dark:text-gray-100'>
                    {role.title}
                  </h3>
                  <p className='text-sm text-gray-500 dark:text-gray-400'>{role.description}</p>
                </div>
              ))}
            </div>

            <div className='border-t border-gray-200 p-2 dark:border-slate-700'>
              <Button
                variant='ghost'
                className='text-heading w-full justify-start text-sm font-medium'
                onClick={() => setCreateNewRoleModal(true)}
              >
                <PlusCircle className='text-heading mr-2 h-4 w-4' />
                Create new role
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Permission Section */}
      <div className='card-box relative dark:border-gray-900 dark:bg-slate-800'>
        <h3 className='text-heading mb-1 text-sm font-medium'>Permission Summary</h3>
        <p className='text-paragraph mb-4 text-sm'>
          An aggregated list of permissions from all assigned custom roles.
        </p>

        <Button
          variant='outline'
          size='sm'
          className='text-paragraph border-border/50 flex h-[45px] w-full justify-start border font-semibold'
          onClick={() => setPermissionOpen(!permissionOpen)}
        >
          <PlusCircle className='text-paragraph mr-1 h-4 w-4' />
          Assign Permission
        </Button>

        {permissionOpen && (
          <div className='-mt-12 w-full overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-800'>
            <div className='border-b border-gray-200 p-1 dark:border-slate-700'>
              <div className='relative'>
                <Search className='absolute top-2.5 left-2.5 h-4 w-4 text-gray-400 dark:text-gray-500' />
                <Input
                  type='search'
                  placeholder='Search'
                  className='border-none bg-white pl-9 text-sm dark:bg-slate-800'
                />
              </div>
            </div>

            <div>
              <Accordion type='multiple' collapsible className='w-full' defaultValue='item-0'>
                {permissions.map((permission, index) => (
                  <AccordionItem value={`item-${index}`} key={`perm-${index}`}>
                    <AccordionTrigger className='bg-neutral-100 px-4 dark:bg-gray-900'>
                      <div className='flex w-full items-center justify-between'>
                        <div className='flex items-center gap-2'>
                          <Checkbox />
                          <span>{permission.title}</span>
                        </div>
                        <span>0/{permission.sections.length}</span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className='flex flex-col gap-4 p-4 pl-10 text-balance'>
                      {permission.sections.map((section, secIndex) => (
                        <>
                          {Array.isArray(section) ? (
                            section.map((subSection, subIndex) => (
                              <div
                                key={`${subSection}-${section}`}
                                className='ml-5 flex items-center gap-2'
                              >
                                <Checkbox id={subSection} />
                                <Label htmlFor={subSection} className='ml-2 !text-sm !font-medium'>
                                  {subSection}
                                </Label>
                              </div>
                            ))
                          ) : (
                            <div
                              key={`${permission.title}-${section}`}
                              className='flex items-center gap-2'
                            >
                              <Checkbox id={section} />
                              <Label htmlFor={section} className='ml-2 !text-sm !font-medium'>
                                {section}
                              </Label>
                            </div>
                          )}
                        </>
                      ))}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        )}
      </div>

      {/* Two-step authentication Section */}
      <div className='card-box dark:border-gray-900 dark:bg-slate-800'>
        <h3 className='text-heading mb-1 text-sm font-medium'>Two-step authentication</h3>
        <p className='text-paragraph mb-4 text-sm'>
          Adds extra security by requiring this user to log in with two-step authentication.
        </p>

        <RadioGroup value={authOption} onValueChange={setAuthOption} className='space-y-3'>
          <div className='flex items-start gap-2'>
            <RadioGroupItem value='required' id='required' className='mt-1' />
            <div className='grid gap-1'>
              <Label htmlFor='required' className='text-sm font-medium'>
                Two-step authentication is required
              </Label>
              <p className='text-sm text-gray-500 dark:text-gray-400'>
                This user must use two-step authentication.
              </p>
            </div>
          </div>

          <div className='flex items-start gap-2'>
            <RadioGroupItem value='not-required' id='not-required' className='mt-1' />
            <div className='grid gap-1'>
              <Label htmlFor='not-required' className='text-sm font-medium'>
                Two-step authentication is not required
              </Label>
              <p className='text-sm text-gray-500 dark:text-gray-400'>
                This user can choose to use two-step authentication.
              </p>
            </div>
          </div>
        </RadioGroup>

        <div className='bg-primary/10 mt-4 flex items-start gap-2 rounded-md p-3'>
          <InfoIcon className='text-primary mt-0.5 h-5 w-5 flex-shrink-0' />
          <p className='text-primary text-sm'>
            Two-step authentication is only required when users log in through a browser. It is not
            required when users log in to the POS app or the Shopify mobile app.
          </p>
        </div>
      </div>

      {/* create new role modal  */}
      <Modal
        isOpen={createNewRoleModal}
        onClose={() => setCreateNewRoleModal(false)}
        contentClassName={'lg:max-w-[921px] w-full'}
      >
        <ModalHeader
          title='Create new role'
          className='border-border/50 border-b bg-gray-100 px-10 text-lg font-semibold dark:bg-gray-900'
        />

        <ModalBody className='space-y-4'>
          {/* role name & description  */}
          <div className='card-box space-y-4'>
            <div>
              <Label htmlFor='role-name' className='text-heading mb-2 !text-sm !font-medium'>
                Name
              </Label>
              <Input id='role-name' className='w-full' />
            </div>
            <div>
              <Label htmlFor='role-desc' className='text-heading mb-2 !text-sm !font-medium'>
                Description
              </Label>
              <Input id='role-desc' className='w-full' />
            </div>
          </div>
          {/* Permission Section */}
          <div className='card-box relative dark:border-gray-900 dark:bg-slate-800'>
            <h3 className='text-heading mb-1 text-lg font-medium'>Permission Summary</h3>
            <p className='text-paragraph mb-4 text-sm'>
              An aggregated list of permissions from all assigned custom roles.
            </p>
            <Button
              variant='outline'
              size='sm'
              className='text-paragraph border-border/50 flex h-[45px] w-full justify-start border font-semibold'
              onClick={() => setPermissionOpen(!permissionOpen)}
            >
              <PlusCircle className='text-paragraph mr-1 h-4 w-4' />
              Assign Permission
            </Button>
            {/* {permissionOpen && ( */}
            <div className='-mt-12 w-full overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-800'>
              <div className='border-b border-gray-200 p-1 dark:border-slate-700'>
                <div className='relative'>
                  <Search className='absolute top-2.5 left-2.5 h-4 w-4 text-gray-400 dark:text-gray-500' />
                  <Input
                    type='search'
                    placeholder='Search'
                    className='border-none bg-white pl-9 text-sm dark:bg-slate-800'
                  />
                </div>
              </div>

              <div>
                <Accordion type='multiple' collapsible className='w-full' defaultValue='item-0'>
                  {permissions.map((permission, index) => (
                    <AccordionItem value={`item-${index}`} key={`perm-${index}`}>
                      <AccordionTrigger className='bg-neutral-100 px-4 dark:bg-gray-900'>
                        <div className='flex w-full items-center justify-between'>
                          <div className='flex items-center gap-2'>
                            <Checkbox />
                            <span>{permission.title}</span>
                          </div>
                          <span>0/{permission.sections.length}</span>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className='flex flex-col gap-4 p-4 pl-10 text-balance'>
                        {permission.sections.map((section, secIndex) => (
                          <>
                            {Array.isArray(section) ? (
                              section.map((subSection, subIndex) => (
                                <div
                                  key={`${subSection}-${section}`}
                                  className='ml-5 flex items-center gap-2'
                                >
                                  <Checkbox id={subSection} />
                                  <Label
                                    htmlFor={subSection}
                                    className='ml-2 !text-sm !font-medium'
                                  >
                                    {subSection}
                                  </Label>
                                </div>
                              ))
                            ) : (
                              <div
                                key={`${permission.title}-${section}`}
                                className='flex items-center gap-2'
                              >
                                <Checkbox id={section} />
                                <Label htmlFor={section} className='ml-2 !text-sm !font-medium'>
                                  {section}
                                </Label>
                              </div>
                            )}
                          </>
                        ))}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </div>
            {/* )} */}
          </div>
          <div className='card-box bg-white dark:bg-slate-900'>
            {/* Header Section */}
            <div className='mb-6'>
              <h2 className='mb-2 text-lg font-semibold text-gray-900 dark:text-gray-100'>
                Point of Sale
              </h2>
              <p className='text-sm text-gray-600 dark:text-gray-400'>
                New staff will get the default role and receive a PIN via email.
              </p>
            </div>

            {/* Permissions Section */}
            <div className='space-y-4'>
              {/* Access Point of Sale Checkbox */}
              <div className='flex items-start space-x-3'>
                <Checkbox id='access-pos' className='mt-0.5' />
                <Label
                  htmlFor='access-pos'
                  className='cursor-pointer text-sm font-medium text-gray-900 dark:text-gray-100'
                >
                  Access Point of Sale
                </Label>
              </div>

              {/* Nested Setup Devices Checkbox */}
              <div className='ml-6 space-y-3'>
                <div className='flex items-start space-x-3'>
                  <Checkbox id='setup-devices' className='mt-0.5' />
                  <Label
                    htmlFor='setup-devices'
                    className='cursor-pointer text-sm font-medium text-gray-900 dark:text-gray-100'
                  >
                    Set up new or updated POS devices
                  </Label>
                </div>

                {/* Description Text */}
                <div className='ml-6'>
                  <p className='text-sm text-gray-600 dark:text-gray-400'>
                    Staff set up devices by logging in to the POS app with their Shopify username
                    and password.{' '}
                    <a href='#' className='text-primary underline'>
                      Learn more
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </ModalBody>
        <ModalFooter className={'mt-5'}>
          <Button className={'w-32'} variant={'outline'}>
            Cancel
          </Button>
          <Button className={'mr-2 w-32'}>Save & Assign</Button>
        </ModalFooter>
      </Modal>
    </div>
  );
}

const roles = [
  {
    title: 'Administrator',
    description:
      'The administrator has full access to all settings and can manage all users and roles.',
  },
  {
    title: 'Customer support',
    description: 'Can fulfill orders, edit order line items, process payment and returns.',
  },
  {
    title: 'Marketer',
    description: 'Can create, edit, and launch campaigns.',
  },
  {
    title: 'Merchandiser',
    description:
      'Can create, edit, and publish products, including editing product price and cost.',
  },
  {
    title: 'Online store editor',
    description: 'Can edit and publish themes for online store, including editing theme code.',
  },
];
const permissions = [
  {
    title: 'Home',
    sections: ['Home'],
  },
  {
    title: 'Orders',
    sections: [
      'View',
      'Manage order information',
      'Edit orders',
      ['Apply discounts'],
      'Charge credit card',
      'Charge vaulted card',
      'Record payments',
      'Capture payments',
      'Fulfill and ship',
      ['Buy shipping labels'],
      'Return',
      'Refund',
      'Cancel',
      'Export',
      'Delete',
    ],
  },
  {
    title: 'Draft orders',
    sections: [
      'View',
      'Create and edit',
      ['Apply discounts'],
      'Set payment terms',
      'Charge vaulted card',
      'Mark as paid and record payments',
      'Export',
      'Delete',
    ],
  },
  {
    title: 'Products',
    sections: [
      'View',
      ['View cost'],
      'Create and edit',
      ['Edit cost', 'Edit price'],
      'Export',
      'Delete',
      'Inventory',
    ],
  },
  {
    title: 'Catalogs',
    sections: ['View', 'Create and edit', 'Manage'],
  },
  {
    title: 'Customers',
    sections: [
      'View',
      'Create and edit',
      'Erase personal data',
      'Request data',
      'Export',
      'Merge',
      'View store credit transactions',
      ['Edit store credit'],
      'Delete',
    ],
  },
  {
    title: 'Analytics',
    sections: ['Reports', 'Dashboards'],
  },
  {
    title: 'Marketing',
    sections: ['View, create, and delete marketing activities and automations'],
  },
  {
    title: 'Discounts',
    sections: ['View, create, and delete'],
  },
  {
    title: 'Content',
    sections: [
      'Menus',
      'Metafield definitions: View',
      'Metafield definitions: Create and edit',
      'Metafield definitions: Delete',
      'Entries: View',
      'Entries: Create and edit',
      'Entries: Delete',
    ],
  },
  {
    title: 'Files',
    sections: ['View', 'Create', 'Edit', 'Delete'],
  },
];
