import { Suspense } from "react";
import CustomerProfilePage from "./customer-profile";

type CustomerProfilePageProps = {
  params: Promise<{ id: string }>;
};

export default function Page({ params }: CustomerProfilePageProps) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-50 flex items-center justify-center">
          <p className="text-sm text-slate-500">Loading customer profile...</p>
        </div>
      }
    >
      <ResolvedCustomerProfile params={params} />
    </Suspense>
  );
}

async function ResolvedCustomerProfile({ params }: CustomerProfilePageProps) {
  const { id } = await params;

  return <CustomerProfilePage customerId={id} />;
}
