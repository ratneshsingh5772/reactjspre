import React from "react";
import Counter from "../redux/Counter";

function ReduxDemo() {
    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-6">Redux Demo Page</h2>
                <p className="text-lg text-gray-700 dark:text-gray-300">
                    This page is a placeholder for the Redux demo. Please navigate to the Counter page to see Redux in action.
                </p>
            </div>
            <div className="mt-10 max-w-3xl mx-auto">
                <Counter />
            </div>
        </div>
    );
}
export default ReduxDemo;