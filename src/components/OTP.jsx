import { useState, useEffect } from "react";

export default function OTP() {
  const [otp, setOtp] = useState("");
  const [timeLeft, setTimeLeft] = useState(120);
  const [timerActive, setTimerActive] = useState(true);

  useEffect(() => {
    if (!timerActive) return;

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setTimerActive(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [timerActive]);

  const formatTime = () => {
    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;

    if (minutes < 10) {
      minutes = "0" + minutes;
    }

    if (seconds < 10) {
      seconds = "0" + seconds;
    }

    return minutes + ":" + seconds;
  };

  const handleResend = () => {
    if (timeLeft === 0) {
      setTimeLeft(120);
      setTimerActive(true);
      setOtp("");
    }
  };

  const handleSubmit = () => {
    console.log("OTP:",otp);
  };

  return (
    <div
      style={{margin: "200px" }}
      className="mx-auto w-25 text-center border border-1 rounded-4 shadow-lg p-4"
    >
      <h5>Time left: {formatTime()}</h5>

      <input
        type="text"
        value={otp}
        onChange={(e) => setOtp(e.target.value)}
        placeholder="Enter OTP"
        maxLength={4}
        className="p-2 w-100 mt-4 border border-primary rounded-2 form-control"
      />

      <button
        disabled={otp.length < 4}
        className="p-2 w-100 mt-2 btn btn-success"
        onClick={handleSubmit}
      >
        Submit
      </button>

      <button
        disabled={timeLeft !== 0}
        onClick={handleResend}
        className="p-2 mt-2 btn btn-link"
      >
        Resend OTP
      </button>
    </div>
  );
}
