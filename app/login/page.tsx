"use client";
import Link from "next/link"
import { useEffect, useRef, useState } from "react";
import {
  RecaptchaVerifier,
  signInWithPhoneNumber,
  ConfirmationResult,
} from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useRouter } from "next/navigation";

export default function PhoneLogin() {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [confirmation, setConfirmation] =
    useState<ConfirmationResult | null>(null);
  const [otpDigits, setOtpDigits] = useState<string[]>(Array(6).fill(""));

  // 🔔 POPUP STATE (EXISTING)
  const [popupMessage, setPopupMessage] = useState<string | null>(null);

  // ⏱️ ADDED: TIMER STATE
  const [timeLeft, setTimeLeft] = useState(60);

  const recaptchaRef = useRef<RecaptchaVerifier | null>(null);
  const router = useRouter();

  useEffect(() => {
    if (!recaptchaRef.current) {
      recaptchaRef.current = new RecaptchaVerifier(
        auth,
        "recaptcha-container",
        { size: "invisible" }
      );
    }

    return () => {
      recaptchaRef.current?.clear();
      recaptchaRef.current = null;
    };
  }, []);

  // ⏱️ ADDED: COUNTDOWN EFFECT
  useEffect(() => {
    if (!confirmation || timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [confirmation, timeLeft]);

  const sendOtp = async () => {
    try {
      if (!recaptchaRef.current) return;

      const result = await signInWithPhoneNumber(
        auth,
        `+91${phone}`,
        recaptchaRef.current
      );

      setConfirmation(result);

      // ⏱️ ADDED
      setTimeLeft(60);

      setPopupMessage("OTP sent successfully");
    } catch (error: any) {
      setPopupMessage(error.message || "Failed to send OTP");
    }
  };

  const verifyOtp = async () => {
    try {
      if (!confirmation) return;

      await confirmation.confirm(otp.trim());
      setPopupMessage("Login successful");

      setTimeout(() => {
        router.replace("/");
      }, 1200);
    } catch {
      setPopupMessage("Invalid OTP");
    }
  };

  return (
    <>
      {/* ===== PAGE HEADER ===== */}
      <section className="page-title">
        <div className="container text-center">
          <h1>Login</h1>
          <ul className="breadcrumb justify-content-center">
            <li><a href="/">Homepage</a></li>
            
          </ul>
        </div>
      </section>

      {/* ===== LOGIN SECTION ===== */}
      <section className="login-section flat-spacing">
        <div className="container">
          <div className="row">

            {/* LEFT */}
            <div className="col-lg-6">
              <h3 className="mb-4">Login</h3>

              {!confirmation ? (
                <>
                  <div className="input-group mb-3">
                    <span className="input-group-text">+91</span>
                    <input
                      type="tel"
                      className="form-control"
                      placeholder="Enter mobile number"
                      value={phone}
                      onChange={(e) =>
                        setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))
                      }
                    />
                  </div>
                  <div className="tf-cart-checkbox pb_20">
                      <input type="checkbox" id="footer-agree" />
                      <label htmlFor="footer-agree" className="text-caption-1 ms-1">
                           By clicking subscribe, you agree to the{" "}
                        <Link href="/terms">Terms of Service</Link> and{" "}
                        <Link href="/privacy">Privacy Policy</Link>.
                      </label>
                    </div>

                  <button className="btn btn-dark w-100" onClick={sendOtp}>
                    Send OTP
                  </button>
                </>
              ) : (
                <>
                  {/* OTP BOXES */}
                  <div className="d-flex gap-2 mb-3">
                    {otpDigits.map((digit, index) => (
                      <input
                        key={index}
                        id={`otp-${index}`}
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        className="form-control text-center"
                        value={digit}
                        onChange={(e) => {
                          const value = e.target.value.replace(/\D/, "");
                          const newOtp = [...otpDigits];
                          newOtp[index] = value;
                          setOtpDigits(newOtp);
                          setOtp(newOtp.join(""));

                          if (value && index < 5) {
                            document.getElementById(`otp-${index + 1}`)?.focus();
                          }
                        }}
                        onKeyDown={(e) => {
                          if (e.key === "Backspace" && !otpDigits[index] && index > 0) {
                            document.getElementById(`otp-${index - 1}`)?.focus();
                          }
                        }}
                      />
                    ))}
                  </div>

                  {/* ⏱️ ADDED: TIMER + RESEND */}
                  <div className="text-center mb-3">
                    {timeLeft > 0 ? (
                      <span className="text-muted">
                        Resend OTP in <b>{timeLeft}s</b>
                      </span>
                    ) : (
                      <button
                        className="btn btn-link p-0"
                        onClick={sendOtp}
                      >
                        Resend OTP
                      </button>
                    )}
                  </div>

                  <button className="btn btn-dark w-100" onClick={verifyOtp}>
                    Verify OTP
                  </button>
                </>
              )}
            </div>

            {/* DIVIDER */}
            <div className="col-lg-1 d-none d-lg-block">
              <div className="vertical-divider"></div>
            </div>

            {/* RIGHT */}
            <div className="col-lg-5">
              <h3>New Customer</h3>
              <p>
                Be part of our growing family of new customers!
                Join us today and unlock a world of exclusive benefits.
              </p>
              <a href="/register" className="btn btn-outline-dark">
                Register
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CENTER POPUP MODAL ===== */}
      {popupMessage && (
        <div
          className="modal fade show"
          style={{ display: "block", backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content text-center">
              <div className="modal-body">
                <p className="mb-3">{popupMessage}</p>
                <button
                  className="btn btn-dark"
                  onClick={() => setPopupMessage(null)}
                >
                  OK
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* REQUIRED */}
      <div id="recaptcha-container"></div>
    </>
  );
}