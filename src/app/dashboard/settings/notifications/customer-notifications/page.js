import { ChevronRight, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { CollapsibleSection } from '@/components/ui/collapsible-box';
import { NotificationItem } from '../../components/notification-item';
import { BasicDashboardHeader } from '@/app/dashboard/components/dashboard-header';
export default function page() {
  return (
    <div className='space-y-6'>
      <BasicDashboardHeader title={'Notifications'} backBtn />
      <div className='flex items-center justify-between'>
        <div className='flex items-center gap-3'>
          <h1 className='text-xl font-semibold'>Customer notifications</h1>
        </div>
        <Button variant='outline' size='sm'>
          Customize email templates
        </Button>
      </div>

      <div className='space-y-4'>
        <CollapsibleSection title='Order processing' defaultOpen>
          <div className='divide-y'>
            <NotificationItem
              title='Order confirmation'
              description='Sent when a customer places an order'
            />
            <NotificationItem
              title='Draft order invoice'
              description='Sent when you create an invoice on the draft order page'
            />
            <NotificationItem
              title='Shipping confirmation'
              description='Sent when you mark an order as fulfilled'
            />
          </div>
        </CollapsibleSection>

        <CollapsibleSection title='Local pick up' defaultOpen>
          <div className='divide-y'>
            <NotificationItem
              title='Ready for local pickup'
              description='Sent when an order is ready to be picked up'
            />
            <NotificationItem
              title='Picked up by customer'
              description='Sent to confirm an order was picked up by the customer'
            />
          </div>
        </CollapsibleSection>

        <CollapsibleSection title='Local delivery' defaultOpen>
          <div className='divide-y'>
            <NotificationItem
              title='Order out for local delivery'
              description='Sent when an order is out for local delivery'
              hasToggle
              defaultToggled
            />
            <NotificationItem
              title='Order locally delivered'
              description='Sent to confirm the order was delivered'
              hasToggle
              defaultToggled
            />
            <NotificationItem
              title='Order missed local delivery'
              description='Sent when a customer misses a local delivery'
              hasToggle
              defaultToggled
            />
          </div>
        </CollapsibleSection>

        <CollapsibleSection title='Gift cards'>
          <div className='divide-y'>
            <NotificationItem
              title='New gift card'
              description='Sent to the customer or recipient when a gift card is fulfilled, or when you send a gift card'
            />
            <NotificationItem
              title='Gift card receipt'
              description='Sent to the customer if they add a recipient to a gift card'
            />
          </div>
        </CollapsibleSection>

        <CollapsibleSection title='Order exceptions'>
          <div className='divide-y'>
            <NotificationItem
              title='Order invoice'
              description='Sent when an order has an outstanding balance'
            />
            <NotificationItem title='Order edited' description='Sent when an order is edited' />
            <NotificationItem
              title='Order canceled'
              description='Sent if a customer cancels their order'
            />
            <NotificationItem
              title='Order payment receipt'
              description="Sent after you charge a customer's saved payment method"
            />
            <NotificationItem title='Order refund' description='Sent if an order is refunded' />
          </div>
        </CollapsibleSection>

        <CollapsibleSection title='Payments'>
          <div className='divide-y'>
            <NotificationItem
              title='Payment error'
              description="Sent if a customer's payment can't be processed during checkout"
            />
            <NotificationItem
              title='Pending payment error'
              description="Sent when a customer's pending payment can't be processed"
            />
            <NotificationItem
              title='Pending payment success'
              description="Sent after a customer's pending payment has been processed successfully"
            />
            <NotificationItem
              title='Payment reminder'
              description='Sent on or after the due date for an unpaid order'
            />
          </div>
        </CollapsibleSection>

        <CollapsibleSection title='Point of Sale'>
          <div className='divide-y'>
            <NotificationItem
              title='POS abandoned checkout'
              description='Sent when a POS draft order is created so a customer can complete a purchase online'
            />
            <NotificationItem
              title='POS email to customer'
              description='Sent when a POS cart is emailed to customer so it can be completed online'
            />
            <NotificationItem
              title='POS and mobile receipt'
              description='Sent when a customer places an in-person order and requests a receipt'
            />
            <NotificationItem
              title='POS exchange receipt'
              description='Sent when a customer completes a POS exchange and requests a receipt'
            />
            <NotificationItem
              title='POS exchange V2 receipt'
              description='Sent when a customer completes a POS exchange and requests a receipt'
            />
          </div>
        </CollapsibleSection>

        <CollapsibleSection title='Shipping updated'>
          <div className='divide-y'>
            <NotificationItem
              title='Shipping update'
              description='Sent when you add or update an order tracking number'
            />
            <NotificationItem
              title='Out for delivery'
              description='Sent when an order with a tracking number is out for delivery'
              hasToggle
              defaultToggled
            />
            <NotificationItem
              title='Delivered'
              description='Sent if an order with a tracking number is delivered'
              hasToggle
              defaultToggled
            />
          </div>
        </CollapsibleSection>

        <CollapsibleSection title='Returns'>
          <div className='divide-y'>
            <NotificationItem
              title='Return created'
              description='Sent when you create a return, including any return label or tracking information'
            />
            <NotificationItem
              title='Order-level return label created'
              description='Sent when you create a return label from the order page (US only)'
            />
            <NotificationItem
              title='Return request received'
              description="Sent to confirm a customer's self-serve return request was received"
            />
            <NotificationItem
              title='Return request approved'
              description='Sent when you approve a return request'
            />
            <NotificationItem
              title='Return request declined'
              description='Sent when you decline a return request'
            />
          </div>
        </CollapsibleSection>

        <CollapsibleSection title='Accounts and outreach'>
          <div className='divide-y'>
            <NotificationItem
              title='Customer account invite'
              description='Sent when you invite a customer to create an account'
            />
            <NotificationItem
              title='Customer account welcome'
              description='Sent when a customer completes their account activation'
            />
            <NotificationItem
              title='Customer account password reset'
              description='Sent when a customer requests to reset their account password'
            />
            <NotificationItem
              title='Contact customer'
              description='Sent when you contact a customer from the orders or customers page'
            />
          </div>
        </CollapsibleSection>
      </div>

      {/* Marketing Double Opt-in */}
      <div className='card-box space-y-4 rounded-lg p-6'>
        <div className='flex items-center gap-2'>
          <h2 className='text-lg font-medium text-gray-900'>Marketing double opt-in</h2>
          <Info className='h-4 w-4 text-gray-400' />
        </div>
        <p className='text-paragraph text-sm'>
          Get explicit consent from customers to send them email and SMS marketing
        </p>

        <div className='flex items-center justify-between rounded-lg border p-4'>
          <div>
            <h3 className='font-medium text-gray-900'>Customer marketing confirmation</h3>
            <p className='text-paragraph mt-1 text-sm'>
              Sent to subscribers so they can confirm their email or SMS subscription
            </p>
          </div>
          <div className='flex items-center gap-3'>
            <Switch />
            <ChevronRight className='h-5 w-5 text-gray-400' />
          </div>
        </div>
      </div>
    </div>
  );
}
