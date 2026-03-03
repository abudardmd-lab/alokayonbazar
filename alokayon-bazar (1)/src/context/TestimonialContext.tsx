import React, { createContext, useContext, useState, useEffect } from "react";

export interface Testimonial {
  id: string;
  name: string;
  role?: string; // e.g., "Verified Buyer"
  rating: number;
  comment: string;
  date: string;
  image?: string;
  isApproved: boolean; // For admin moderation if needed, defaulting to true for now
}

interface TestimonialContextType {
  testimonials: Testimonial[];
  addTestimonial: (testimonial: Omit<Testimonial, "id" | "date" | "isApproved">) => void;
  deleteTestimonial: (id: string) => void;
}

const TestimonialContext = createContext<TestimonialContextType | undefined>(undefined);

export const TestimonialProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const generateId = () => {
    if (typeof crypto !== 'undefined' && crypto.randomUUID) {
      return crypto.randomUUID();
    }
    return Date.now().toString() + Math.random().toString(36).substr(2, 9);
  };

  const [testimonials, setTestimonials] = useState<Testimonial[]>(() => {
    const saved = localStorage.getItem("testimonials");
    const loaded: Testimonial[] = saved ? JSON.parse(saved) : [
      // Initial seed data
      {
        id: "1",
        name: "Rahim Ahmed",
        role: "Verified Buyer",
        rating: 5,
        comment: "Amazing product quality and super fast delivery! I ordered a watch and it looks exactly like the picture. Highly recommended!",
        date: new Date().toISOString(),
        isApproved: true,
        image: "https://i.pravatar.cc/150?img=11"
      },
      {
        id: "2",
        name: "Fatima Begum",
        role: "Loyal Customer",
        rating: 5,
        comment: "The customer service is outstanding. They helped me choose the right size and the return process was smooth.",
        date: new Date().toISOString(),
        isApproved: true,
        image: "https://i.pravatar.cc/150?img=5"
      },
      {
        id: "3",
        name: "Karim Uddin",
        role: "Verified Buyer",
        rating: 4,
        comment: "Good quality products at a reasonable price. Will definitely shop here again.",
        date: new Date().toISOString(),
        isApproved: true,
        image: "https://i.pravatar.cc/150?img=3"
      }
    ];

    // Deduplicate IDs
    const seen = new Set();
    return loaded.map(t => {
      let id = t.id;
      while (seen.has(id)) {
        id = `${t.id}-${Math.random().toString(36).substr(2, 9)}`;
      }
      seen.add(id);
      return { ...t, id };
    });
  });

  useEffect(() => {
    localStorage.setItem("testimonials", JSON.stringify(testimonials));
  }, [testimonials]);

  const addTestimonial = (data: Omit<Testimonial, "id" | "date" | "isApproved">) => {
    const newTestimonial: Testimonial = {
      ...data,
      id: generateId(),
      date: new Date().toISOString(),
      isApproved: true, // Auto-approve for now
      role: "Customer"
    };
    setTestimonials(prev => [newTestimonial, ...prev]);
  };

  const deleteTestimonial = (id: string) => {
    setTestimonials(prev => prev.filter(t => t.id !== id));
  };

  return (
    <TestimonialContext.Provider value={{ testimonials, addTestimonial, deleteTestimonial }}>
      {children}
    </TestimonialContext.Provider>
  );
};

export const useTestimonials = () => {
  const context = useContext(TestimonialContext);
  if (context === undefined) {
    throw new Error("useTestimonials must be used within a TestimonialProvider");
  }
  return context;
};
