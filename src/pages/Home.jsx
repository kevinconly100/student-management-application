import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 px-4 py-20">
      {/* Header */}
      <div className="text-center mb-16 mt-8">
        <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">
          Student Management System
        </h1>
        <p className="text-lg md:text-xl text-gray-600">
          Manage Students, Teachers And Academic Routines With Us
        </p>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
        
        {/* Students Card */}
        <div className="rounded-2xl bg-blue-900 p-8 shadow-lg hover:shadow-2xl transition transform hover:scale-105">
          <div className="mb-6 text-center">
            <h2 className="text-2xl font-bold text-blue-100 mb-2">Students</h2>
            <div className="h-1 bg-gradient-to-r from-blue-500 to-blue-700 rounded-full w-12 mx-auto"></div>
          </div>
          <p className="text-blue-200 text-sm mb-6 leading-relaxed">
            Login or Sign up as a student to submit your information and manage your profile.
          </p>
          <Link to="/login">
            <button className="w-full bg-blue-500 text-blue-100 font-semibold py-3 rounded-lg hover:bg-blue-600 transition duration-200">
              Student Login
            </button>
          </Link>
        </div>

        {/* Teachers Card */}
        <div className="rounded-2xl bg-blue-900 p-8 shadow-lg hover:shadow-2xl transition transform hover:scale-105">
          <div className="mb-6 text-center">
            <h2 className="text-2xl font-bold text-blue-100 mb-2">Teachers</h2>
            <div className="h-1 bg-gradient-to-r from-blue-500 to-blue-700 rounded-full w-12 mx-auto"></div>
          </div>
          <p className="text-blue-200 text-sm mb-6 leading-relaxed">
            Login as a teacher to access and manage student records and academic information.
          </p>
          <Link to="/login">
            <button className="w-full bg-blue-500 text-blue-100 font-semibold py-3 rounded-lg hover:bg-blue-600 transition duration-200">
              Teachers Login
            </button>
          </Link>
        </div>

        {/* Sign Up Card */}
        <div className="rounded-2xl bg-blue-900 p-8 shadow-lg hover:shadow-2xl transition transform hover:scale-105">
          <div className="mb-6 text-center">
            <h2 className="text-2xl font-bold text-blue-100 mb-2">Register</h2>
            <div className="h-1 bg-gradient-to-r from-blue-500 to-blue-700 rounded-full w-12 mx-auto"></div>
          </div>
          <p className="text-blue-200 text-sm mb-6 leading-relaxed">
            Create a new account for students or teachers to get started with our system.
          </p>
          <Link to="/signup">
            <button className="w-full bg-blue-500 text-blue-100 font-semibold py-3 rounded-lg hover:bg-blue-600 transition duration-200">
              Sign Up
            </button>
          </Link>
        </div>

        {/* Student Form Card */}
        <div className="rounded-2xl bg-blue-900 p-8 shadow-lg hover:shadow-2xl transition transform hover:scale-105">
          <div className="mb-6 text-center">
            <h2 className="text-2xl font-bold text-blue-100 mb-2">Student Form</h2>
            <div className="h-1 bg-gradient-to-r from-blue-500 to-blue-700 rounded-full w-12 mx-auto"></div>
          </div>
          <p className="text-blue-200 text-sm mb-6 leading-relaxed">
            Fill and submit detailed information for student enrollment and record keeping.
          </p>
          <Link to="/student_form">
            <button className="w-full bg-blue-500 text-blue-100 font-semibold py-3 rounded-lg hover:bg-blue-600 transition duration-200">
              Fill Form
            </button>
          </Link>
        </div>

      </div>
    </div>
  );
}
export default Home;
