import Link from "next/link";

const PaymentSuccess = async ({ searchParams }: { searchParams: Promise<{ session_id?: string }> }) => {

    const { session_id } = await searchParams;

    let ok = false;
    let message = "No payment found";

    if (session_id) {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/confirm-payment`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ session_id }),
            cache: "no-store",
        });
        const result = await response.json();
        ok = response.ok;
        message = result.message;
    }

    return (
        <main className="max-w-md mx-auto my-20 p-8 text-center bg-white rounded-xl border border-slate-200 shadow-sm">
            <h1 className="text-2xl font-bold mb-3">
                {ok ? "✅ Payment Successful" : "⚠️ Booking Not Confirmed"}
            </h1>
            <p className="text-slate-600 mb-6">{message}</p>
            <Link href="/doctor" className="btn-primary">Back to Doctors</Link>
        </main>
    );
};

export default PaymentSuccess;
