import React from 'react';

function Header(props) {
    console.log('props state for header:', props);
  return (
    <div>
      {props.course &
        Object.values(props.course)
          .slice(0, 2)
          .map((value, index) => (
            <h2 key={index}>{value}</h2>
          ))}
    </div>
  );
}

export default Header;