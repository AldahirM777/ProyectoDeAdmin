const User = require("../models/User");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {
  try {
    const { nombre, email, password, confirmPassword, rol } = req.body;

    if (!nombre || !email || !password) {
      return res.status(400).json({ success: false, message: "Por favor completa todos los campos" });
    }

    // Si viene confirmPassword, validar que coincidan
    if (confirmPassword && password !== confirmPassword) {
      return res.status(400).json({ success: false, message: "Las contraseñas no coinciden" });
    }

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ success: false, message: "El email ya está registrado" });
    }

    const userRol = rol || "empleado";
    const user = await User.create({ nombre, email, password, rol: userRol });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || "tu_secreto_jwt", { expiresIn: "7d" });

    res.status(201).json({
      success: true,
      message: "Usuario registrado exitosamente",
      token,
      user: { id: user._id, nombre: user.nombre, email: user.email, rol: user.rol },
    });
  } catch (error) {
    console.error("❌ Error en registro:", error);
    res.status(500).json({ success: false, message: error.message, stack: error.stack });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: "Por favor proporciona email y contraseña" });
    }

    const user = await User.findOne({ email }).select("+password");
    if (!user) {
      return res.status(401).json({ success: false, message: "Credenciales inválidas" });
    }

    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: "Credenciales inválidas" });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || "tu_secreto_jwt", { expiresIn: "7d" });

    res.status(200).json({
      success: true,
      message: "Sesión iniciada",
      token,
      user: { id: user._id, nombre: user.nombre, email: user.email, rol: user.rol },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    res.status(200).json({ success: true, user });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json({ success: true, users });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateUser = async (req, res) => {
  try {
    const { nombre, email } = req.body;
    const user = await User.findByIdAndUpdate(req.params.id, { nombre, email }, { new: true, runValidators: true });

    if (!user) {
      return res.status(404).json({ success: false, message: "Usuario no encontrado" });
    }

    res.status(200).json({ success: true, message: "Usuario actualizado", user });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
      return res.status(404).json({ success: false, message: "Usuario no encontrado" });
    }

    res.status(200).json({ success: true, message: "Usuario eliminado" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
