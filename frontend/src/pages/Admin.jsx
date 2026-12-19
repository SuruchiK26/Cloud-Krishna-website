import { useEffect, useState } from "react";
import api from "../services/api";
import logo from "../assets/cloud-krishna-logo.png";
import { Menu, X } from "lucide-react";

export default function Admin() {
  const [students, setStudents] = useState([]);
  const [open, setOpen] = useState(false);


  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    if (!token) {
      window.location.href = "/admin-login";
      return;
    }

    api
      .get("/admin/students", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setStudents(res.data))
      .catch(() => {
        localStorage.removeItem("adminToken");
        window.location.href = "/admin-login";
      });
  }, []);

  const logout = () => {
  localStorage.removeItem("adminToken");
  setOpen(false);
  window.location.href = "/";
};


  return (
    <div className="min-h-screen bg-[#F2F6FA]">
      {/* ===== NAVBAR ===== */}
      <header className="sticky top-0 z-50 bg-white border-b shadow-sm">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
    <div className="flex items-center justify-between">
      
      {/* Logo + Brand */}
      <div className="flex items-center gap-3 cursor-pointer">
        <img src={logo} alt="Cloud Krishna Logo" className="h-9 w-9" />
        <span className="text-lg sm:text-xl font-bold text-primary tracking-wide">
          Cloud Krishna
        </span>
      </div>

      {/* Desktop Logout */}
      <button
        onClick={logout}
        className="bg-primary text-white px-6 py-2 rounded-full shadow-md
                       hover:bg-blue-900 hover:shadow-lg hover:scale-105
                       transition duration-300"
      >
        Logout
      </button>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition"
        onClick={() => setOpen(!open)}
      >
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>
    </div>

    {/* Mobile Menu */}
    {open && (
      <div className="md:hidden mt-4 rounded-xl bg-[#F2F6FA] shadow-inner">
        <div className="flex flex-col divide-y">
          <span className="px-4 py-3 text-sm text-gray-600 font-medium">
            Admin Dashboard
          </span>

          <button
            onClick={logout}
            className="px-4 py-3 text-left text-red-600 font-semibold
                       hover:bg-red-50 transition"
          >
            Logout
          </button>
        </div>
      </div>
    )}
  </div>
</header>


      {/* ===== CONTENT ===== */}
      <main className="max-w-7xl mx-auto px-6 py-10">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-[#1F3A5F]">
              Student Applications
            </h2>
            <p className="text-gray-600 mt-1">
              Total Applications:{" "}
              <span className="font-semibold">{students.length}</span>
            </p>
          </div>
        </div>

        {/* Table Card */}
        <div className="bg-white rounded-2xl shadow-lg overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-[#1F3A5F] text-white">
              <tr>
                <th className="p-4 text-left">Name</th>
                <th className="p-4 text-left">Email</th>
                <th className="p-4 text-left">Mobile</th>
                <th className="p-4 text-left">Course</th>
                <th className="p-4 text-left">Year</th>
                <th className="p-4 text-left">Resume</th>
              </tr>
            </thead>

            <tbody>
              {students.map((s, index) => (
                <tr
                  key={s._id}
                  className={`border-t hover:bg-blue-50 transition ${
                    index % 2 === 0 ? "bg-white" : "bg-gray-50"
                  }`}
                >
                  <td className="p-4 font-medium">{s.name}</td>
                  <td className="p-4">{s.email}</td>
                  <td className="p-4">{s.mobile}</td>
                  <td className="p-4">{s.course}</td>
                  <td className="p-4">{s.year}</td>
                  <td className="p-4">
                    {s.resume ? (
                      <a
                        href={`http://localhost:5000/uploads/${s.resume}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-blue-700 font-semibold hover:underline"
                      >
                        View Resume
                      </a>
                    ) : (
                      <span className="text-gray-400">—</span>
                    )}
                  </td>
                </tr>
              ))}

              {students.length === 0 && (
                <tr>
                  <td
                    colSpan="6"
                    className="p-8 text-center text-gray-500"
                  >
                    No student applications found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
