import { useState } from "react";
import { useGoogleLogin } from "@react-oauth/google";
import { googleLoginUser } from "../api/auth.api";
import useAuth from "../utils/useAuth";
import { useNavigate } from "react-router-dom";

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || "";
const isGoogleConfigured =
  Boolean(GOOGLE_CLIENT_ID) && !GOOGLE_CLIENT_ID.includes("placeholder");

function GoogleAuthButton({ setAlertMsg, text = "Google Account" }) {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const handleGoogleLogin = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      setIsLoading(true);
      try {
        if (setAlertMsg) setAlertMsg("");
        const googleToken = tokenResponse?.access_token || tokenResponse?.credential;
        if (!googleToken) {
          throw new Error("Google sign-in did not return an access token.");
        }
        const data = await googleLoginUser(googleToken);
        if (!data?.user || !data?.token) {
          throw new Error(data?.message || "Google authentication failed");
        }
        login(data.user, data.token);
        navigate("/dashboard", { replace: true });
      } catch (err) {
        if (setAlertMsg) setAlertMsg(err.message || "Google authentication failed");
      } finally {
        setIsLoading(false);
      }
    },
    onError: (err) => {
      setIsLoading(false);
      if (setAlertMsg) {
        setAlertMsg(
          err?.error_description || "Google Login Failed. Please try again."
        );
      }
    },
    onNonOAuthError: (err) => {
      setIsLoading(false);
      if (!setAlertMsg) return;
      if (err?.type === "popup_failed_to_open") {
        setAlertMsg("Google sign-in popup was blocked. Please allow popups and try again.");
      } else if (err?.type === "popup_closed") {
        setAlertMsg("Google sign-in was cancelled before completion.");
      } else {
        setAlertMsg("Unable to launch Google sign-in. Please try again.");
      }
    },
  });

  const handleClick = () => {
    if (isLoading) return;
    if (setAlertMsg) setAlertMsg("");
    if (!isGoogleConfigured) {
      if (setAlertMsg) {
        setAlertMsg("Google Sign-In is not configured. Missing VITE_GOOGLE_CLIENT_ID.");
      }
      return;
    }
    handleGoogleLogin();
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={isLoading}
      className="flex items-center justify-center gap-2.5 w-full bg-surface/50 dark:bg-surface/10 border border-border/60 py-2.5 rounded-xl font-semibold hover:bg-muted/30 transition-all text-sm text-foreground shadow-sm hover:shadow-md cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
    >
      <img
        src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/500px-Google_%22G%22_logo.svg.png"
        alt="Google"
        className="w-4 h-4"
      />
      {isLoading ? "Connecting Google..." : text}
    </button>
  );
}

export default GoogleAuthButton;
