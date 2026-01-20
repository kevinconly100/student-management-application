import { FaUser, FaEnvelope, FaPhone, FaBook, FaMapMarkerAlt, FaPaperclip, FaCheckCircle, FaSync } from 'react-icons/fa';

function StudentForm() {
  return (
    <div className="grid place-items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 px-4">
      <div className="w-full max-w-md bg-gradient-to-br from-blue-900 to-blue-800 rounded-lg shadow-xl p-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-blue-100 mb-3">Student Form</h1>
          <div className="h-1 bg-gradient-to-r from-blue-500 to-blue-700 rounded-full"></div>
        </div>

        {/* Form Card */}
        <form className="space-y-4">
          {/* Full Name Field */}
          <div className="flex items-center gap-3 border-b border-blue-700 pb-3">
            <FaUser className="text-blue-200 flex-shrink-0" />
            <input
              type="text"
              id="fullname"
              placeholder="Full Name"
              required
              className="flex-1 bg-transparent text-sm text-blue-100 placeholder-blue-300 focus:outline-none"
            />
          </div>

          {/* Email Field */}
          <div className="flex items-center gap-3 border-b border-blue-700 pb-3">
            <FaEnvelope className="text-blue-200 flex-shrink-0" />
            <input
              type="email"
              id="email"
              placeholder="Email"
              required
              className="flex-1 bg-transparent text-sm text-blue-100 placeholder-blue-300 focus:outline-none"
            />
          </div>

          {/* Phone Number Field */}
          <div className="flex items-center gap-3 border-b border-blue-700 pb-3">
            <FaPhone className="text-blue-200 flex-shrink-0" />
            <input
              type="tel"
              id="phone"
              placeholder="Phone Number"
              required
              className="flex-1 bg-transparent text-sm text-blue-100 placeholder-blue-300 focus:outline-none"
            />
          </div>

          {/* Class Field */}
          <div className="flex items-center gap-3 border-b border-blue-700 pb-3">
            <FaBook className="text-blue-200 flex-shrink-0" />
            <input
              type="text"
              id="class"
              placeholder="Class/Grade"
              required
              className="flex-1 bg-transparent text-sm text-blue-100 placeholder-blue-300 focus:outline-none"
            />
          </div>

          {/* Address Field */}
          <div className="flex items-center gap-3 border-b border-blue-700 pb-3">
            <FaMapMarkerAlt className="text-blue-200 flex-shrink-0" />
            <input
              type="text"
              id="address"
              placeholder="Address"
              required
              className="flex-1 bg-transparent text-sm text-blue-100 placeholder-blue-300 focus:outline-none"
            />
          </div>

          {/* File Upload Field */}
          <div className="flex items-center gap-3 border-b border-blue-700 pb-3">
            <FaPaperclip className="text-blue-200 flex-shrink-0" />
            <input
              type="file"
              id="attachment"
              accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
              className="flex-1 text-sm text-blue-100 file:mr-3 file:bg-blue-500 file:text-white file:border-none file:px-3 file:py-1 file:rounded file:cursor-pointer file:text-xs file:font-semibold hover:file:bg-blue-600"
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-3 mt-6 pt-4 border-t border-blue-700">
            <button
              type="submit"
              className="flex-1 bg-blue-500 text-white font-semibold py-2 rounded-lg hover:bg-blue-400 transition flex items-center justify-center gap-2"
            >
              <FaCheckCircle /> Submit
            </button>
            <button
              type="reset"
              className="flex-1 bg-blue-700 text-blue-100 font-semibold py-2 rounded-lg hover:bg-blue-600 transition flex items-center justify-center gap-2"
            >
              <FaSync /> Clear
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default StudentForm;
