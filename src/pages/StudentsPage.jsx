import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import supabase from "../utils/supabase";

export default function StudentsPage() {
    const [students, setStudents] = useState([]);
    const navigate = useNavigate();

    const getStudents = async () => {
        const { data, error } = await supabase
            .from("students")
            .select("*")
            .order("id", { ascending: true });
        if (error) console.error("Error fetching students:", error);
        else setStudents(data || []);
    };

    useEffect(() => {
        getStudents();
    }, []);

    return (
        <main className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-8">
            <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
                {/* Header */}
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-4 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
                    <h1 className="text-2xl font-bold tracking-wide">Student List</h1>
                    <div className="flex gap-2">
                        <button
                            onClick={getStudents}
                            className="bg-white text-blue-600 font-semibold px-4 py-2 rounded-lg hover:bg-gray-100 transition-all duration-200"
                        >
                            Refresh
                        </button>
                        <button
                            onClick={() => navigate("/addStudent")}
                            className="bg-green-500 text-white font-semibold px-4 py-2 rounded-lg hover:bg-green-600 transition-all duration-200"
                        >
                            + Add Student
                        </button>
                    </div>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200 text-gray-800">
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wider">
                                    ID
                                </th>
                                <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wider">
                                    Name
                                </th>
                                <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wider">
                                    Course
                                </th>
                                <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wider">
                                    Year Level
                                </th>
                                <th className="px-6 py-3 text-center text-sm font-semibold uppercase tracking-wider">
                                    Actions
                                </th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-gray-200">
                            {students.length > 0 ? (
                                students.map((student) => (
                                    <tr
                                        key={student.id}
                                        className="hover:bg-blue-50 transition-all duration-150"
                                    >
                                        <td className="px-6 py-3 text-sm">{student.id}</td>
                                        <td className="px-6 py-3 text-sm font-medium text-gray-900">
                                            {student.firstName} {student.lastName}
                                        </td>
                                        <td className="px-6 py-3 text-sm">{student.course}</td>
                                        <td className="px-6 py-3 text-sm">{student.yearLevel}</td>
                                        <td className="px-6 py-3 text-center">
                                            <button className="bg-blue-600 text-white px-3 py-1 rounded-md text-xs font-semibold hover:bg-blue-700 transition-all">
                                                Edit
                                            </button>
                                            <button className="bg-red-500 text-white px-3 py-1 rounded-md text-xs font-semibold hover:bg-red-600 ml-2 transition-all">
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td
                                        colSpan="5"
                                        className="text-center py-6 text-gray-500 italic"
                                    >
                                        No students found
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Footer */}
                <div className="bg-gray-50 text-gray-500 text-sm text-center py-3">
                    Showing {students.length} student{students.length !== 1 && "s"}
                </div>
            </div>
        </main>
    );
}
