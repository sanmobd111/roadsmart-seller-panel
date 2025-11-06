'use client'
import { useState, useRef, useEffect } from 'react';
import { ChevronUp, X, FileText } from 'lucide-react';

export default function FulfillmentSummary() {
  // State to manage the collapse/expand behavior
  const [isOpen, setIsOpen] = useState(true);

  // Ref to get the height of the content for the transition
  const contentRef = useRef(null);

  // State to store the dynamic height for the CSS transition
  const [contentHeight, setContentHeight] = useState('0px');

  // Effect to calculate the content's height on initial render
  // and when the isOpen state changes.
  useEffect(() => {
    if (isOpen) {
      // Set the max-height to the full scrollHeight to enable the transition
      setContentHeight(`${contentRef.current.scrollHeight}px`);
    } else {
      // Collapse the content by setting max-height to 0
      setContentHeight('0px');
    }
  }, [isOpen]);

  const toggleFulfillment = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="fulfillment-container overflow-hidden">
      {/* Header with a toggle button */}
      <div
        className="flex cursor-pointer items-center justify-between p-4"
        onClick={toggleFulfillment}
      >
        <h3 className="text-base font-semibold text-gray-800">Fulfillment Summary</h3>
        <ChevronUp
          className={`h-5 w-5 text-gray-500 transition-transform duration-300 ${isOpen ? '' : 'rotate-180'}`}
        />
      </div>

      {/* Collapsible Content Section */}
      <div
        ref={contentRef}
        style={{ maxHeight: contentHeight }}
        className="overflow-hidden transition-[max-height] duration-300 ease-in-out"
      >
        {/* Jobs Section */}
        <div className="border-t border-gray-200 px-4 py-3 md:px-6">
          <div className="mb-2 text-sm font-semibold text-gray-700">Jobs (1)</div>
          <div className="flex flex-col items-start gap-1 text-sm md:flex-row md:items-center md:justify-between md:gap-4">
            <div className="w-full flex-1 overflow-hidden whitespace-nowrap text-ellipsis font-medium text-gray-900 md:w-auto">
              #J508
            </div>
            <div className="w-full flex-[2] overflow-hidden whitespace-nowrap text-ellipsis text-gray-600 md:w-auto">
              Vehicle Inspection Toyota Hilux
            </div>
            <div className="w-full flex-1 text-gray-600 md:w-auto md:text-right">Completed</div>
            <div className="w-full flex-1 text-gray-500 md:w-auto md:text-right">April 17, 2025</div>
            <div className="ml-0 md:ml-2">
              <X className="h-4 w-4 cursor-pointer text-gray-400 hover:text-gray-600" />
            </div>
          </div>
        </div>

        {/* Purchase Orders Section */}
        <div className="px-4 py-3 md:px-6">
          <div className="mb-2 text-sm font-semibold text-gray-700">Purchase Orders</div>
          <div className="flex flex-col items-start gap-1 text-sm md:flex-row md:items-center md:justify-between md:gap-4">
            <div className="w-full flex-1 overflow-hidden whitespace-nowrap text-ellipsis font-medium text-gray-900 md:w-auto">
              PO-I1234-250825
            </div>
            <div className="w-full flex-[2] overflow-hidden whitespace-nowrap text-ellipsis text-gray-600 md:w-auto">
              Courtesy Vehicle
            </div>
            <div className="w-full flex-1 text-gray-600 md:w-auto md:text-right">Issued</div>
            <div className="w-full flex-1 text-gray-500 md:w-auto md:text-right">April 17, 2025</div>
            <div className="ml-0 md:ml-2">
              <X className="h-4 w-4 cursor-pointer text-gray-400 hover:text-gray-600" />
            </div>
          </div>
        </div>

        {/* Request Section */}
        <div className="px-4 py-3 md:px-6">
          <div className="mb-2 text-sm font-semibold text-gray-700">Request (1)</div>
          <div className="flex flex-col items-start gap-1 text-sm md:flex-row md:items-center md:justify-between md:gap-4">
            <div className="w-full flex-1 overflow-hidden whitespace-nowrap text-ellipsis font-medium text-gray-900 md:w-auto">
              REQ-1234567
            </div>
            <div className="w-full flex-[2] overflow-hidden whitespace-nowrap text-ellipsis text-gray-600 md:w-auto">
              ACS Carriers
            </div>
            <div className="w-full flex-1 text-gray-600 md:w-auto md:text-right">3 Estimates</div>
            <div className="w-full flex-1 text-gray-500 md:w-auto md:text-right">April 17, 2025</div>
            <div className="ml-0 md:ml-2">
              <X className="h-4 w-4 cursor-pointer text-gray-400 hover:text-gray-600" />
            </div>
          </div>
        </div>

        {/* Documents Section */}
        <div className="px-4 py-3 md:px-6">
          <div className="mb-2 text-sm font-semibold text-gray-700">Documents (12)</div>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center">
                <FileText className="h-4 w-4 text-red-500" />
                <span className="ml-2 text-gray-700">Loss Agreement</span>
              </div>
              <div className="flex items-center">
                <span className="text-gray-500">April 17, 2025</span>
                <X className="ml-4 h-4 w-4 cursor-pointer text-gray-400 hover:text-gray-600" />
              </div>
            </div>
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center">
                <FileText className="h-4 w-4 text-red-500" />
                <span className="ml-2 text-gray-700">Debit Note</span>
              </div>
              <div className="flex items-center">
                <span className="text-gray-500">April 17, 2025</span>
                <X className="ml-4 h-4 w-4 cursor-pointer text-gray-400 hover:text-gray-600" />
              </div>
            </div>
          </div>
          <div className="mt-4 cursor-pointer text-sm font-medium hover:underline">
            See more
          </div>
        </div>
      </div>
    </div>
  );
}
