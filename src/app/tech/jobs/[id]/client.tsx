"use client";

import { useState, useRef, useEffect } from "react";
import { advanceJobStatus, markJobPaid, completeJobWithImages, getUpiId } from "./actions";
import { Upload, Camera, Check, IndianRupee, QrCode } from "lucide-react";

export function JobControls({ booking }: { booking: any }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const [paymentMode, setPaymentMode] = useState<"cash" | "upi" | null>(null);
  const [upiId, setUpiId] = useState("");

  const amountToCollect = booking.finalPrice || booking.service.price;

  useEffect(() => {
    if (booking.status === "Completed") {
      getUpiId().then(setUpiId);
    }
  }, [booking.status]);

  async function handleStart() {
    setLoading(true);
    await advanceJobStatus(booking.id, "In Progress");
    setLoading(false);
  }

  async function handleCompleteSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const formData = new FormData(e.currentTarget);
    const beforeFiles = formData.getAll("beforeService") as File[];
    const afterFiles = formData.getAll("afterService") as File[];

    if (!beforeFiles[0]?.name || !afterFiles[0]?.name) {
      setError("1 Before image and 1 After image is mandatory.");
      setLoading(false);
      return;
    }

    if (beforeFiles.length > 5 || afterFiles.length > 5) {
      setError("Maximum 5 images allowed per section.");
      setLoading(false);
      return;
    }

    const res = await completeJobWithImages(booking.id, formData);
    if (!res.success) {
      setError(res.error || "Upload failed");
    }
    setLoading(false);
  }

  async function handlePaymentReceived() {
    setLoading(true);
    await markJobPaid(booking.id);
    setLoading(false);
  }

  return (
    <div className="space-y-4">
      {booking.status === "Assigned" && (
        <button 
          disabled={loading}
          onClick={handleStart}
          className="w-full bg-primary text-secondary py-4 rounded-xl font-bold text-lg hover:opacity-90 disabled:opacity-50 shadow-sm"
        >
          {loading ? "Updating..." : "Start Job (In Progress)"}
        </button>
      )}

      {booking.status === "In Progress" && (
        <form ref={formRef} onSubmit={handleCompleteSubmit} className="space-y-4 bg-white p-5 rounded-2xl shadow-sm border">
          <h3 className="font-bold text-lg border-b pb-2">Job Completion Report</h3>
          
          {error && <div className="bg-red-50 text-red-600 p-2 text-sm rounded">{error}</div>}

          <div className="space-y-2">
            <label className="text-sm font-bold flex items-center gap-2">
              <Camera className="w-4 h-4" /> Before Service Photos (1-5) 
              <span className="text-red-500">*</span>
            </label>
            <input 
              required
              type="file" 
              name="beforeService" 
              multiple 
              accept="image/*" 
              className="w-full text-sm file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-gray-50 file:text-primary hover:file:bg-gray-100 border p-1 rounded-xl"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold flex items-center gap-2">
              <Check className="w-4 h-4 text-green-600" /> After Service Photos (1-5)
              <span className="text-red-500">*</span>
            </label>
            <input 
              required
              type="file" 
              name="afterService" 
              multiple 
              accept="image/*" 
              className="w-full text-sm file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-gray-50 file:text-primary hover:file:bg-gray-100 border p-1 rounded-xl"
            />
          </div>

          <button 
            disabled={loading}
            type="submit"
            className="w-full bg-green-600 text-white py-4 mt-6 rounded-xl font-bold text-lg hover:bg-green-700 disabled:opacity-50 shadow-sm flex justify-center items-center gap-2"
          >
            {loading ? "Uploading Data..." : <><Upload className="w-5 h-5"/> Upload & Complete Job</>}
          </button>
        </form>
      )}

      {booking.status === "Completed" && booking.paymentStatus === "Pending" && (
        <div className="bg-white p-5 rounded-2xl shadow-sm border space-y-4">
          <h3 className="font-bold text-lg text-center">Collect Payment</h3>
          <p className="text-2xl font-black text-center text-primary">₹{amountToCollect}</p>
          
          {!paymentMode ? (
            <div className="grid grid-cols-2 gap-4">
              <button onClick={() => setPaymentMode('upi')} className="border-2 border-input rounded-xl p-4 flex flex-col items-center justify-center gap-2 hover:border-primary hover:bg-primary/5 transition-colors">
                <QrCode className="w-8 h-8 text-primary" />
                <span className="font-bold">UPI / QR Scan</span>
              </button>
              <button onClick={() => setPaymentMode('cash')} className="border-2 border-input rounded-xl p-4 flex flex-col items-center justify-center gap-2 hover:border-primary hover:bg-primary/5 transition-colors">
                <IndianRupee className="w-8 h-8 text-primary" />
                <span className="font-bold">Cash</span>
              </button>
            </div>
          ) : (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2">
              {paymentMode === 'upi' ? (
                <div className="flex flex-col items-center justify-center bg-gray-50 p-6 rounded-xl border">
                  <span className="text-sm font-bold text-muted-foreground mb-4">Scan using GPay / PhonePe / Paytm</span>
                  {/* Generate actual QR code from google charts API or qrserver */}
                  <img 
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(`upi://pay?pa=${upiId}&pn=FixSeva&am=${amountToCollect}`)}`}
                    alt="UPI QR Code"
                    className="w-48 h-48 rounded bg-white p-2 border shadow-sm mb-4"
                  />
                  <div className="bg-white px-4 py-2 border rounded-full text-sm font-mono font-bold text-gray-700">
                    {upiId}
                  </div>
                </div>
              ) : (
                <div className="bg-orange-50 text-orange-800 p-6 rounded-xl text-center font-bold border border-orange-100">
                  Collect exactly ₹{amountToCollect} in physical cash from the customer.
                </div>
              )}
              
              <div className="flex gap-2 pt-2">
                <button onClick={() => setPaymentMode(null)} className="px-4 py-3 border font-bold rounded-xl text-sm hover:bg-gray-50 flex-1">
                  Change Mode
                </button>
                <button 
                  disabled={loading}
                  onClick={handlePaymentReceived}
                  className="bg-green-600 text-white font-bold py-3 rounded-xl hover:bg-green-700 flex-[2]"
                >
                  {loading ? "Confirming..." : "Confirm Payment Received"}
                </button>
              </div>
            </div>
          )}
        </div>
      )}
      
      {booking.status === "Completed" && booking.paymentStatus === "Paid" && (
        <div className="bg-green-50 text-center py-5 rounded-2xl border border-green-200">
          <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-3">
             <Check className="w-6 h-6" />
          </div>
          <h3 className="font-bold text-green-800 text-lg">Job Fully Complete</h3>
          <p className="text-green-700 text-sm mt-1">Payment verified & photos uploaded.</p>
        </div>
      )}
    </div>
  );
}
