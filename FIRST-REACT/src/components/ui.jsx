import React from "react";

const Ui = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="w-full max-w-4xl px-8">
        {/* Top heading */}
        <h1 className="text-3xl font-semibold text-gray-800 mb-10">
          Lets Build This
        </h1>

        {/* Card */}
        <div className="bg-white shadow-md rounded-2xl px-10 py-14">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
            Build Beautiful UIs <span className="text-purple-600">Fast</span>
          </h2>

          <p className="text-gray-500 max-w-xl mb-10">
            Tailwind + React makes web design unbelievably fast. Style
            everything using small, reusable utility classes.
          </p>

          <div className="flex justify-center">
            <button className="px-6 py-3 rounded-full bg-purple-600 text-white font-semibold shadow hover:bg-purple-700 transition">
              Get Started
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Ui;
