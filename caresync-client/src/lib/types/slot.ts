export type SlotMode = "Online" | "In-Person"
export type SlotStatus = "available" | "expired" | "booked"


export interface ConsultationSlot{
    _id: string,
    date: string,
    startTime: string,
    endTime: string,
    fee: number,
    mode: SlotMode,
    status: SlotStatus
}