import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, Lock, Loader2 } from "lucide-react";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import GoogleIcon from "@/components/GoogleIcon";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const [showOtp, setShowOtp] = useState(false);
  const [otpCode, setOtpCode] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setLoading(true);

    try {
      // TODO: подключить backend регистрацию
      console.log({
        email,
        password,
      });

      setShowOtp(true);

    } catch (err) {
      setError(err.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };


  const handleVerify = async () => {
    setError("");
    setLoading(true);

    try {
      // TODO: подключить проверку OTP через backend

      console.log({
        email,
        otpCode,
      });

      window.location.href = "/";

    } catch (err) {
      setError(err.message || "Invalid verification code");
    } finally {
      setLoading(false);
    }
  };


  const handleResend = async () => {
    setError("");

    // TODO: resend OTP через backend

    console.log("Resend code:", email);
  };


  return (
    <div className="min-h-screen bg-background flex">

      <div className="hidden lg:block lg:w-1/2 relative overflow-hidden">

        <img
          src="/images/jewelry.png"
          alt="Jewelry"
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/20" />

        <Link
          to="/"
          className="absolute top-8 left-8 font-display text-3xl tracking-wider text-white"
        >
          LUNARA
        </Link>

      </div>


      <div className="w-full lg:w-1/2 flex items-center justify-center px-8 py-16">

        <div className="w-full max-w-sm">


          <Link
            to="/"
            className="lg:hidden font-display text-2xl tracking-wider block mb-12 text-center"
          >
            LUNARA
          </Link>


          {showOtp ? (

            <>
              <span className="text-[11px] uppercase tracking-[0.25em] text-accent block mb-3">
                Almost There
              </span>

              <h1 className="font-display text-3xl tracking-wide mb-3">
                Verify Email
              </h1>


              <p className="text-muted-foreground text-sm mb-8">
                Enter verification code for <strong>{email}</strong>
              </p>


              {error && (
                <div className="mb-5 p-3 border border-destructive/30 bg-destructive/5 text-destructive text-sm">
                  {error}
                </div>
              )}


              <div className="flex justify-center mb-8">

                <InputOTP
                  maxLength={6}
                  value={otpCode}
                  onChange={setOtpCode}
                  autoFocus
                >

                  <InputOTPGroup>

                    <InputOTPSlot index={0}/>
                    <InputOTPSlot index={1}/>
                    <InputOTPSlot index={2}/>
                    <InputOTPSlot index={3}/>
                    <InputOTPSlot index={4}/>
                    <InputOTPSlot index={5}/>

                  </InputOTPGroup>

                </InputOTP>

              </div>


              <button
                onClick={handleVerify}
                disabled={loading || otpCode.length < 6}
                className="w-full bg-foreground text-background py-3.5 text-[11px] uppercase tracking-[0.2em]"
              >

                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin inline mr-2"/>
                    Verifying...
                  </>
                ) : (
                  "Verify & Continue"
                )}

              </button>


              <p className="text-sm text-muted-foreground text-center mt-6">

                Didn't receive it?{" "}

                <button
                  onClick={handleResend}
                  className="text-foreground underline"
                >
                  Resend
                </button>

              </p>

            </>


          ) : (

            <>


              <span className="text-[11px] uppercase tracking-[0.25em] text-accent block mb-3">
                Join Us
              </span>


              <h1 className="font-display text-3xl md:text-4xl tracking-wide mb-8">
                Create Account
              </h1>


              <button
                onClick={() => console.log("Google login")}
                className="w-full flex items-center justify-center gap-3 border border-border px-6 py-3.5 text-sm mb-6"
              >

                <GoogleIcon className="w-4 h-4"/>

                Continue with Google

              </button>



              <div className="relative mb-6">

                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-border"/>
                </div>

                <div className="relative flex justify-center text-xs uppercase">

                  <span className="bg-background px-3 text-muted-foreground">
                    or
                  </span>

                </div>

              </div>



              {error && (

                <div className="mb-5 p-3 border border-destructive/30 bg-destructive/5 text-destructive text-sm">
                  {error}
                </div>

              )}



              <form
                onSubmit={handleSubmit}
                className="space-y-4"
              >


                <div>

                  <label className="text-[11px] uppercase tracking-[0.15em] text-muted-foreground block mb-2">
                    Email
                  </label>


                  <div className="relative">

                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground"/>


                    <input
                      type="email"
                      value={email}
                      onChange={e=>setEmail(e.target.value)}
                      required
                      className="w-full border border-border bg-transparent pl-10 pr-4 py-3 text-sm"
                    />

                  </div>

                </div>



                <div>

                  <label className="text-[11px] uppercase tracking-[0.15em] text-muted-foreground block mb-2">
                    Password
                  </label>


                  <div className="relative">

                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4"/>


                    <input
                      type="password"
                      value={password}
                      onChange={e=>setPassword(e.target.value)}
                      required
                      className="w-full border border-border bg-transparent pl-10 pr-4 py-3 text-sm"
                    />

                  </div>

                </div>



                <div>

                  <label className="text-[11px] uppercase tracking-[0.15em] text-muted-foreground block mb-2">
                    Confirm Password
                  </label>


                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={e=>setConfirmPassword(e.target.value)}
                    required
                    className="w-full border border-border bg-transparent px-4 py-3 text-sm"
                  />

                </div>



                <button
                  disabled={loading}
                  className="w-full bg-foreground text-background py-3.5"
                >

                  {loading ? "Creating..." : "Create Account"}

                </button>


              </form>



              <p className="text-sm text-muted-foreground text-center mt-8">

                Already have an account?{" "}

                <Link
                  to="/login"
                  className="text-foreground underline"
                >
                  Sign in
                </Link>

              </p>


            </>

          )}

        </div>

      </div>

    </div>
  );
}