function Login() {
  return (
    <div className="grid place-items-center justify-center min-h-screen bg-gray-50 px-4">
      <div className="w-1000 max-w-sm rounded-2xl bg-blue-900 p-8 shadow-xl">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-blue-100 mb-2">Login</h1>
          <div className="h-1 bg-gradient-to-r from-blue-500 to-blue-700 rounded-full"></div>
        </div>

        {/* Form */}
        <form className="space-y-6">
          {/* Email Field */}
          <div>
            <label htmlFor="email" className="block text-sm font-semibold text-blue-100 mb-2">
              Email
            </label>
            <input
              type="email"
              id="email"
              placeholder="Enter your email"
              className="w-full px-4 py-3 rounded-lg bg-blue-800 text-blue-100 placeholder-blue-300 border-2 border-blue-700 focus:border-blue-500 focus:outline-none transition"
            />
          </div>

          {/* Password Field */}
          <div>
            <label htmlFor="password" className="block text-sm font-semibold text-blue-100 mb-2">
              Password
            </label>
            <input
              type="password"
              id="password"
              placeholder="Enter your password"
              className="w-full px-4 py-3 rounded-lg bg-blue-800 text-blue-100 placeholder-blue-300 border-2 border-blue-700 focus:border-blue-500 focus:outline-none transition"
            />
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-blue-500 text-blue-100 font-semibold py-3 rounded-lg hover:bg-blue-600 transition duration-200 mt-8"
          >
            Login
          </button>
        </form>

        {/* Footer Links */}
        <div className="mt-8 space-y-3 border-t border-blue-700 pt-6">
          <div className="text-center">
            <a href="#" className="text-sm text-blue-300 hover:text-blue-100 transition">
              Forgot Password?
            </a>
          </div>
          <div className="text-center text-sm text-blue-300">
            Don't have an account?{" "}
            <a href="#" className="text-blue-100 font-semibold hover:underline transition">
              Sign Up
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Login;
