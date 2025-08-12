import { users } from "../db/users";
import { RegisterRequest, RegisterResponse, LoginRequest, LoginResponse } from "../types/auth";
import { v4 as uuidv4 } from "uuid";


// check mikonim hamchin useri to ghablan dahstim ya na 
export async function registerUser(data: RegisterRequest): Promise<RegisterResponse> {
  const usernameExists = users.some(u => u.username.toLowerCase() === data.username.toLowerCase());
  const emailExists = users.some(u => u.email.toLowerCase() === data.email.toLowerCase());

  // tekrari bod in
  if (usernameExists || emailExists) {
    return { success: false, message: "Username or email already exists." };
  }

  // nabod ye id migire va push mishe to db
  users.push({
    id: uuidv4(),
    username: data.username,
    email: data.email,
    password: data.password,

  });

  //va inam return mikonam 
  return { success: true, message: "User registered successfully." };
}



export async function loginUser(data: LoginRequest): Promise<LoginResponse> {
  // identifier barabar har kodom shod user hamon karbare 
  const user = users.find(
    u =>
      u.username.toLowerCase() === data.identifier.toLowerCase() ||
      u.email.toLowerCase() === data.identifier.toLowerCase()
  );

  // agr nashod khat ya agr karbar pyda shod vali pass yeki nabod bazam khata
  if (!user || user.password !== data.password) {
    return { success: false, message: "Invalid credentials." };
  }
  // dar gheyre in sorat payamo bargardon 
  return { success: true, message: "Login successful." };
}
