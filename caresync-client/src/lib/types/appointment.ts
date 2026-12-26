export interface Appointment{
    _id: string
    amount: number,
    appointment_date: string
    appointment_status: string
    consultation_mode: string,
    created_at: string
    doctor_id: string, 
    doctor_name: string,
    start_time: string, 
    end_time: string,
    medical_issue: string,
    patient_contact: string,
    patient_email: string,
    patient_id: string,
    patient_name: string
    payment_intent: string, 
    payment_status: string, 
    slot_id: string, 
}