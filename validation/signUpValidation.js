import z, { email } from "zod"



export const signupSchema = z
  .object({
    username: z.string().min(3, "Username must be at least 3 letters"),
    email: z.string().email("Provide valid email"),
    password: z.string().min(8, "Password must be 8 characters"),
    confirmPassword: z.string(),
    Role: z.string().optional()
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  })


  export const loginSchema = z.object({
    email: z.string().email("Invalid email address"),
    password:  z.string().nonempty("Password is required")
  })


  export const patintSchema = z.object({
    firstname:z.string().min(3,"First Name must be 3 char long"),
    lastname:z.string().min(3,"Last Name must be 3 char long"),
    contactnumber:z.string().length(11,"Number must be 11 digits").regex(/^\d+$/, "Contact number must contain only numbers"),
    address:z.string().min(1,"Address is required"),
    gender:z.string().min(4," Gender is required"),
    dOB:z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Date must be in YYYY-MM-DD format").transform((val) => new Date(val)),
  })


  export const doctorSchema = z.object({
    firstname:z.string().min(3,"First Name must be 3 char long"),
    lastname:z.string().min(3,"Last Name must be 3 char long"),
    contactnumber:z.string().length(11,"Number must be 11 digits").regex(/^\d+$/, "Contact number must contain only numbers"),
    address:z.string().min(1,"Address is required"),
    gender: z.enum(["MALE", "FEMALE", "OTHER"], {
    errorMap: () => ({ message: "Gender must be MALE, FEMALE, or OTHER" })
  }),
    dOB:z.preprocess(
  (val) => (val instanceof Date ? val : new Date(val)),
  z.date()
),
    specialization:z.string().nonempty("Field is required"),
    qualification:z.string().nonempty("Field is required"),
    experienceyears:z.preprocess(
    (val) => Number(val),
    z.number().int("Must be a whole number")
      .min(0, "Experience cannot be negative")
      .max(50, "Experience cannot exceed 50 years")
  ),
    availability: z.enum(["AVAILABLE", "UNAVAILABLE", "ON_LEAVE"], {
  errorMap: () => ({ message: "Availability must be AVAILABLE, UNAVAILABLE, or ON_LEAVE" })
}).default("AVAILABLE"),
 image: z.string().optional()
  })


  export const availabilitySchema = z.string().refine(
  (val) => ["AVAILABLE", "UNAVAILABLE", "ON_LEAVE"].includes(val.toUpperCase()),
  { message: "Availability must be AVAILABLE, UNAVAILABLE, or ON_LEAVE" }
).transform((val) => val.toUpperCase());


export const appointmentSchema = z.object({
  date: z.preprocess(
  val => (val instanceof Date ? val : new Date(val)),
  z.date()
),
  time: z.string().regex(/^([01]\d|2[0-3]):([0-5]\d)$/, { message: "Time must be HH:MM" })
});