import React, { createContext, useContext, useState, useEffect } from "react";
import { auth, googleProvider, facebookProvider } from "../lib/firebase";
import { signInWithPopup, signOut as firebaseSignOut } from "firebase/auth";

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
  phone?: string;
  role: "user" | "admin" | "seller" | "moderator";
  companyName?: string;
  joinedDate: string;
  addresses?: Address[];
  wishlist?: string[]; // Product IDs
  walletBalance?: number;
  isBanned?: boolean;
}

export interface Address {
  id: string;
  fullName: string;
  phone: string;
  address: string;
  city: string;
  postalCode?: string;
  country: string;
  isDefault: boolean;
}

interface AuthContextType {
  user: User | null;
  allUsers: User[];
  login: (email: string, password?: string, rememberMe?: boolean) => boolean;
  register: (name: string, email: string, password?: string, role?: User["role"], companyName?: string) => void;
  loginWithGoogle: () => Promise<boolean>;
  loginWithFacebook: () => Promise<boolean>;
  logout: () => void;
  deleteUser: (userId: string) => void;
  toggleBan: (userId: string) => void;
  toggleRole: (userId: string, role: User["role"]) => void;
  isAuthenticated: boolean;
  isAdmin: boolean;
  isSeller: boolean;
  isModerator: boolean;
  wishlist: any[];
  toggleWishlist: (product: any) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  // Current logged in user session
  const [user, setUser] = useState<User | null>(() => {
    const savedUser = localStorage.getItem("user");
    const sessionUser = sessionStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : sessionUser ? JSON.parse(sessionUser) : null;
  });

  // All registered users "database"
  const [allUsers, setAllUsers] = useState<User[]>(() => {
    const savedUsers = localStorage.getItem("allUsers");
    let users: User[] = savedUsers ? JSON.parse(savedUsers) : [];
    
    const adminUser: User = {
      id: "admin-1",
      name: "Admin User",
      email: "jaber69y9@gmail.com",
      password: "568969@@##",
      role: "admin",
      joinedDate: new Date().toISOString(),
    };

    // Remove any existing admin with the same email or ID to ensure we have the latest credentials
    // Also remove the old default admin if it exists (admin@gmail.com)
    users = users.filter(u => 
      u.email !== adminUser.email && 
      u.id !== adminUser.id && 
      u.email !== "admin@gmail.com"
    );
    
    // Add the correct admin
    users.unshift(adminUser);
    
    return users;
  });

  const [wishlist, setWishlist] = useState<any[]>(() => {
    const saved = localStorage.getItem("wishlist");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  const toggleWishlist = (product: any) => {
    setWishlist((prev) => {
      const exists = prev.find((item) => item.id === product.id);
      if (exists) {
        return prev.filter((item) => item.id !== product.id);
      }
      return [...prev, product];
    });
  };

  useEffect(() => {
    // This effect is now handled inside login/logout to support rememberMe
  }, [user]);

  useEffect(() => {
    localStorage.setItem("allUsers", JSON.stringify(allUsers));
  }, [allUsers]);

  const login = (email: string, password?: string, rememberMe: boolean = false) => {
    const foundUser = allUsers.find((u) => u.email === email);
    if (foundUser) {
      if (foundUser.isBanned) {
        alert("Your account has been suspended. Please contact support.");
        return false;
      }
      if (password && foundUser.password && foundUser.password !== password) {
        return false; // Invalid password
      }
      setUser(foundUser);
      if (rememberMe) {
        localStorage.setItem("user", JSON.stringify(foundUser));
      } else {
        sessionStorage.setItem("user", JSON.stringify(foundUser));
      }
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
    sessionStorage.removeItem("user");
  };

  const register = (name: string, email: string, password?: string, role?: User["role"], companyName?: string) => {
    const newUser: User = {
      id: Date.now().toString(),
      name,
      email,
      password,
      role: role || "user",
      companyName: role === "seller" ? companyName : undefined,
      joinedDate: new Date().toISOString(),
      isBanned: false,
    };
    setAllUsers((prev) => [...prev, newUser]);
    setUser(newUser); // Auto login after register
  };

  const handleSocialLogin = async (provider: any) => {
    if (!auth) {
      alert("Firebase is not configured. Please check src/lib/firebase.ts");
      return false;
    }

    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      
      // Check if user exists in our local DB
      let foundUser = allUsers.find((u) => u.email === user.email);
      
      if (foundUser && foundUser.isBanned) {
        alert("Your account has been suspended. Please contact support.");
        return false;
      }
      
      if (!foundUser) {
        // Auto register
        foundUser = {
          id: user.uid,
          name: user.displayName || "User",
          email: user.email || "",
          role: "user",
          joinedDate: new Date().toISOString(),
          isBanned: false,
        };
        setAllUsers((prev) => [...prev, foundUser!]);
      }
      
      setUser(foundUser);
      return true;
    } catch (error: any) {
      console.error("Social login error:", error);
      if (error.code === "auth/unauthorized-domain") {
        const domain = window.location.hostname;
        alert(`Domain not authorized. Please add "${domain}" to authorized domains in Firebase Console > Authentication > Settings.`);
      } else if (error.message && error.message.includes("invalid URL")) {
        alert("Firebase is not configured correctly. Please check your config.");
      } else {
        alert(`Social login failed: ${error.message}`);
      }
      return false;
    }
  };

  const loginWithGoogle = () => handleSocialLogin(googleProvider);
  const loginWithFacebook = () => handleSocialLogin(facebookProvider);

  // logout is already defined above, removing duplicate
  
  const deleteUser = (userId: string) => {
    setAllUsers((prev) => {
      const newUsers = prev.filter((u) => u.id !== userId);
      return newUsers;
    });
    if (user?.id === userId) {
      logout();
    }
  };

  const toggleBan = (userId: string) => {
    setAllUsers((prev) => {
      const newUsers = prev.map((u) => (u.id === userId ? { ...u, isBanned: !u.isBanned } : u));
      return newUsers;
    });
    if (user?.id === userId) {
      logout();
    }
  };

  const toggleRole = (userId: string, role: User["role"]) => {
    setAllUsers((prev) => {
      const newUsers = prev.map((u) => (u.id === userId ? { ...u, role } : u));
      return newUsers;
    });
    if (user?.id === userId) {
      setUser((prev) => prev ? { ...prev, role } : null);
    }
  };

  const isAuthenticated = !!user;
  const isAdmin = user?.role === "admin";
  const isSeller = user?.role === "seller" || user?.role === "admin";
  const isModerator = user?.role === "moderator" || user?.role === "admin";

  return (
    <AuthContext.Provider
      value={{
        user,
        allUsers,
        login,
        register,
        loginWithGoogle,
        loginWithFacebook,
        logout,
        deleteUser,
        toggleBan,
        toggleRole,
        isAuthenticated,
        isAdmin,
        isSeller,
        isModerator,
        wishlist,
        toggleWishlist,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
