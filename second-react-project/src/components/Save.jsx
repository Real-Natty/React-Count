import React from "react";

const Save = ({ count }) => {
  const handleSave = () => {
    window.localStorage.setItem("item-count", count);
  };

  return (
    <div className="border-none m-0 box-border flex flex-col items-center gap-4 mt-10">
      <div className="border-2 border-red-500 hover:bg-orange-500 hover:text-white-200 text-end  px-2 py-1 font-semibold rounded-lg mb-25">
        <button onClick={handleSave}>Save</button>
      </div>
    </div>
  );
};

export default Save;
