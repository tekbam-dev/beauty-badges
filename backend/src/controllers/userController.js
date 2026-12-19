
import bcrypt from "bcryptjs";
import { prisma } from "../config/database.js";

// Register a new user.
export const registerUser = async (req, res) => {
  try {
    // 1. Extract registration details from the request body.
    const { name, email, password } = req.body;

    // 2. Validate the required fields.
    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof password !== "string" ||
      !name.trim() ||
      !email.trim() ||
      !password
    ) {
      return res.status(400).json({
        success: false,
        message: "Name, email and password are required."
      });
    }

    // 3. Check the minimum password length.
    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must contain at least 8 characters."
      });
    }

    // 4. Normalise the email address.
    const normalisedEmail = email.trim().toLowerCase();

    // 5. Hash the password before storing it.
    const passwordHash = await bcrypt.hash(password, 12);

    // 6. Create the user in the database.
    const user = await prisma.user.create({
      data: {
        name: name.trim(),
        email: normalisedEmail,
        passwordHash
      },
      // Only return these fields to the client.
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true
      }
    });

    // 7. Send the successful response.
    return res.status(201).json({
      success: true,
      message: "User registered successfully.",
      data: user
    });

  } catch (error) {
    // Handle duplicate email addresses.
    if (error.code === "P2002") {
      return res.status(409).json({
        success: false,
        message: "An account with this email already exists."
      });
    }

    console.error("User registration error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to register user."
    });
  }
};
