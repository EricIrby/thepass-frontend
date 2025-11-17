import { auth } from "@/auth";
import { redirect } from "next/navigation";
import MainLayout from "@/components/layout/MainLayout";
import ProductDetail from "@/components/products/ProductDetail";

interface ProductPageProps {
  params: {
    id: string;
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const session = await auth();

  if (!session) {
    redirect('/login');
  }

  return (
    <MainLayout
      userName={session.user?.name}
      userEmail={session.user?.email}
    >
      <ProductDetail productId={params.id} />
    </MainLayout>
  );
}
