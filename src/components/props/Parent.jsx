import React, { useState } from 'react';
import PropTypes from 'prop-types';

const Child = React.memo(({ count, type }) => {
  console.log(typeof count); // ?
  console.log(typeof type);  // ?
  return <div>{count}</div>;
});
Child.propTypes = {
  count: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  type: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
};

const Parent = () => {
  const [count, setCount] = useState(0);
  return (
    <>
      <div className="bg-blue-100 dark:bg-blue-900 p-4 rounded-lg mb-4">
        <Child count="10" type="number" />
      </div>
      <div className="bg-green-100 dark:bg-green-900 p-4 rounded-lg">
        <Child count={10} type={10} />
      </div>
      <div className="my-4">
        <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded" onClick={() => setCount(count + 1)}>Count: {count}</button>
        <Child count="React" type="string" />
      </div>
    </>
  );
};
export default Parent;