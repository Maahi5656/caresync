export type SlotMode = "Online" | "In-Person"
export type SlotStatus = "available" | "expired" | "booked"


export interface ConsultationSlot{
    _id: string,
    date: string,
    start_time: string,
    end_time: string,
    consultation_fee: number,
    consultation_mode: SlotMode,
    status: SlotStatus,
    userId?: string
} 