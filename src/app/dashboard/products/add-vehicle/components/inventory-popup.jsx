'use client';

import { useState } from 'react';
import { CirclePlus, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Modal, ModalBody, ModalHeader } from '@/components/ui/modal';
import EditLocation from './edit-location';

const InventoryPopup = () => {
  const [lusakaQuantity, setLusakaQuantity] = useState('0');
  const [ndolaQuantity, setNdolaQuantity] = useState('0');
  const [trackQuantity, setTrackQuantity] = useState(true);
  const [continueSellingOutOfStock, setContinueSellingOutOfStock] = useState(true);
  const [hasSkuBarcode, setHasSkuBarcode] = useState(true);
  const [sku, setSku] = useState('');
  const [barcode, setBarcode] = useState('');
  const [deliveryMethod, setDeliveryMethod] = useState('buyer-responsible');
  const [shipProduct, setShipProduct] = useState(true);
  const [weight, setWeight] = useState('0.0');
  const [weightUnit, setWeightUnit] = useState('kg');
  const [showCustomsInfo, setShowCustomsInfo] = useState(false);
  const [countryOrigin, setCountryOrigin] = useState('');
  const [hsCode, setHsCode] = useState('');
  const [localPickupEnabled, setLocalPickupEnabled] = useState(true);
  const [cityArea, setCityArea] = useState('');
  const [localDeliveryEnabled, setLocalDeliveryEnabled] = useState(true);
  const [deliverToCustomer, setDeliverToCustomer] = useState(true);
  const [isEditLocationsModalOpen, setIsEditLocationsModalOpen] = useState(false);
  const [levyMallSelected, setLevyMallSelected] = useState(true);
  const [tyreKingSelected, setTyreKingSelected] = useState(true);
  const [distance, setDistance] = useState('50');
  const [distanceUnit, setDistanceUnit] = useState('km');

  const selectAllLocations = () => {
    setLevyMallSelected(true);
    setTyreKingSelected(true);
  };

  return (
    <div className='bg-background min-h-screen p-6'>
      <div className='space-y-8'>
        {/* Location Section */}
        <div className='space-y-6'>
          <div className='flex items-center justify-between'>
            <h1 className='text-foreground text-xl font-medium'>Location</h1>
            <button
              className='cursor-pointer text-sm text-red-600 hover:underline'
              onClick={() => setIsEditLocationsModalOpen(true)}
            >
              Edit locations
            </button>
          </div>
          <Separator />

          {/* Outlet Section */}
          <div className='space-y-4'>
            <div className='flex items-center justify-between'>
              <h2 className='text-foreground text-base font-medium'>Outlet</h2>
              <span className='text-paragraph text-sm'>Quantity</span>
            </div>

            <div className='space-y-3'>
              <div className='flex items-center justify-between'>
                <span className='text-paragraph text-sm'>Lusaka Province</span>
                <Input
                  value={lusakaQuantity}
                  onChange={(e) => setLusakaQuantity(e.target.value)}
                  className='w-20 text-center'
                />
              </div>

              <div className='flex items-center justify-between'>
                <span className='text-paragraph text-sm'>Ndola Store</span>
                <Input
                  value={ndolaQuantity}
                  onChange={(e) => setNdolaQuantity(e.target.value)}
                  className='w-20 text-center'
                />
              </div>
            </div>
          </div>

          {/* Checkboxes */}
          <div className='space-y-3'>
            <div className='flex items-center space-x-2'>
              <Checkbox
                id='track-quantity'
                checked={trackQuantity}
                onCheckedChange={setTrackQuantity}
                className='data-[state=checked]:border-red-600 data-[state=checked]:bg-red-600'
              />
              <Label htmlFor='track-quantity' className='!text-sm'>
                Track Quantity
              </Label>
            </div>

            <div className='flex items-center space-x-2'>
              <Checkbox
                id='continue-selling'
                checked={continueSellingOutOfStock}
                onCheckedChange={setContinueSellingOutOfStock}
                className='data-[state=checked]:border-red-600 data-[state=checked]:bg-red-600'
              />
              <Label htmlFor='continue-selling' className='!text-sm'>
                Continue selling when out of stock
              </Label>
            </div>

            <div className='flex items-center space-x-2'>
              <Checkbox
                id='has-sku-barcode'
                checked={hasSkuBarcode}
                onCheckedChange={setHasSkuBarcode}
                className='data-[state=checked]:border-red-600 data-[state=checked]:bg-red-600'
              />
              <Label htmlFor='has-sku-barcode' className='!text-sm'>
                This product has a SKU or Barcode
              </Label>
            </div>
          </div>

          {/* SKU and Barcode */}
          <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
            <div className='space-y-2'>
              <Label htmlFor='sku' className='text-paragraph text-sm'>
                SKU (Stock Keeping Unit)
              </Label>
              <Input
                id='sku'
                value={sku}
                onChange={(e) => setSku(e.target.value)}
                placeholder=''
                className='border-input h-10'
              />
            </div>

            <div className='space-y-2'>
              <Label htmlFor='barcode' className='text-paragraph text-sm'>
                Barcode (ISBN, UPC, GTIN, etc)
              </Label>
              <Input
                id='barcode'
                value={barcode}
                onChange={(e) => setBarcode(e.target.value)}
                placeholder=''
                className='border-input h-10'
              />
            </div>
          </div>
        </div>

        {/* Delivery Details Section */}
        <div className='space-y-6'>
          <h2 className='text-foreground text-xl font-medium'>Delivery Details</h2>
          <Separator />

          <div className='space-y-4'>
            <Select value={deliveryMethod} onValueChange={setDeliveryMethod}>
              <SelectTrigger className='!h-10 w-full rounded-lg py-3 font-semibold shadow-none'>
                <SelectValue placeholder='Select delivery method' />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='buyer-responsible'>
                  Buyer Is Responsible For Vehicle Pickup Or Shipping
                </SelectItem>
                <SelectItem value='seller-ships'>Seller Ships Product</SelectItem>
                <SelectItem value='local-pickup'>Local Pickup Only</SelectItem>
              </SelectContent>
            </Select>

            <div className='flex items-center space-x-2 pt-4 pb-2'>
              <Checkbox
                id='ship-product'
                checked={shipProduct}
                onCheckedChange={setShipProduct}
                className='data-[state=checked]:border-red-600 data-[state=checked]:bg-red-600'
              />
              <Label htmlFor='ship-product' className='text-paragraph text-sm'>
                Ship this product
              </Label>
            </div>
            {shipProduct && (
              <Card className='p-4 shadow-none'>
                <div className='space-y-4'>
                  <div className='space-y-2'>
                    <Label className='text-paragraph text-sm'>Weight</Label>
                    <div className='flex space-x-2'>
                      <Input
                        value={weight}
                        onChange={(e) => setWeight(e.target.value)}
                        className='border-input h-10 w-40'
                        placeholder='0.0'
                      />
                      <Select value={weightUnit} onValueChange={setWeightUnit}>
                        <SelectTrigger className='!h-10 w-20 shadow-none'>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value='kg'>kg</SelectItem>
                          <SelectItem value='g'>g</SelectItem>
                          <SelectItem value='lb'>lb</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <Button
                    variant='ghost'
                    onClick={() => setShowCustomsInfo(!showCustomsInfo)}
                    className='text-paragraph hover:text-foreground h-auto !rounded-full px-4 py-1.5 text-sm'
                  >
                    <CirclePlus className='mr-2 h-4 w-4' />
                    Add customs information
                  </Button>

                  {showCustomsInfo && (
                    <div className='space-y-4 border-t pt-4'>
                      <div className='space-y-2'>
                        <Label className='text-paragraph flex items-center text-sm'>
                          Country/Region of origin
                          <span className='border-paragraph ml-1 flex h-4 w-4 items-center justify-center rounded-full border text-xs'>
                            ?
                          </span>
                        </Label>
                        <Select value={countryOrigin} onValueChange={setCountryOrigin}>
                          <SelectTrigger className='w-full shadow-none'>
                            <SelectValue placeholder='Select' />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value='zambia'>Zambia</SelectItem>
                            <SelectItem value='south-africa'>South Africa</SelectItem>
                            <SelectItem value='china'>China</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className='space-y-2'>
                        <Label className='text-paragraph text-sm'>
                          Harmonized System (HS) code
                        </Label>
                        <div className='relative'>
                          <Search className='text-paragraph absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 transform' />
                          <Input
                            value={hsCode}
                            onChange={(e) => setHsCode(e.target.value)}
                            placeholder='Search by product keyword or code'
                            className='border-input pl-10'
                          />
                        </div>
                        <p className='text-paragraph text-xs'>
                          Learn more about{' '}
                          <button className='text-blue-600 underline'>adding HS codes</button>
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </Card>
            )}

            <div className='flex items-center space-x-2 pt-4 pb-2'>
              <Checkbox
                id='ship-product'
                checked={localPickupEnabled}
                onCheckedChange={setLocalPickupEnabled}
                className='data-[state=checked]:border-red-600 data-[state=checked]:bg-red-600'
              />
              <Label htmlFor='ship-product' className='text-paragraph text-sm'>
                Local Pickup
              </Label>
            </div>

            {localPickupEnabled && (
              <Card className='p-4 shadow-none'>
                <CardContent className='space-y-4'>
                  <div className='flex items-center justify-between'>
                    <span className='text-foreground text-sm font-medium'>Add local Pickup</span>
                    <Switch defaultChecked />
                  </div>
                  <p className='text-paragraph text-sm'>
                    Buyers near you can pick up the item from a location of your choice.
                  </p>
                  <div className='space-y-2 lg:w-1/2'>
                    <Label className='text-paragraph text-sm'>City, Area</Label>
                    <Input
                      value={cityArea}
                      onChange={(e) => setCityArea(e.target.value)}
                      placeholder=''
                      className='border-input h-10'
                    />
                  </div>
                </CardContent>
              </Card>
            )}

            <div className='flex items-center space-x-2 pt-4 pb-2'>
              <Checkbox
                id='ship-product'
                checked={localDeliveryEnabled}
                onCheckedChange={setLocalDeliveryEnabled}
                className='data-[state=checked]:border-red-600 data-[state=checked]:bg-red-600'
              />
              <Label htmlFor='ship-product' className='text-paragraph text-sm'>
                Local Delivery
              </Label>
            </div>

            {localDeliveryEnabled && (
              <Card className='p-4 shadow-none'>
                <CardContent className='space-y-4'>
                  <div className='flex items-center justify-between'>
                    <span className='text-foreground text-sm font-medium'>
                      Deliver this car to the customer
                    </span>
                    <Switch defaultChecked />
                  </div>
                  <p className='text-paragraph text-sm'>
                    Buyers near you can pick up the item from a location of your choice.
                  </p>
                  {true && (
                    <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
                      <div className='space-y-2'>
                        <span className='text-foreground text-sm font-medium'>Free delivery</span>
                        <div className='border-input flex items-center rounded-lg border'>
                          <Input
                            type='number'
                            value={distance}
                            onChange={(e) => setDistance(e.target.value)}
                            className='border-none font-semibold'
                          />
                          <span className='text-paragraph'>|</span>
                          <Select value={distanceUnit} onValueChange={setDistanceUnit}>
                            <SelectTrigger
                              id='period'
                              className='!h-10 w-full rounded-lg border-none py-3 font-semibold shadow-none'
                            >
                              <SelectValue placeholder='Select period' />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value='km'>KM</SelectItem>
                              <SelectItem value='m'>M</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div className='text-paragraph text-sm'>50-100 km</div>
                      </div>
                      <div className='space-y-2'>
                        <span className='text-foreground text-sm font-medium'>Paid delivery</span>
                        <div className='border-input flex items-center rounded-lg border'>
                          <Input
                            type='number'
                            value={distance}
                            onChange={(e) => setDistance(e.target.value)}
                            className='border-none font-semibold'
                          />
                          <span className='text-paragraph'>|</span>
                          <Select value={distanceUnit} onValueChange={setDistanceUnit}>
                            <SelectTrigger
                              id='period'
                              className='!h-10 w-full rounded-lg border-none py-3 font-semibold shadow-none'
                            >
                              <SelectValue placeholder='Select period' />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value='km'>KM</SelectItem>
                              <SelectItem value='m'>M</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div className='text-paragraph text-sm'>50-100 km</div>
                      </div>
                      <div className='space-y-2'>
                        <span className='text-foreground text-sm font-medium'>
                          Distance fees per kilometre
                        </span>
                        <div className='border-input flex items-center rounded-lg border'>
                          <Input
                            type='number'
                            value={distance}
                            onChange={(e) => setDistance(e.target.value)}
                            className='border-none font-semibold'
                          />
                          <span className='text-paragraph'>|</span>
                          <Select value={distanceUnit} onValueChange={setDistanceUnit}>
                            <SelectTrigger
                              id='period'
                              className='!h-10 w-full rounded-lg border-none py-3 font-semibold shadow-none'
                            >
                              <SelectValue placeholder='Select period' />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value='km'>KM</SelectItem>
                              <SelectItem value='m'>M</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}
          </div>
        </div>
        <div className='flex items-center gap-4 pt-6'>
          <Button className='lg:px-16'>List it</Button>
          <Button className='lg:px-16' variant='outline'>
            Save For Later
          </Button>
          <Button className='lg:px-16' variant='outline'>
            Preview
          </Button>
        </div>
      </div>
      <Modal
        contentClassName='max-w-4xl'
        primaryCloseButton
        isOpen={isEditLocationsModalOpen}
        onClose={() => setIsEditLocationsModalOpen(false)}
      >
        <ModalHeader className='text-base' />

        <ModalBody className='py-10'>
          <EditLocation
            selectAllLocations={selectAllLocations}
            levyMallSelected={levyMallSelected}
            setLevyMallSelected={setLevyMallSelected}
            tyreKingSelected={tyreKingSelected}
            setTyreKingSelected={setTyreKingSelected}
          />
        </ModalBody>
      </Modal>
    </div>
  );
};
export default InventoryPopup;
