import React, { useState } from "react";
import { useNavigate } from "react-router";
import supabase from "../utils/supabase";

export default function AddStudentPage() {
    const navigate = useNavigate();
    const [student, setStudent] = useState({
        firstName: "",
        lastName: "",
        course: "",
        yearLevel: "",
    });
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setStudent((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const { error } = await supabase.from("students").insert([student]);

            if (error) throw error;

            alert(`✅ Student Added: ${student.firstName} ${student.lastName}`);
            navigate("/");
        } catch (error) {
            alert("❌ Error adding student: " + error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 via-indigo-100 to-purple-100 p-6">
            <div className="w-full max-w-md bg-white shadow-2xl rounded-3xl overflow-hidden transform transition-all duration-300 hover:scale-[1.02]">
                {/* Header */}
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 py-6 text-center">
                    <h1 className="text-3xl font-bold text-white tracking-wide">
                        Add New Student
                    </h1>
                    <p className="text-indigo-100 text-sm mt-1">
                        Fill in the student details below
                    </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="p-6 space-y-5">
                    <div>
                        <label className="block text-gray-700 font-semibold mb-1">
                            First Name
                        </label>
                        <input
                            type="text"
                            name="firstName"
                            value={student.firstName}
                            onChange={handleChange}
                            placeholder="e.g. John Michael"
                            required
                            className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                        />
                    </div>

                    <div>
                        <label className="block text-gray-700 font-semibold mb-1">
                            Last Name
                        </label>
                        <input
                            type="text"
                            name="lastName"
                            value={student.lastName}
                            onChange={handleChange}
                            placeholder="e.g. Pugales"
                            required
                            className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                        />
                    </div>

                    <div>
                        <label className="block text-gray-700 font-semibold mb-1">
                            Course
                        </label>
                        <select
                            name="course"
                            value={student.course}
                            onChange={handleChange}
                            required
                            className="w-full border border-gray-300 rounded-lg px-4 py-2.5 bg-white text-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                        >
                            <option value="">Select Course</option>
                            <option value="BSIT">BSIT - Information Technology</option>
                            <option value="BSCS">BSCS - Computer Science</option>
                            <option value="BSEMC">
                                BSEMC - Entertainment & Multimedia Computing
                            </option>
                            <option value="BSIS">BSIS - Information Systems</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-gray-700 font-semibold mb-1">
                            Year Level
                        </label>
                        <select
                            name="yearLevel"
                            value={student.yearLevel}
                            onChange={handleChange}
                            required
                            className="w-full border border-gray-300 rounded-lg px-4 py-2.5 bg-white text-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                        >
                            <option value="">Select Year Level</option>
                            <option value="1">1st Year</option>
                            <option value="2">2nd Year</option>
                            <option value="3">3rd Year</option>
                            <option value="4">4th Year</option>
                        </select>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className={`w-full ${loading
                            ? "bg-gray-400"
                            : "bg-gradient-to-r from-blue-600 to-purple-600"
                            } text-white py-3 rounded-lg font-semibold shadow-md hover:shadow-lg hover:opacity-90 transition-all duration-200`}
                    >
                        {loading ? "Adding..." : "Add Student"}
                    </button>
                </form>

                <div className="text-center text-sm text-gray-500 py-3 border-t">
                    © {new Date().getFullYear()} Student Management System
                </div>
            </div>
        </div>
    );
}
