import React from 'react';

const PrivacyPolicyContainer = ({children, title}) => {
  return (
    <div className='flex flex-col gap-7'>
      <h3 className='font-bold md:text-lg'>{title}</h3>
      <div className='text-sm sm:text-base'>
        {children}
      </div>
    </div>
  );
};

export default PrivacyPolicyContainer;