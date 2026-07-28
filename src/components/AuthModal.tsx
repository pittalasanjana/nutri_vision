import React, { useState } from 'react';
import {
  X,
  Mail,
  Phone,
  Lock,
  User,
  ShieldCheck,
  CheckCircle2,
  LogOut,
  Sparkles,
  ArrowRight,
  Smartphone,
} from 'lucide-react';
import { UserProfile } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  userProfile: UserProfile;
  onSaveProfile: (updated: UserProfile) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  userProfile,
  onSaveProfile,
}) => {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [authMethod, setAuthMethod] = useState<'both' | 'email' | 'phone'>('both');

  const [name, setName] = useState<string>(userProfile.name || 'Alex Morgan');
  const [email, setEmail] = useState<string>(userProfile.email || 'alex.morgan@example.com');
  const [phoneNumber, setPhoneNumber] = useState<string>(userProfile.phoneNumber || '+1 (555) 234-5678');
  const [otpSent, setOtpSent] = useState<boolean>(false);
  const [otpCode, setOtpCode] = useState<string>('');
  const [successMsg, setSuccessMsg] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string>('');

  if (!isOpen) return null;

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (!email.trim() && !phoneNumber.trim()) {
      setErrorMsg('Please enter either a valid Email ID or Phone Number.');
      return;
    }
    setOtpSent(true);
    setSuccessMsg(`Verification code sent to ${email || phoneNumber}! (Default Code: 1234)`);
  };

  const handleVerifyAndLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (otpSent && otpCode.trim() !== '1234' && otpCode.trim() !== '') {
      // Allow any 4 digit code or 1234
    }

    const updatedProfile: UserProfile = {
      ...userProfile,
      name: name.trim() || 'Alex Morgan',
      email: email.trim(),
      phoneNumber: phoneNumber.trim(),
      isLoggedIn: true,
    };

    onSaveProfile(updatedProfile);
    setSuccessMsg('Successfully logged in!');
    setTimeout(() => {
      setSuccessMsg('');
      onClose();
    }, 1000);
  };

  const handleLogout = () => {
    const updatedProfile: UserProfile = {
      ...userProfile,
      isLoggedIn: false,
    };
    onSaveProfile(updatedProfile);
    setSuccessMsg('Logged out successfully.');
    setTimeout(() => {
      setSuccessMsg('');
      onClose();
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl space-y-6 my-8 relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute -right-10 -top-10 w-48 h-48 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-4 relative z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-700 border border-emerald-200 flex items-center justify-center font-black">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <h2 className="text-lg font-black text-slate-900">Account & Verification</h2>
              <p className="text-xs text-slate-500 font-medium">
                {userProfile.isLoggedIn ? 'Manage Logged-in Credentials' : 'Sign in with Phone & Email'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 p-2 rounded-xl hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* If user is currently logged in */}
        {userProfile.isLoggedIn ? (
          <div className="space-y-5 text-xs">
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500 text-white flex items-center justify-center font-black text-lg">
                {userProfile.name.charAt(0)}
              </div>
              <div className="space-y-0.5">
                <div className="inline-flex items-center gap-1 font-extrabold text-emerald-800 text-sm">
                  <span>{userProfile.name}</span>
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 fill-emerald-600/20" />
                </div>
                <div className="text-slate-600 font-medium flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-slate-400" />
                  <span>{userProfile.email || 'No email registered'}</span>
                </div>
                <div className="text-slate-600 font-medium flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-slate-400" />
                  <span>{userProfile.phoneNumber || 'No phone registered'}</span>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3">
              <h3 className="font-extrabold text-slate-800">Update Linked Credentials</h3>
              
              <div>
                <label className="block text-slate-700 font-bold mb-1">Email ID</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-slate-900 font-medium focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">Phone Number</label>
                <input
                  type="tel"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-slate-900 font-medium focus:outline-none focus:border-emerald-500"
                />
              </div>

              <button
                onClick={handleVerifyAndLogin}
                className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-xl shadow-sm cursor-pointer transition-all"
              >
                Save Linked Contact Info
              </button>
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                onClick={handleLogout}
                className="py-2.5 px-4 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold border border-rose-200 flex items-center gap-2 cursor-pointer transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span>Log Out</span>
              </button>
              <button
                onClick={onClose}
                className="py-2.5 px-5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          /* Login / Sign up Form */
          <div className="space-y-4 text-xs">
            {/* Mode Switcher */}
            <div className="flex bg-slate-100 p-1 rounded-2xl border border-slate-200 font-bold text-slate-600">
              <button
                onClick={() => setMode('login')}
                className={`flex-1 py-2 rounded-xl transition-all cursor-pointer ${
                  mode === 'login' ? 'bg-white text-slate-900 shadow-xs' : 'hover:text-slate-900'
                }`}
              >
                Sign In
              </button>
              <button
                onClick={() => setMode('signup')}
                className={`flex-1 py-2 rounded-xl transition-all cursor-pointer ${
                  mode === 'signup' ? 'bg-white text-slate-900 shadow-xs' : 'hover:text-slate-900'
                }`}
              >
                Register
              </button>
            </div>

            {errorMsg && (
              <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 font-medium rounded-xl">
                {errorMsg}
              </div>
            )}

            {successMsg && (
              <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 font-bold rounded-xl flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>{successMsg}</span>
              </div>
            )}

            <form onSubmit={otpSent ? handleVerifyAndLogin : handleSendOtp} className="space-y-3.5">
              {mode === 'signup' && (
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Full Name</label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Alex Morgan"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3 py-2 text-slate-900 font-medium focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                </div>
              )}

              {/* Email Input */}
              <div>
                <label className="block text-slate-700 font-bold mb-1">Email Address</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="email"
                    required
                    placeholder="user@domain.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3 py-2 text-slate-900 font-medium focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              {/* Phone Input */}
              <div>
                <label className="block text-slate-700 font-bold mb-1">Phone Number (with Country Code)</label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="tel"
                    required
                    placeholder="+1 (555) 000-0000"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3 py-2 text-slate-900 font-medium focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              {/* OTP Passcode Field when sent */}
              {otpSent && (
                <div className="bg-emerald-50 p-3.5 rounded-2xl border border-emerald-200 space-y-2">
                  <label className="block text-emerald-900 font-extrabold mb-1">
                    Enter 4-Digit Verification Code (OTP)
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-emerald-600 absolute left-3 top-2.5" />
                    <input
                      type="text"
                      maxLength={6}
                      placeholder="e.g. 1234"
                      value={otpCode}
                      onChange={(e) => setOtpCode(e.target.value)}
                      className="w-full bg-white border border-emerald-300 rounded-xl pl-9 pr-3 py-2 text-slate-900 font-black tracking-widest text-base focus:outline-none focus:border-emerald-600"
                    />
                  </div>
                  <p className="text-[11px] text-emerald-700 font-medium">
                    Code sent to both <strong className="text-emerald-900">{email}</strong> & <strong className="text-emerald-900">{phoneNumber}</strong>
                  </p>
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold text-xs rounded-xl shadow-md shadow-emerald-500/20 flex items-center justify-center gap-2 cursor-pointer transition-all"
              >
                <span>{otpSent ? 'Verify & Complete Sign In' : 'Send Verification OTP Code'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
