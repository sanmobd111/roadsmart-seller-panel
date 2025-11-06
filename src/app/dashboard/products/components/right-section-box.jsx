import React from 'react';

const RightSectionBox = ({ title, children }) => {
  return (
    <div className='card-box mb-8 text-sm'>
      <h3 className='border-border text-heading mb-5 border-b pb-2 text-base font-medium'>
        {title}
      </h3>
      {children}
    </div>
  );
};

export default RightSectionBox;
