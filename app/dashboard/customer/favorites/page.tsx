
import ShowFavoritCardPage from "@/app/components/dashboard/customer/ShowFavoritCard";
import { auth } from "@/app/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";


const MyFavoritePage = async () => {
    const session = await auth.api.getSession({
        headers: await headers(),
    });
    const userId = session?.user?.id;

    if (!userId) {
        redirect("/login");
    }

    return (
        <div>
            <ShowFavoritCardPage userId={userId} />
        </div>
    );
};

export default MyFavoritePage;