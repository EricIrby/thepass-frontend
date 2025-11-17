import { auth } from "@/auth";
import { redirect } from "next/navigation";
import MainLayout from "@/components/layout/MainLayout";
import ProductForm from "@/components/products/ProductForm";

export default async function NewProductPage() {
  const session = await auth();

  if (!session) {
    redirect('/login');
  }

  return (
    <MainLayout
      userName={session.user?.name}
      userEmail={session.user?.email}
    >
      <ProductForm mode="create" />
    </MainLayout>
  );
}
