import React, { useState } from 'react';
import { Eye, EyeOff, AlertCircle } from 'lucide-react';

const LoginPage = ({ setCurrentPage }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = () => {
    // Clear previous errors
    setError('');
    
    // Basic validation
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }
    
    if (!email.includes('@')) {
      setError('Please enter a valid email address');
      return;
    }
    
    // Demo: Only accept specific credentials for demonstration
    const validEmail = 'demo@tastifi.com';
    const validPassword = 'password123';
    
    if (email !== validEmail || password !== validPassword) {
      setError('Invalid email or password. Try demo@tastifi.com with password123');
      return;
    }
    
    // Success - navigate to home
    setCurrentPage('home');
  };

  return (
    <div className="min-h-screen flex">
      <div className="flex-1 bg-orange-500 flex items-center justify-center p-8">
        <div className="text-center text-white">
          <div className="mb-8">
            <div className="w-100 h-100 mx-auto mb-4 flex items-center justify-center">
                <img src="https://storage.googleapis.com/pictographic/thumbnails/notion/Bueiy2DsG6nkXsOyOW5x.png"/>
            </div>
          </div>
          <h1 className="text-3xl font-bold mb-4">TastiFi brings flavors to your screen</h1>
          <p className="text-2xl opacity-90 text-gray-700">Discover delicious recipes and shop them</p>
        </div>
      </div>
      
      <div className="flex-1 bg-gray-50 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <div className="flex items-center mb-8">
            <span className="text-orange-500 text-2xl mr-2"><svg width="48" height="57" viewBox="0 0 52 61" fill="none" xmlns="http://www.w3.org/2000/svg">
<g filter="url(#filter0_d_52_434)">
<path d="M42.25 3.1C42.25 1.475 40.95 0.5 39.65 0.5H39C33.475 0.5 29.25 6.675 29.25 15.775V18.7C29.25 21.95 30.875 24.875 33.8 26.5C32.825 30.4 32.5 34.625 32.5 34.625V47.625C32.5 50.225 34.775 52.5 37.375 52.5C39.975 52.5 42.25 50.225 42.25 47.625V34.625C42.25 33.325 41.925 30.075 41.275 27.15C41.925 26.5 42.25 25.85 42.25 24.875V3.1ZM23.4 0.5H22.75V11.875C22.75 12.85 22.1 13.5 21.125 13.5C20.15 13.5 19.5 12.85 19.5 11.875V2.125C19.5 1.15 18.85 0.5 17.875 0.5C16.9 0.5 16.25 1.15 16.25 2.125V11.875C16.25 12.85 15.6 13.5 14.625 13.5C13.65 13.5 13 12.85 13 11.875V0.5H12.35C11.05 0.5 9.75 1.8 9.75 3.1V15.125C9.75 18.375 11.7 21.3 14.625 22.6C13.325 27.8 13 34.625 13 34.625V47.625C13 50.225 15.275 52.5 17.875 52.5C20.475 52.5 22.75 50.225 22.75 47.625V34.625C22.75 33 22.425 27.15 21.45 22.6C24.05 21.3 26 18.375 26 15.125V3.1C26 1.8 24.7 0.5 23.4 0.5Z" fill="#EB5E12"/>
</g>
<defs>
<filter id="filter0_d_52_434" x="6.75" y="0.5" width="40.5" height="60" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dx="1" dy="4"/>
<feGaussianBlur stdDeviation="2"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.15 0"/>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_52_434"/>
<feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_52_434" result="shape"/>
</filter>
</defs>
</svg>
</span>
<div className="text-4xl font-jockey text-gray-800">
        Tasti<span className="text-orange-500">Fi</span>
      </div>
    </div>

    {/* Make text left-aligned */}
    <h2 className="text-2xl font-bold text-gray-800 mb-2 text-left">Welcome Back!</h2>
    <p className="text-gray-600 mb-8 text-left">Sign in to your account</p>

    {/* Error message display */}
    {error && (
      <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg flex items-center">
        <AlertCircle size={16} className="mr-2" />
        {error}
      </div>
    )}

    <form className="space-y-6 text-left">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">E-mail ID</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
          placeholder="Enter your email"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent pr-12"
            placeholder="Enter your password"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400"
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>
      </div>

      <button
        type="button"
        onClick={handleLogin}
        className="w-full bg-orange-500 text-white py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors"
      >
        Login
      </button>

      <button
        type="button"
        className="w-full border border-gray-300 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors flex items-center justify-center"
      >
        <span className="mr-2">
        <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" width="25" height="25" viewBox="0 0 48 48">
<path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"></path><path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"></path><path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"></path><path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"></path>
</svg>
        </span>
        Continue with Google
      </button>
    </form>

    <p className="text-left text-gray-600 mt-6">
      Don't have an account? 
      <span 
        className="text-orange-500 font-semibold cursor-pointer ml-1"
        onClick={() => setCurrentPage('signup')}
      >
        Sign up now
      </span>
    </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;