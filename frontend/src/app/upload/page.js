"use client";

import ProtectedRoute from "@/components/ProtectedRoute";
import UploadForm from "@/components/UploadForm";

export default function UploadPage() {
  return (
    <ProtectedRoute>
      <div className="py-4">
        <UploadForm />
      </div>
    </ProtectedRoute>
  );
}
