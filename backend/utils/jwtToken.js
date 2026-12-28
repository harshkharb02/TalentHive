export const sendToken = (user, statusCode, res, message) => {
  const { _id, name, role, email, phone } = user;
  res.status(statusCode).cookie("token", user.getJWTToken(), {
    httpOnly: true, secure: Boolean(process.env.VERCEL) || process.env.NODE_ENV === "production",
    sameSite: "lax", maxAge: (Number(process.env.COOKIE_EXPIRE) || 7) * 86400000
  }).json({ success: true, user: { _id, name, role, email, phone }, message });
};
