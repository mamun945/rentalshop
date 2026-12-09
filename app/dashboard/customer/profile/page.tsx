import ProfileView from "@/app/components/dashboard/profile/ProfileView";
import { auth } from "@/app/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

const CustomerProfilePage = async() => {
     const session = await auth.api.getSession({
        headers: await headers(),
      });
    
      if (!session) {
        redirect("/login");
      }
    
      const user = session?.user;
    return (
         <div className="min-h-screen bg-slate-50 px-4 py-8 md:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">
            My Profile
          </h1>
          <p className="mt-2 text-slate-500">
            Manage your personal information and account settings.
          </p>
        </div>

        <ProfileView
          user={{
            id: user.id,
            name: user.name,
            email: user.email,
            image: user.image || "",
          }}
        />
      </div>
    </div>
    );
};

export default CustomerProfilePage;