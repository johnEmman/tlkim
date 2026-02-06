"use client";

import React, { useState } from "react";

interface Item {
  date: string;
  description: string;
  qty: string;
  unitSRP: string;
  store: string;
  serials: string;
}

export default function Page() {
  const [items, setItems] = useState<Item[]>([
    { date: "", description: "", qty: "", unitSRP: "", store: "", serials: "" },
  ]);

  const handleChange = (index: number, field: keyof Item, value: string) => {
    const updated = [...items];
    updated[index][field] = value;
    setItems(updated);
  };

  const addRow = () => {
    setItems([
      ...items,
      {
        date: "",
        description: "",
        qty: "",
        unitSRP: "",
        store: "",
        serials: "",
      },
    ]);
  };

  const removeRow = (index: number) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Submitted Items:", items);
    alert("Form submitted! Check console for data.");
  };

  const inputClass =
    "border border-gray-300 px-2 py-1 rounded w-full text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500";

  return (
    <div className="max-w-5xl mx-auto p-6 bg-white rounded-lg shadow-sm">
      <h1 className="text-2xl font-bold mb-6 text-gray-800">
        Stock / Inventory Entry
      </h1>

      <form onSubmit={handleSubmit}>
        <table className="w-full border border-gray-300 border-collapse text-sm text-gray-700">
          <thead>
            <tr className="bg-gray-200 text-gray-700">
              <th className="border border-gray-300 p-2 text-left">Date</th>
              <th className="border border-gray-300 p-2 text-left">
                Description
              </th>
              <th className="border border-gray-300 p-2 text-left">Qty</th>
              <th className="border border-gray-300 p-2 text-left">Unit SRP</th>
              <th className="border border-gray-300 p-2 text-left">Store</th>
              <th className="border border-gray-300 p-2 text-left">Serials</th>
              <th className="border border-gray-300 p-2 text-center">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {items.map((item, i) => (
              <tr key={i} className="hover:bg-gray-50">
                <td className="p-2">
                  <input
                    type="date"
                    value={item.date}
                    onChange={(e) => handleChange(i, "date", e.target.value)}
                    className={inputClass}
                  />
                </td>

                <td className="p-2">
                  <input
                    type="text"
                    value={item.description}
                    onChange={(e) =>
                      handleChange(i, "description", e.target.value)
                    }
                    placeholder="Description"
                    className={inputClass}
                  />
                </td>

                <td className="p-2">
                  <input
                    type="number"
                    value={item.qty}
                    onChange={(e) => handleChange(i, "qty", e.target.value)}
                    placeholder="Qty"
                    className={inputClass}
                  />
                </td>

                <td className="p-2">
                  <input
                    type="number"
                    value={item.unitSRP}
                    onChange={(e) => handleChange(i, "unitSRP", e.target.value)}
                    placeholder="Unit SRP"
                    className={inputClass}
                  />
                </td>

                <td className="p-2">
                  <input
                    type="text"
                    value={item.store}
                    onChange={(e) => handleChange(i, "store", e.target.value)}
                    placeholder="Store"
                    className={inputClass}
                  />
                </td>

                <td className="p-2">
                  <input
                    type="text"
                    value={item.serials}
                    onChange={(e) => handleChange(i, "serials", e.target.value)}
                    placeholder="Serials"
                    className={inputClass}
                  />
                </td>

                <td className="p-2 text-center">
                  <button
                    type="button"
                    onClick={() => removeRow(i)}
                    className="text-red-600 hover:text-red-700 font-medium"
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="flex justify-between items-center mt-6">
          <button
            type="button"
            onClick={addRow}
            className="px-4 py-2 border border-gray-300 rounded text-gray-700 hover:bg-gray-100"
          >
            + Add Row
          </button>

          <button
            type="submit"
            className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  );
}
