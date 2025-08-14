import React, { useState } from 'react';

const FilterGroup = ({ title, children }) => {
  const [active, setActive] = useState(false);

  const toggle = () => {
    setActive(!active);
  };

  return (
    <div className={`product-sort-row row ${active ? 'active' : ''}`}>
      <p className="flip-sort dropdown-status" onClick={toggle}>{title}</p>
      <div className="panel-sort" style={{ display: active ? 'block' : 'none' }}>
        {children}
      </div>
    </div>
  );
};

export default FilterGroup;
