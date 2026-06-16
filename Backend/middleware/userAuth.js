import jwt from "jsonwebtoken";

const userAuth = async (req, res, next) => {
  const { token } = req.cookies;
  if (!token) {
    return res.json({ success: false, message: "Not authorized login again" });
  }
  try {
    const tokendecode = jwt.verify(token, process.env.JWT_SECRET);
    console.log(tokendecode);
    if (tokendecode?.id) {
      const body = {
        userId: tokendecode?.id,
      };
      req.body = body;
    } else {
      return res.json({
        success: false,
        message: "Not Authorised login again",
      });
    }
    next();
  } catch (error) {
    console.log(error);
    return res.json({ success: false, message: error.message });
  }
};
export default userAuth;
