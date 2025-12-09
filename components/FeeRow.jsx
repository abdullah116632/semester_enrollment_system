import React from "react";

function FeeRow({ label, amount }) {
  return (
    <div className="flex justify-between items-center py-2 px-3 rounded-lg hover:bg-gray-50 transition-colors">
      <span className="text-sm text-gray-600">{label}</span>
      <span className="font-semibold text-gray-900 text-sm">
        ৳ {(amount || 0).toLocaleString("en-BD")}
      </span>
    </div>
  );
}

export default FeeRow;
