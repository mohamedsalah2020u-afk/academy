export type UserRole = "teacher" | "student";


export type User = {
  id: number;
  name: string;
  phone: string;
  grade?: string;
  role: UserRole;
};


export function getUser(): User | null {

  if (typeof window === "undefined") {
    return null;
  }

  const user = localStorage.getItem("student");

  if (!user) {
    return null;
  }

  return JSON.parse(user);
}


export function isTeacher() {

  const user = getUser();

  return user?.role === "teacher";
}


export function isStudent() {

  const user = getUser();

  return user?.role === "student";
}