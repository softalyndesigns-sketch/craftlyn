import { cookies } from "next/headers";
import { parseCart } from "@/lib/cart";
import { StoreHeader } from "./header";
import { StoreFooter } from "./footer";
import { CartProvider } from "./cart-provider";

export async function StoreLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies();
  const cart = parseCart(cookieStore.get("cart")?.value);

  return (
    <CartProvider initialItems={cart.items}>
      <div className="flex min-h-screen flex-col">
        <StoreHeader />
        <main className="flex-1">{children}</main>
        <StoreFooter />
      </div>
    </CartProvider>
  );
}
