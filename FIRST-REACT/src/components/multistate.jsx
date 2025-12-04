import React, { useState } from "react";

const MultiFieldForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
    city: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    console.log("Form Submitted:", formData);
    alert(JSON.stringify(formData, null, 2));

    // Reset form
    setFormData({
      name: "",
      email: "",
      age: "",
      city: "",
    });
    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800 p-6 flex items-center justify-center relative overflow-hidden">
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-r from-indigo-400/20 to-purple-400/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-r from-purple-400/20 to-pink-400/20 rounded-full blur-3xl animate-pulse animation-delay-1000" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-pink-400/10 to-indigo-400/10 rounded-full blur-3xl animate-pulse animation-delay-500" />
      </div>

      <div className="relative bg-white/20 backdrop-blur-xl shadow-2xl rounded-3xl p-10 w-full max-w-lg border border-white/30 transform transition-all duration-700 ease-out hover:shadow-3xl hover:-translate-y-2">
        
        <div className="text-center mb-10">
          <div className="w-20 h-20 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl mx-auto mb-4 shadow-xl scale-100 transition-transform duration-500 hover:scale-110" />
          <h2 className="text-3xl font-bold bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            MultiField Form
          </h2>
          <p className="text-white/70 mt-2 text-lg">Enter your details below</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {Object.entries(formData).map(([key, value], index) => (
            <div
              key={key}
              className="group relative opacity-0 translate-x-[-30px] transition-all duration-700 ease-out delay-[50ms] 
                       data-[active=true]:opacity-100 data-[active=true]:translate-x-0"
              data-active={true}
            >
              <label className="block font-semibold text-white mb-3 text-lg bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent">
                {key.charAt(0).toUpperCase() + key.slice(1)}
              </label>
              <div className="relative">
                <input
                  type={key === "email" ? "email" : key === "age" ? "number" : "text"}
                  name={key}
                  placeholder={`Enter your ${key}...`}
                  value={value}
                  onChange={handleChange}
                  className="border-2 border-gray-200/50 bg-white/80 backdrop-blur-sm rounded-2xl p-4 w-full 
                            focus:border-gradient-500 focus:ring-4 focus:ring-gradient-300/50 outline-none 
                            transition-all duration-500 shadow-lg group-hover:shadow-xl 
                            hover:border-gradient-400 hover:shadow-2xl hover:scale-[1.02]
                            disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={isSubmitting}
                />
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-indigo-500/0 via-indigo-500/20 to-purple-500/0 
                               opacity-0 group-hover:opacity-100 pointer-events-none 
                               scale-x-0 group-hover:scale-x-1 transition-transform duration-500 origin-left" />
              </div>
            </div>
          ))}

          <button
            type="submit"
            disabled={isSubmitting}
            className="group relative w-full bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 
                      text-white py-5 rounded-2xl font-bold text-lg shadow-2xl hover:shadow-3xl 
                      transition-all duration-500 overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed 
                      hover:scale-[1.02] active:scale-[0.98] hover:brightness-105 active:brightness-90"
          >
            <span className="relative z-10 flex items-center justify-center">
              {isSubmitting ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Submitting...
                </>
              ) : (
                "Submit Form"
              )}
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 
                           group-hover:opacity-100 transition-opacity duration-500" />
          </button>
        </form>
      </div>
    </div>
  );
};

export default MultiFieldForm;
