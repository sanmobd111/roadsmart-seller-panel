const makes = [
  { value: 'spark plugs', label: 'Spark Plugs' },
  { value: 'honda', label: 'Honda' },
  { value: 'ford', label: 'Ford' },
  { value: 'bmw', label: 'BMW' },
  { value: 'mercedes', label: 'Mercedes' },
];
const models = [
  { value: 'hilux', label: 'Hilux' },
  { value: 'corolla', label: 'Corolla' },
  { value: 'camry', label: 'Camry' },
  { value: 'rav4', label: 'RAV4' },
];
const partNumbers = [
  { value: 'sedan', label: 'Sedan' },
  { value: 'suv', label: 'SUV' },
  { value: 'hatchback', label: 'Hatchback' },
  { value: 'pickup', label: 'Pickup' },
];
const oemNumbers = [
  { value: 'sedan', label: 'Sedan' },
  { value: 'suv', label: 'SUV' },
  { value: 'hatchback', label: 'Hatchback' },
  { value: 'pickup', label: 'Pickup' },
];
const Types = [
  { value: 'modern', label: 'Modern Cars' },
  { value: 'classic', label: 'Classic Cars' },
  { value: 'sports', label: 'Sports Cars' },
];
const packOptions = [
  { value: '2', label: '2' },
  { value: '3', label: '3' },
  { value: '4', label: '4' },
  { value: '5', label: '5' },
];
const featuresOptions = [
  { value: '2', label: '2' },
  { value: '4', label: '4' },
  { value: '5', label: '5' },
  { value: '6', label: '6' },
  { value: '7', label: '7' },
];
const vehiclePlacementOptions = [
  { value: 'black', label: 'Black' },
  { value: 'white', label: 'White' },
  { value: 'silver', label: 'Silver' },
  { value: 'red', label: 'Red' },
  { value: 'blue', label: 'Blue' },
  { value: 'gray', label: 'Gray' },
];
const widthOptions = [
  { value: 'black', label: 'Black' },
  { value: 'white', label: 'White' },
  { value: 'silver', label: 'Silver' },
  { value: 'red', label: 'Red' },
  { value: 'blue', label: 'Blue' },
  { value: 'gray', label: 'Gray' },
];
const fuelTypes = [
  { value: 'petrol', label: 'Petrol' },
  { value: 'diesel', label: 'Diesel' },
  { value: 'electric', label: 'Electric' },
  { value: 'hybrid', label: 'Hybrid' },
];
const engineSizes = [
  { value: '1.0L', label: '1.0L' },
  { value: '1.5L', label: '1.5L' },
  { value: '2.0L', label: '2.0L' },
  { value: '2.5L', label: '2.5L' },
  { value: '3.0L', label: '3.0L' },
  { value: '3.2L', label: '3.2L' },
];
const cylinderOptions = [
  { value: '3', label: '3' },
  { value: '4', label: '4' },
  { value: '6', label: '6' },
  { value: '8', label: '8' },
];
const horsePowerOptions = [
  { value: '67-85kW', label: '67-85kW (89.78-113.9 Hp)' },
  { value: '86-100kW', label: '86-100kW (115.3-134.0 Hp)' },
  { value: '101-150kW', label: '101-150kW (135.4-201.1 Hp)' },
];
const transmissionOptions = [
  { value: 'automatic', label: 'Automatic' },
  { value: 'manual', label: 'Manual' },
  { value: 'cvt', label: 'CVT' },
];
const drivetrainOptions = [
  { value: 'fwd', label: 'FWD' },
  { value: 'rwd', label: 'RWD' },
  { value: 'awd', label: 'AWD' },
  { value: '4wd', label: '4WD' },
];
const features = [
  { value: 'air', label: 'Air Conditioning (+1)' },
  { value: 'bluetooth', label: 'Bluetooth' },
  { value: 'cruise', label: 'Cruise Control' },
  { value: 'navigation', label: 'Navigation System' },
];
const safetyFeatures = [
  { value: 'abs', label: 'Anti-Lock Brakes (+4)' },
  { value: 'airbags', label: 'Airbags' },
  { value: 'stability', label: 'Stability Control' },
];
const countries = [
  { value: 'japan', label: 'Japan' },
  { value: 'germany', label: 'Germany' },
  { value: 'usa', label: 'USA' },
  { value: 'uk', label: 'UK' },
];
const ownerOptions = [
  { value: '1', label: '1' },
  { value: '2', label: '2' },
  { value: '3', label: '3' },
  { value: '4+', label: '4+' },
];
const warrantyOptions = [
  { value: '1month', label: '1 Month' },
  { value: '3months', label: '3 Months' },
  { value: '6months', label: '6 Months' },
  { value: '1year', label: '1 Year' },
];

const itemConditions = [
  {
    value: 'new',
    label: 'New',
    id: 'condition-new',
    description:
      'A brand-new, unused, unopened and undamaged item in original retail packaging (where packaging is applicable). If the item comes direct from a manufacturer, it may be delivered in non-retail packaging, such as a plain or unprinted box or plastic bag. See the seller&apos;s listing for full details.',
    link: '',
  },
  {
    value: 'used',
    label: 'Used',
    id: 'condition-used',
    description:
      'An item that has been previously used. The item may have some signs of cosmetic wear, but is fully operational and functions as intended. This item may be a floor model or shop return that has been used. See the sellers listing for full details and description of any imperfections.',
    link: '#',
  },
  {
    value: 'other',
    label: 'New Other',
    id: 'condition-other',
    description:
      'A new and unused item with absolutely no signs of wear. The item may be missing its original packaging, or in its original packaging but not sealed. The item may be a factory second, or a new and unused item with defects. See the seller’s listing for full details and description of any imperfections.',
    link: '#',
  },
];

export {
  makes,
  models,
  oemNumbers,
  partNumbers,
  Types,
  packOptions,
  featuresOptions,
  widthOptions,
  fuelTypes,
  vehiclePlacementOptions,
  engineSizes,
  cylinderOptions,
  horsePowerOptions,
  transmissionOptions,
  drivetrainOptions,
  features,
  safetyFeatures,
  countries,
  ownerOptions,
  warrantyOptions,
  itemConditions,
};
