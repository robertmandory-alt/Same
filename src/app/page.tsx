'use client';

import { useState } from 'react';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'signin' | 'signup'>('signin');
  const [signinData, setSigninData] = useState({ email: '', password: '' });
  const [signupData, setSignupData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('ورود:', signinData);
    // Add authentication logic here
  };

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    if (signupData.password !== signupData.confirmPassword) {
      alert('رمز عبور و تکرار آن مطابقت ندارند');
      return;
    }
    console.log('ثبت‌نام:', signupData);
    // Add registration logic here
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-teal-900 to-slate-900 p-4 relative overflow-hidden">
      {/* Persian pattern background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%2314b8a6' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      {/* Decorative elements */}
      <div className="absolute top-20 right-20 w-64 h-64 bg-teal-500/20 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-20 w-80 h-80 bg-amber-500/20 rounded-full blur-3xl" />

      {/* Main card */}
      <div className="relative w-full max-w-md">
        {/* Decorative top border */}
        <div className="absolute -top-1 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-teal-400 to-transparent" />
        <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-32 h-8 bg-gradient-to-b from-teal-400/30 to-transparent blur-xl" />

        <div className="bg-slate-800/90 backdrop-blur-xl rounded-2xl shadow-2xl border border-teal-500/20 overflow-hidden">
          {/* Header with Persian pattern */}
          <div className="bg-gradient-to-r from-teal-600 to-teal-700 p-6 relative overflow-hidden">
            <div className="absolute inset-0 opacity-20" style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M20 20.5V18H0v-2h20v-2H0v-2h20v-2H0V8h20V6H0V4h20V2H0V0h22v20h2V0h2v20h2V0h2v20h2V0h2v20h2V0h2v20h2v2H20v-1.5zM0 20h2v20H0V20zm4 0h2v20H4V20zm4 0h2v20H8V20zm4 0h2v20h-2V20zm4 0h2v20h-2V20zm4 4h20v2H20v-2zm0 4h20v2H20v-2zm0 4h20v2H20v-2zm0 4h20v2H20v-2z' fill='%23ffffff' fill-opacity='1' fill-rule='evenodd'/%3E%3C/svg%3E")`,
            }} />
            <h1 className="text-3xl font-bold text-white text-center relative">
              خوش آمدید
            </h1>
            <p className="text-teal-100 text-center mt-2 text-sm relative">
              لطفا وارد حساب کاربری خود شوید یا ثبت‌نام کنید
            </p>
          </div>

          {/* Tabs */}
          <div className="flex border-b border-slate-700" dir="rtl">
            <button
              onClick={() => setActiveTab('signin')}
              className={`flex-1 py-4 text-center font-semibold transition-all relative ${
                activeTab === 'signin'
                  ? 'text-teal-400 bg-slate-750'
                  : 'text-slate-400 hover:text-slate-300 hover:bg-slate-800/50'
              }`}
            >
              {activeTab === 'signin' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-teal-400 to-transparent" />
              )}
              ورود
            </button>
            <button
              onClick={() => setActiveTab('signup')}
              className={`flex-1 py-4 text-center font-semibold transition-all relative ${
                activeTab === 'signup'
                  ? 'text-teal-400 bg-slate-750'
                  : 'text-slate-400 hover:text-slate-300 hover:bg-slate-800/50'
              }`}
            >
              {activeTab === 'signup' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-teal-400 to-transparent" />
              )}
              ثبت‌نام
            </button>
          </div>

          {/* Forms */}
          <div className="p-6" dir="rtl">
            {activeTab === 'signin' ? (
              <form onSubmit={handleSignIn} className="space-y-5">
                <div className="space-y-2">
                  <label htmlFor="signin-email" className="text-sm font-medium text-slate-300 block">
                    ایمیل
                  </label>
                  <input
                    id="signin-email"
                    type="email"
                    required
                    value={signinData.email}
                    onChange={(e) => setSigninData({ ...signinData, email: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-900/50 border border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent text-white placeholder-slate-500 transition-all"
                    placeholder="example@email.com"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="signin-password" className="text-sm font-medium text-slate-300 block">
                    رمز عبور
                  </label>
                  <input
                    id="signin-password"
                    type="password"
                    required
                    value={signinData.password}
                    onChange={(e) => setSigninData({ ...signinData, password: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-900/50 border border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent text-white placeholder-slate-500 transition-all"
                    placeholder="••••••••"
                  />
                </div>

                <div className="flex items-center justify-between text-sm">
                  <a href="#" className="text-teal-400 hover:text-teal-300 transition-colors">
                    فراموشی رمز عبور؟
                  </a>
                  <label className="flex items-center gap-2 text-slate-400 cursor-pointer">
                    <input type="checkbox" className="w-4 h-4 rounded border-slate-600 text-teal-500 focus:ring-teal-500 focus:ring-offset-slate-900" />
                    <span>مرا به خاطر بسپار</span>
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 text-white font-semibold rounded-lg shadow-lg shadow-teal-900/50 transition-all duration-300 hover:shadow-teal-900/70 hover:scale-[1.02] active:scale-[0.98]"
                >
                  ورود به حساب کاربری
                </button>
              </form>
            ) : (
              <form onSubmit={handleSignUp} className="space-y-5">
                <div className="space-y-2">
                  <label htmlFor="signup-name" className="text-sm font-medium text-slate-300 block">
                    نام و نام خانوادگی
                  </label>
                  <input
                    id="signup-name"
                    type="text"
                    required
                    value={signupData.name}
                    onChange={(e) => setSignupData({ ...signupData, name: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-900/50 border border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent text-white placeholder-slate-500 transition-all"
                    placeholder="نام کامل خود را وارد کنید"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="signup-email" className="text-sm font-medium text-slate-300 block">
                    ایمیل
                  </label>
                  <input
                    id="signup-email"
                    type="email"
                    required
                    value={signupData.email}
                    onChange={(e) => setSignupData({ ...signupData, email: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-900/50 border border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent text-white placeholder-slate-500 transition-all"
                    placeholder="example@email.com"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="signup-password" className="text-sm font-medium text-slate-300 block">
                    رمز عبور
                  </label>
                  <input
                    id="signup-password"
                    type="password"
                    required
                    value={signupData.password}
                    onChange={(e) => setSignupData({ ...signupData, password: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-900/50 border border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent text-white placeholder-slate-500 transition-all"
                    placeholder="حداقل ۸ کاراکتر"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="signup-confirm" className="text-sm font-medium text-slate-300 block">
                    تکرار رمز عبور
                  </label>
                  <input
                    id="signup-confirm"
                    type="password"
                    required
                    value={signupData.confirmPassword}
                    onChange={(e) => setSignupData({ ...signupData, confirmPassword: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-900/50 border border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent text-white placeholder-slate-500 transition-all"
                    placeholder="رمز عبور را دوباره وارد کنید"
                  />
                </div>

                <label className="flex items-start gap-3 text-sm text-slate-400 cursor-pointer">
                  <input type="checkbox" required className="w-4 h-4 mt-0.5 rounded border-slate-600 text-teal-500 focus:ring-teal-500 focus:ring-offset-slate-900" />
                  <span>
                    من{' '}
                    <a href="#" className="text-teal-400 hover:text-teal-300">
                      قوانین و مقررات
                    </a>
                    {' '}را مطالعه کرده و می‌پذیرم
                  </span>
                </label>

                <button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 text-white font-semibold rounded-lg shadow-lg shadow-teal-900/50 transition-all duration-300 hover:shadow-teal-900/70 hover:scale-[1.02] active:scale-[0.98]"
                >
                  ایجاد حساب کاربری
                </button>
              </form>
            )}

            {/* Social login */}
            <div className="mt-6">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-700" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-slate-800 text-slate-400">یا ورود با</span>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <button className="flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-900/50 border border-slate-600 rounded-lg hover:bg-slate-900 hover:border-slate-500 transition-all text-slate-300 hover:text-white">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" />
                  </svg>
                  Google
                </button>
                <button className="flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-900/50 border border-slate-600 rounded-lg hover:bg-slate-900 hover:border-slate-500 transition-all text-slate-300 hover:text-white">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" />
                  </svg>
                  Facebook
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative bottom border */}
        <div className="absolute -bottom-1 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-teal-400 to-transparent" />
      </div>
    </div>
  );
}
