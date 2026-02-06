"use client";

import { useState } from "react";

type Attendance = {
  date: string;
  timeIn: string;
  timeOut: string;
  remarks?: string;
};

export default function DailyTaskForm() {
  const [form, setForm] = useState({
    name: "",
    outlet: "",
    cutoff: "",
    dayOff: "",
    attendance: [
      { date: "", timeIn: "", timeOut: "", remarks: "" },
    ] as Attendance[],
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAttendanceChange = (
    index: number,
    field: keyof Attendance,
    value: string,
  ) => {
    const updated = [...form.attendance];
    updated[index][field] = value;
    setForm({ ...form, attendance: updated });
  };

  const addRow = () => {
    setForm({
      ...form,
      attendance: [
        ...form.attendance,
        { date: "", timeIn: "", timeOut: "", remarks: "" },
      ],
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Format header info
    let formatted = `Name: ${form.name}\nOutlet: ${form.outlet}\nCut off: ${form.cutoff}\nDay off: ${form.dayOff}\n\n`;

    // Format attendance
    form.attendance.forEach((row) => {
      if (!row.timeIn && !row.timeOut) {
        formatted += `${row.date}, Rest day\n`;
      } else {
        formatted += `${row.date}, ${row.timeIn}-${row.timeOut}${row.remarks ? " " + row.remarks : ""}\n`;
      }
    });

    // Delay execution to ensure we're in the browser
    setTimeout(() => {
      if (navigator.clipboard) {
        navigator.clipboard
          .writeText(formatted)
          .then(() => alert("Daily task copied to clipboard!"))
          .catch((err) => console.error("Copy failed:", err));
      } else {
        console.warn("Clipboard API not available");
        alert("Clipboard API not available. Check console for formatted data.");
        console.log(formatted);
      }
    }, 0);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className=" text-black py-3 h-[20rem] overflow-auto space-y-6 max-w-4xl"
    >
      {/* Actions */}
      <div className="flex justify-end items-end gap-3">
        <div className="gap-3 flex">
          <button
            type="button"
            onClick={addRow}
            className="px-4 py-2 border rounded"
          >
            + Add Row
          </button>

          <button
            type="submit"
            className="px-6 py-2 bg-black text-white rounded"
          >
            Submit Daily Task
          </button>
        </div>
      </div>
      {/* Header Info */}
      <div className="grid grid-cols-2 gap-4">
        <input
          name="name"
          placeholder="Name"
          className="input border border-gray-400 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
          onChange={handleChange}
        />
        <input
          name="outlet"
          placeholder="Outlet"
          className="input border border-gray-400 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
          onChange={handleChange}
        />
        <input
          name="cutoff"
          placeholder="Cut-off (e.g. Jan 16–30, 2026)"
          className="input border border-gray-400 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
          onChange={handleChange}
        />
        <input
          name="dayOff"
          placeholder="Day Off"
          className="input border border-gray-400 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
          onChange={handleChange}
        />
      </div>

      {/* Attendance Table */}
      <div className="border rounded-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2">Date</th>
              <th className="p-2">Time In</th>
              <th className="p-2">Time Out</th>
              <th className="p-2">Remarks</th>
            </tr>
          </thead>
          <tbody>
            {form.attendance.map((row, i) => (
              <tr key={i} className="border-t">
                <td className="p-2">
                  <input
                    type="date"
                    className="input"
                    onChange={(e) =>
                      handleAttendanceChange(i, "date", e.target.value)
                    }
                  />
                </td>
                <td className="p-2">
                  <input
                    type="time"
                    className="input"
                    onChange={(e) =>
                      handleAttendanceChange(i, "timeIn", e.target.value)
                    }
                  />
                </td>
                <td className="p-2">
                  <input
                    type="time"
                    className="input"
                    onChange={(e) =>
                      handleAttendanceChange(i, "timeOut", e.target.value)
                    }
                  />
                </td>
                <td className="p-2">
                  <input
                    placeholder="early out / OT / etc"
                    className="input"
                    onChange={(e) =>
                      handleAttendanceChange(i, "remarks", e.target.value)
                    }
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </form>
  );
}
