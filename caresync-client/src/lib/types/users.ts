import { auth } from "@/lib/auth";

export type UserRole = "patient" | "operator" | "admin"
export type UserStatus = "pending" | "accepted" | "rejected"

export type User = typeof auth.$Infer.Session.user

export interface IUser{
    _id?: string,
    name: string,
    email: string,
    emailVerified?: boolean,
    password: string,
    createdAt?: Date,
    updatedAt: Date,
    role: string,
    banned?: boolean
    userType: UserRole
    isBlocked?: false
    contactNumber: number
    status?: string,
    address?: string,
    certificate_url?: string,
    clinic?: string,
    department?: string,
    image?: string | null | undefined,
    specialization: string,
    medical_degree?: string | null,
    medical_institution?: string | null,
    institution_start_date?: string | null,
    institution_end_date?: string | null,
    bio?: string
}

