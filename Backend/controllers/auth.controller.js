const { validationResult } = require("express-validator");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const axios = require("axios");
const User = require("../models/user.model");

const normalizeEmail = (email) => String(email || "").trim().toLowerCase();

const signAuthToken = (user) => {
  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is not configured");
  }
  return jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );
};

const formatAuthUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
  authProvider: user.authProvider || "email",
  ...(user.picture ? { picture: user.picture } : {}),
});

/**
 * Verify a Google OAuth access_token or ID token and ensure its audience
 * matches GOOGLE_CLIENT_ID when configured.
 */
async function verifyGoogleToken(token) {
  const expectedClientId = process.env.GOOGLE_CLIENT_ID?.trim();

  // Primary flow: access_token issued by Google Identity Services useGoogleLogin()
  try {
    const [infoRes, userRes] = await Promise.all([
      axios.get(
        `https://oauth2.googleapis.com/tokeninfo?access_token=${encodeURIComponent(token)}`
      ),
      axios.get("https://www.googleapis.com/oauth2/v3/userinfo", {
        headers: { Authorization: `Bearer ${token}` },
      }),
    ]);

    const tokenAudience = infoRes.data?.aud || infoRes.data?.azp;
    if (expectedClientId && tokenAudience !== expectedClientId) {
      return { error: "Google token does not match configured client ID", status: 401 };
    }

    return { profile: { ...infoRes.data, ...userRes.data } };
  } catch {
    // Fallback flow: ID token (JWT credential)
    try {
      const idRes = await axios.get(
        `https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(token)}`
      );
      if (expectedClientId && idRes.data?.aud !== expectedClientId) {
        return { error: "Google ID token audience mismatch", status: 401 };
      }
      return { profile: idRes.data };
    } catch {
      return { error: "Invalid or expired Google token", status: 401 };
    }
  }
}

// REGISTER
module.exports.register = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const cleanName = String(req.body.name || "").trim();
    const normalizedEmail = normalizeEmail(req.body.email);
    const { password } = req.body;

    if (cleanName.length < 2) {
      return res.status(400).json({ message: "Name must be at least 2 characters" });
    }

    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      return res.status(400).json({ message: "Email already registered" });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const user = await User.create({
      name: cleanName,
      email: normalizedEmail,
      passwordHash,
      authProvider: "email",
      role: "student",
    });

    const token = signAuthToken(user);

    return res.status(201).json({
      message: "Account created successfully",
      token,
      user: formatAuthUser(user),
    });
  } catch (error) {
    if (error?.code === 11000) {
      return res.status(400).json({ message: "Email already registered" });
    }
    console.error("Register Error:", error.message);
    return res.status(500).json({ message: "Server error during registration" });
  }
};

// LOGIN
module.exports.login = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const normalizedEmail = normalizeEmail(req.body.email);
    const { password } = req.body;

    const user = await User.findOne({ email: normalizedEmail });
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    if (!user.passwordHash) {
      return res.status(401).json({
        message: "This account uses Google Sign-In. Please continue with Google.",
      });
    }

    const match = await bcrypt.compare(password, user.passwordHash);
    if (!match) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = signAuthToken(user);

    return res.status(200).json({
      token,
      user: formatAuthUser(user),
    });
  } catch (error) {
    console.error("Login Error:", error.message);
    return res.status(500).json({ message: "Server error during login" });
  }
};

// GOOGLE LOGIN / REGISTER
module.exports.googleLogin = async (req, res) => {
  try {
    const token = String(req.body?.token || "").trim();
    if (!token) {
      return res.status(400).json({ message: "Google token is required" });
    }

    const verification = await verifyGoogleToken(token);
    if (verification.error) {
      return res.status(verification.status || 401).json({ message: verification.error });
    }

    const { email, email_verified: emailVerified, name, sub: googleId, picture } =
      verification.profile;

    if (!email) {
      return res
        .status(400)
        .json({ message: "Google authentication failed: Email not provided" });
    }

    if (emailVerified === false || emailVerified === "false") {
      return res
        .status(401)
        .json({ message: "Google account email is not verified" });
    }

    const normalizedEmail = normalizeEmail(email);
    const lookupOr = [{ email: normalizedEmail }];
    if (googleId) {
      lookupOr.unshift({ googleId });
    }

    let user = await User.findOne({ $or: lookupOr });

    if (!user) {
      user = await User.create({
        name: String(name || "").trim() || normalizedEmail.split("@")[0],
        email: normalizedEmail,
        role: "student",
        googleId,
        picture,
        authProvider: "google",
      });
    } else {
      let updated = false;
      if (googleId && !user.googleId) {
        user.googleId = googleId;
        updated = true;
      }
      if (!user.authProvider) {
        user.authProvider = "google";
        updated = true;
      }
      if (picture && !user.picture) {
        user.picture = picture;
        updated = true;
      }
      if (updated) {
        await user.save();
      }
    }

    const jwtToken = signAuthToken(user);

    return res.status(200).json({
      token: jwtToken,
      user: formatAuthUser(user),
    });
  } catch (error) {
    console.error("Google Auth Error:", error.message);
    return res.status(500).json({ message: "Server error during Google authentication" });
  }
};

// LOGOUT
module.exports.logout = (_req, res) => {
  return res.status(200).json({ message: "Logged out successfully" });
};

// CURRENT AUTHENTICATED USER
module.exports.getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-passwordHash");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    return res.status(200).json({ user: formatAuthUser(user) });
  } catch (error) {
    console.error("GetMe Error:", error.message);
    return res.status(500).json({ message: "Server error" });
  }
};
