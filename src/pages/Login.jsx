import { useState } from 'react';
import instagramLogo from '../assets/instalogo.svg';

export default function Login({ onLogin, onSignupClick, onForgotPasswordClick }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});

  const handleSocialLogin = (provider) => {
    setLoading(true);
    // Simulate loading
    setTimeout(() => {
      setLoading(false);
      console.log(`${provider} login clicked`);
      if (onLogin) onLogin({ email: `${provider.toLowerCase()}-user@example.com` });
    }, 1500);
  };

  const handleEmailLogin = (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!email) {
      newErrors.email = 'Email is required.';
    }
    if (!password) {
      newErrors.password = 'Password is required.';
    }
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setErrors({});
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      console.log("Email login:", { email, password });
      if (onLogin) onLogin({ email });
    }, 1500);
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-0">
        {/* Left Section - Branding */}
        <div className="hidden lg:flex flex-col justify-between p-8 bg-white/40 rounded-l-2xl backdrop-blur-md border border-white/50 shadow-xl">
          <div>
            <h1 className="text-5xl font-bold bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-4 pb-1">
              Welcome to Speech
            </h1>
            <p className="text-lg text-slate-600">
              Prototype Speech-Driven UIs
            </p>
          </div>

          {/* Features */}
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-lg bg-cyan-500/20 flex items-center justify-center">
                  <span className="text-2xl">⚡</span>
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-slate-800">Lightning Fast</h3>
                <p className="text-sm text-slate-600">Instant response times</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-lg bg-purple-500/20 flex items-center justify-center">
                  <span className="text-2xl">🎤</span>
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-slate-800">Voice Ready</h3>
                <p className="text-sm text-slate-600">Speech-driven interface</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-lg bg-pink-500/20 flex items-center justify-center">
                  <span className="text-2xl">📱</span>
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-slate-800">Responsive</h3>
                <p className="text-sm text-slate-600">Works on all devices</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Section - Login Form */}
        <div className="flex flex-col justify-center p-8 bg-white/60 rounded-r-2xl lg:rounded-r-2xl rounded-l-2xl lg:rounded-l-none backdrop-blur-md border border-white/50 shadow-xl">
          <div className="w-full max-w-sm mx-auto">
            {/* Mobile Branding */}
            <div className="lg:hidden mb-8 text-center">
              <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-2 pb-1">
                Welcome to Speech
              </h1>
              <p className="text-sm text-slate-500">Prototype Speech-Driven UIs</p>
            </div>

            {/* Sign In Header */}
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-slate-800 mb-2">Sign in</h2>
              <p className="text-sm text-slate-500">Enter your email and password below</p>
            </div>

            {/* Email Form */}
            <form onSubmit={handleEmailLogin} className="space-y-4 mb-6">
              {/* Email Input */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  className="w-full px-4 py-3 bg-white border border-slate-200 focus:border-purple-400 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition"
                />
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
              </div>

              {/* Password Input */}
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-2">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    required
                    className="w-full px-4 py-3 bg-white border border-slate-200 focus:border-purple-400 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-500 hover:text-slate-700"
                  >
                    {showPassword ? (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    ) : (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-4.803m5.596-3.856a3.375 3.375 0 11-4.753 4.753m4.753-4.753L3 3m6 6l12 12m0 0l-1.414 1.414M3 3l1.414 1.414" />
                      </svg>
                    )}
                  </button>
                </div>
                {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
                <button
                  type="button"
                  onClick={onForgotPasswordClick}
                  className="text-xs text-purple-600 hover:text-purple-700 mt-2 inline-block"
                >
                  Forgot password?
                </button>
              </div>

              {/* Remember Me */}
              <div className="flex items-center gap-2">
                <input
                  id="remember"
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded border-purple-400/30 bg-white/5 cursor-pointer accent-purple-500"
                />
                <label htmlFor="remember" className="text-sm text-slate-600 cursor-pointer">
                  Remember me
                </label>
              </div>

              {/* Sign In Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full mt-6 bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 disabled:from-cyan-600 disabled:to-purple-700 disabled:opacity-50 text-white font-semibold py-3 px-4 rounded-lg transition duration-300 disabled:cursor-not-allowed transform hover:scale-105 active:scale-95"
              >
                {loading ? 'Signing in...' : 'Sign in'}
              </button>
            </form>

          <div className="relative mb-6">
          <div className="absolute inset-0 flex items-center">
    <div className="w-full border-t border-slate-300"></div>
  </div>

  <div className="relative flex justify-center">
    <span className="px-3 bg-white text-sm text-slate-500">
      Or continue with
    </span>
  </div>
</div>

            {/* Social Login Buttons */}
            <div className="grid grid-cols-4 gap-3 mb-4">
              {/* Gmail */}
              <button
                onClick={() => handleSocialLogin('Gmail')}
                disabled={loading}
                className="flex items-center justify-center gap-2 bg-white hover:bg-red-50 border border-slate-200 hover:border-red-300 text-slate-700 py-3 px-3 rounded-lg transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                title="Login with Gmail"
              >
                <svg className="w-6 h-6" viewBox="0 0 48 48">
                  <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>
                  <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.42-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path>
                  <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>
                  <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
                  <path fill="none" d="M0 0h48v48H0z"></path>
                </svg>
              </button>

              {/* Facebook */}
              <button
                onClick={() => handleSocialLogin('Facebook')}
                disabled={loading}
                className="flex items-center justify-center gap-2 bg-white hover:bg-blue-50 border border-slate-200 hover:border-blue-300 text-slate-700 py-3 px-3 rounded-lg transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                title="Login with Facebook"
              >
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" fill="#1877F2"/>
                </svg>
              </button>

              {/* Instagram */}
              <button
                onClick={() => handleSocialLogin('Instagram')}
                disabled={loading}
                className="flex items-center justify-center gap-2 bg-white hover:bg-pink-50 border border-slate-200 hover:border-pink-300 text-slate-700 py-3 px-3 rounded-lg transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                title="Login with Instagram"
              >
                <img src={instagramLogo} alt="Instagram" className="w-6 h-6" />
              </button>

              {/* LinkedIn */}
              <button
                onClick={() => handleSocialLogin('LinkedIn')}
                disabled={loading}
                className="flex items-center justify-center gap-2 bg-white hover:bg-blue-50 border border-slate-200 hover:border-blue-300 text-slate-700 py-3 px-3 rounded-lg transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                title="Login with LinkedIn"
              >
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" fill="#0A66C2"/>
                </svg>
              </button>
            </div>

            {/* Sign Up Link */}
            <div className="text-center mt-6">
              <p className="text-sm text-slate-600">
                Don't have an account?{' '}
                <button onClick={onSignupClick} className="font-medium text-purple-600 hover:text-purple-500 hover:underline transition">
                  Sign up
                </button>
              </p>
            </div>

            {/* Footer */}
            <p className="text-center text-xs text-slate-400 mt-8">
              By continuing, you agree to our{' '}
              <button className="underline hover:text-purple-300 transition">
                Terms of Service
              </button>
              {' '}&{' '}
              <button className="underline hover:text-purple-300 transition">
                Privacy Policy
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
