import accountIcon from '@/assets/icons/account.svg';
import analyticsIcon from '@/assets/icons/analytics.svg';
import calenderIcon from '@/assets/icons/calender.svg';
import claimsIcon from '@/assets/icons/claims.svg';
import discountsIcon from '@/assets/icons/discounts.svg';
import homeIcon from '@/assets/icons/home.svg';
import jobsIcon from '@/assets/icons/jobs.svg';
import marketingIcon from '@/assets/icons/marketing.svg';
import onlineStoreIcon from '@/assets/icons/onlineStore.svg';
import ordersIcons from '@/assets/icons/orders.svg';
import pointOfSaleIcon from '@/assets/icons/pointOfSale.svg';
import policiesIcon from '@/assets/icons/policies.svg';
import productIcon from '@/assets/icons/products.svg';
import requestsIcon from '@/assets/icons/requests.svg';
import settingsIcon from '@/assets/icons/settings.svg';

import {
  BarChart,
  CreditCard,
  Diamond,
  Home,
  Mail,
  Megaphone,
  Monitor,
  Package,
  Percent,
  Settings,
} from 'lucide-react';

export const items = [
  {
    title: 'Home',
    url: '/dashboard',
    icon: Home,
    img: homeIcon,
  },
  {
    title: 'Requests',
    url: '/dashboard/requests',
    icon: Mail,
    img: requestsIcon,
  },
  {
    title: 'Orders',
    url: '/dashboard/orders',
    icon: Mail,
    img: ordersIcons,
    subItems: [
      {
        title: 'Estimates',
        url: '/dashboard/orders/estimates',
      },
      {
        title: 'Abandoned checkouts',
        url: '/dashboard/orders/abandoned-checkouts',
      },
    ],
  },
  {
    title: 'Policies',
    url: '/dashboard/policies',
    icon: Package,
    img: policiesIcon,
  },
  {
    title: 'Claims',
    url: '/dashboard/claims',
    icon: Package,
    img: claimsIcon,
  },
  {
    title: 'Jobs',
    url: '/dashboard/jobs',
    icon: Package,
    img: jobsIcon,
    subItems: [
      {
        title: 'Inspections',
        url: '/dashboard/jobs/inspections',
      },
      {
        title: 'Deliveries',
        url: '/dashboard/jobs/deliveries',
      },
    ],
  },
  {
    title: 'Products',
    url: '/dashboard/products',
    icon: Package,
    img: productIcon,
    subItems: [
      {
        title: 'Services',
        url: '/dashboard/products/services',
      },
      {
        title: 'Coverages',
        url: '/dashboard/products/coverages',
      },
      {
        title: 'Inventory',
        url: '/dashboard/products/inventory',
      },
      {
        title: 'Purchase orders',
        url: '/dashboard/products/purchase-orders',
      },
      {
        title: 'Transfers',
        url: '/dashboard/products/transfers',
      },
    ],
  },
  {
    title: 'Bookings',
    url: '/dashboard/bookings',
    icon: Diamond,
    img: calenderIcon,
    subItems: [
      {
        title: 'Schedules',
        url: '/dashboard/bookings/schedules',
      },
    ],
  },
  {
    title: 'Analytics',
    url: '/dashboard/analytics',
    icon: BarChart,
    img: analyticsIcon,
    subItems: [
      {
        title: 'Reports',
        url: '/dashboard/analytics/reports',
      },
    ],
  },
  {
    title: 'Marketing',
    url: '/dashboard/marketing',
    icon: Megaphone,
    img: marketingIcon,
  },
  {
    title: 'Discounts',
    url: '/dashboard/discounts',
    icon: Percent,
    img: discountsIcon,
  },
  {
    title: 'Account',
    url: '/dashboard/account',
    icon: Percent,
    img: accountIcon,
    subItems: [
      {
        title: 'Security',
        url: '/dashboard/account/security',
      },
      {
        title: 'Feedback',
        url: '/dashboard/account/feedback',
      },
    ],
  },
  {
    title: 'Settings',
    url: '/dashboard/settings',
    icon: Settings,
    img: settingsIcon,
    // subItems: [
    //   {
    //     title: 'Users',
    //     url: '/dashboard/settings/users',
    //   },
    //   {
    //     title: 'Payments',
    //     url: '/dashboard/settings/payments',
    //   },
    //   {
    //     title: 'Checkout',
    //     url: '/dashboard/settings/checkout',
    //   },
    //   {
    //     title: 'Customer Accounts',
    //     url: '/dashboard/settings/customer-accounts',
    //   },
    //   {
    //     title: 'Shipping and Delivery',
    //     url: '/dashboard/settings/shipping',
    //   },
    //   {
    //     title: 'Tax Settings',
    //     url: '/dashboard/settings/tax-settings',
    //   },
    //   {
    //     title: 'Locations',
    //     url: '/dashboard/settings/locations',
    //   },
    //   {
    //     title: 'Markets',
    //     url: '/dashboard/settings/markets',
    //   },
    //   {
    //     title: 'Domains',
    //     url: '/dashboard/settings/domains',
    //   },
    //   {
    //     title: 'Notifications',
    //     url: '/dashboard/settings/notifications',
    //   },
    //   {
    //     title: 'Languages',
    //     url: '/dashboard/settings/languages',
    //   },
    //   {
    //     title: 'Policies',
    //     url: '/dashboard/settings/policies',
    //   },
    //   {
    //     title: 'Customer Privacy',
    //     url: '/dashboard/settings/customer-privacy',
    //   },
    // ],
  },
];

export const salesChannelsItems = [
  {
    title: 'Online Store',
    url: '/dashboard/online-store',
    icon: Monitor,
    img: onlineStoreIcon,
  },
  {
    title: 'Point of Sale',
    url: '/dashboard/point-of-sale',
    icon: CreditCard,
    img: pointOfSaleIcon,
  },
];
