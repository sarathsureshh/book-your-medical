"use server";

import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Please enter a valid email address."),
  subject: z.string().min(5, "Subject must be at least 5 characters."),
  message: z.string().min(10, "Message must be at least 10 characters."),
});

export type FormState = {
  message: string;
  success: boolean;
  errors?: {
    name?: string[];
    email?: string[];
    subject?: string[];
    message?: string[];
  };
};

export async function submitContactForm(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = contactSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    subject: formData.get("subject"),
    message: formData.get("message"),
  });

  if (!validatedFields.success) {
    return {
      message: "Form validation failed.",
      success: false,
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  // You can add your form submission logic here, e.g., sending an email or saving to a database.
  console.log("Form data submitted:", validatedFields.data);

  // Simulate a random error for demonstration
  // if (Math.random() > 0.5) {
  //   return {
  //       message: "An unexpected error occurred. Please try again later.",
  //       success: false,
  //   };
  // }


  return {
    message: "Thank you for your message! We will get back to you shortly.",
    success: true,
  };
}
