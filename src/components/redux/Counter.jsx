import React from "react";
import { useSelector,useDispatch } from "react-redux";
import { increment,decrement } from "../../redux/counterSlice";

function Counter () {
    // 1 Get State reading from Redux Store
    const count = useSelector((state) => state.counter.value);

    // 2 Get Dispatch function to dispatch actions
    const dispatch = useDispatch();

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-6">Redux Counter</h2>
                <div className="bg-white dark:bg-gray-800 shadow overflow-hidden sm:rounded-lg p-6">
                    <div className="text-center">
                        <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-4">Count: {count}</h3>
                        <div className="space-x-4">
                            <button
                                onClick={() => dispatch(increment())}
                                className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded"
                            >
                                Increment
                            </button>
                            <button
                                onClick={() => dispatch(decrement())}
                                className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
                            >
                                Decrement
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );  
}
export default Counter;