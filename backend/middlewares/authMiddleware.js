const jwt = require("jsonwebtoken");

const protect = async (req, res, next) => {
  try {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
      token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
      return res.status(401).json({ success: false, message: "No estás autorizado para acceder a esta ruta" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || "tu_secreto_jwt");
    req.user = { id: decoded.id };
    next();
  } catch (error) {
    res.status(401).json({ success: false, message: "Token inválido" });
  }
};

module.exports = { protect };
