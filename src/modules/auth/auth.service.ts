import { AppDataSource } from "../../config/data_source";
import { User } from "./user.entity";
import { RegisterRequest, RegisterResponse, LoginRequest, LoginResponse } from "./auth.types";
import bcrypt from "bcrypt";
import jwt, { SignOptions } from "jsonwebtoken";
import { JWT_SECRET, JWT_EXPIRES_IN, SALT_ROUNDS } from "../../config";

//gerefan repo user
export async function registerUser(data: RegisterRequest): Promise<RegisterResponse> {
  try {
    const userRepo = AppDataSource.getRepository(User);
    const username = data.username.trim();
    const email = data.email.trim().toLowerCase();
    const password = data.password;
    // tamiz kadrdan vorodi ha
    const existingUser = await userRepo.findOne({
      where: [
        { username },
        { email }
      ]
    });

    // user va email tekrari nabashe
    if (existingUser) {
      return { success: false, message: "Username or email already exists." };
    }

    // hash kardam password
    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

    // sakhte instance az user va zakhire to db
    const newUser = userRepo.create({ username, email, password: hashedPassword });
    const savedUser = await userRepo.save(newUser);

    const payload = { id: savedUser.id, username: savedUser.username };
    const options: SignOptions = { expiresIn: JWT_EXPIRES_IN as SignOptions["expiresIn"] };
    const token = jwt.sign(payload, JWT_SECRET, options);

    return { success: true, message: "User registered successfully.", token };
  } catch (error) {
    console.error('Registration error:', error);
    return { success: false, message: "Registration failed. Please try again." };
  }
}

// daryaft repo az user va peyda kardan karbar bar asas 
// email or username
export async function loginUser(data: LoginRequest): Promise<LoginResponse> {
  try {
    const userRepo = AppDataSource.getRepository(User);
    const identifier = data.identifier.trim();

    const user = await userRepo.findOne({
      where: [
        { username: identifier },
        { email: identifier.toLowerCase() }
      ],
      // faghad fild haye lazm ro migirim
      select: ["id", "username", "email", "password"],
    });

    // user vojod dashte bashe
    if (!user) {
      return { success: false, message: "Invalid credentials." };
    }

    //moghayese password
    const isMatch = await bcrypt.compare(data.password, user.password);
    if (!isMatch) {
      return { success: false, message: "Invalid credentials." };
    }

    //jwt va log 
    const payload = { id: user.id, username: user.username };
    const options: SignOptions = { expiresIn: JWT_EXPIRES_IN as SignOptions["expiresIn"] };
    const token = jwt.sign(payload, JWT_SECRET, options);

    return { success: true, message: "Login successful.", token };
  } catch (error) {
    console.error('Login error:', error);
    return { success: false, message: "Login failed. Please try again." };
  }
}
