// controllers/auth.controller.js
import * as authService from '../services/auth.service.js';

export const login = async (req, res) => {
  try {
    const result = await authService.login(req.body);

    res
      // .cookie('refreshToken', result.refreshToken, {
      //   httpOnly: true,
      //   secure: process.env.NODE_ENV === 'production',
      //   sameSite: 'strict',
      // })
      .json({
        message: "Login successful",
        token: result.token,
        admin: result.admin,
      });

  } catch (err) {
    res.status(401).json({ error: err.message });
  }
};

export const register = async (req, res) => {
  try {
    const admin = await authService.register(req.body);
    console.log(admin);

    res.status(201).json({
      message: "Registration successful",
      admin,
    });

  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const logout = async (req, res) => {
  try {
    res.clearCookie('refreshToken');

    const result = await authService.logout();

    res.json(result);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};