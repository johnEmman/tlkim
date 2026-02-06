"use client";

import { useState } from "react";

export default function Page() {
  const [form, setForm] = useState({
    branch: "",
    name: "",
    date: "",
    competitors: {
      hp: "",
      lenovo: "",
      acer: "",
      asus: "",
      machenike: "",
      chuwi: "",
      ningmei: "",
    },
    ciss: {
      hp: "",
      epson: "",
      brother: "",
      canon: "",
    },
    narratives: "",
  });

  const handleChange = (e: any) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleNestedChange = (
    section: "competitors" | "ciss",
    key: string,
    value: string,
  ) => {
    setForm({
      ...form,
      [section]: { ...form[section], [key]: value },
    });
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();
    console.log("HP EOD REPORT", form);
    alert("EOD Report submitted");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="text-black py-4 space-y-8 max-w-4xl"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-semibold">HP EOD Report</h1>
          <p className="text-xs text-gray-500">End of day summary</p>
        </div>
        <button
          type="submit"
          className="px-5 py-2 text-sm bg-black text-white rounded-md"
        >
          Submit
        </button>
      </div>

      {/* Basic Info */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <input
          name="branch"
          placeholder="Branch"
          className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-black"
          onChange={handleChange}
        />
        <input
          name="name"
          placeholder="Name"
          className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-black"
          onChange={handleChange}
        />
        <input
          name="date"
          type="date"
          className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-black"
          onChange={handleChange}
        />
      </div>

      {/* Competitors */}
      <section className="space-y-2">
        <h2 className="text-sm font-medium text-gray-700">Competitors</h2>
        <div className="border border-gray-200 rounded-lg divide-y">
          {Object.keys(form.competitors).map((key) => (
            <div
              key={key}
              className="flex items-center justify-between px-4 py-2"
            >
              <span className="text-sm capitalize text-gray-600">{key}</span>
              <input
                className="w-20 border border-gray-300 rounded-md px-2 py-1 text-sm text-right focus:outline-none focus:ring-1 focus:ring-black"
                placeholder="0"
                onChange={(e) =>
                  handleNestedChange("competitors", key, e.target.value)
                }
              />
            </div>
          ))}
        </div>
      </section>

      {/* CISS */}
      <section className="space-y-2">
        <h2 className="text-sm font-medium text-gray-700">CISS</h2>
        <div className="border border-gray-200 rounded-lg divide-y">
          {Object.keys(form.ciss).map((key) => (
            <div
              key={key}
              className="flex items-center justify-between px-4 py-2"
            >
              <span className="text-sm capitalize text-gray-600">{key}</span>
              <input
                className="w-20 border border-gray-300 rounded-md px-2 py-1 text-sm text-right focus:outline-none focus:ring-1 focus:ring-black"
                placeholder="0"
                onChange={(e) =>
                  handleNestedChange("ciss", key, e.target.value)
                }
              />
            </div>
          ))}
        </div>
      </section>

      {/* Narratives */}
      <section className="space-y-2">
        <h2 className="text-sm font-medium text-gray-700">Narratives</h2>
        <textarea
          name="narratives"
          rows={4}
          placeholder="Short summary of the day"
          className="border border-gray-300 rounded-md px-3 py-2 w-full text-sm focus:outline-none focus:ring-1 focus:ring-black"
          onChange={handleChange}
        />
      </section>
    </form>
  );
}
