import { Navbar } from "@/components/Navbar";
import { AdminDashboard } from "@/components/admin/AdminDashboard";

export default function AdminPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <AdminDashboard />
    </div>
  );
}
