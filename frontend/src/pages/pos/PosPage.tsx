import React, { useMemo, useState } from "react";
import { Search, ShoppingCart } from "lucide-react";
import { useSelector } from "react-redux";
import type { RootState } from "../../app/store";
import type { BusinessItem } from "../../features/businesses/businessSlice";
import type { ProductItem } from "../../components/products/ProductStatsRow";
import {
  PosProductGrid,
  type PosProductItem,
} from "../../components/pos/PosProductGrid";
import {
  PosCartPanel,
  type PosCartItem,
  type PosCustomerOption,
} from "../../components/pos/PosCartPanel";
import { PosCustomerSelectModal } from "../../components/pos/PosCustomerSelectModal";
import {
  PosReceiptModal,
  type CompletedSaleReceipt,
} from "../../components/pos/PosReceiptModal";

const INITIAL_PRODUCTS: ProductItem[] = [
  {
    id: "p-1",
    businessId: "biz-retail",
    name: "PD 20W Fast Charger",
    sku: "CHG-20W",
    category: "Chargers",
    unit: "pcs",
    cost: 420,
    price: 650,
    stock: 3,
    reorderLevel: 10,
    isActive: true,
    imageUrl:
      "https://www.avetic.fr/5731-large_default/59122-chargeur-rapide-usb-c-20w-blanc-puce-ic.jpg",
  },
  {
    id: "p-2",
    businessId: "biz-retail",
    name: "Braided Type-C Cable (1m)",
    sku: "CBL-TC01",
    category: "Cables",
    unit: "pcs",
    cost: 110,
    price: 220,
    stock: 24,
    reorderLevel: 15,
    isActive: true,
    imageUrl:
      "https://www.belkin.com/dw/image/v2/BGBH_PRD/on/demandware.static/-/Sites-master-product-catalog-blk/default/dwe387186a/images/hi-res/a/10b0177c689709d8_CAB004bt2MBK_BoostCharge_Braided_USB-C_to_USB-C_EVN1.jpg?sfrm=png",
  },
  {
    id: "p-3",
    businessId: "biz-retail",
    name: "10000mAh Power Bank",
    sku: "PB-10K",
    category: "Power Banks",
    unit: "pcs",
    cost: 950,
    price: 1450,
    stock: 12,
    reorderLevel: 5,
    isActive: true,
    imageUrl:
      "https://atlas-content-cdn.pixelsquid.com/stock-images/powerbank-64QvrZD-600.jpg",
  },
  {
    id: "p-4",
    businessId: "biz-retail",
    name: "Tempered Glass Guard (Universal)",
    sku: "GLS-UNI",
    category: "Protectors",
    unit: "pcs",
    cost: 35,
    price: 120,
    stock: 0,
    reorderLevel: 20,
    isActive: false,
    imageUrl:
      "https://digitalcontent.api.tesco.com/v2/media/marketplace/af762323-0c02-4cc7-a17c-b5415bf54a20/HSRdrwgQm0N54-3gLzMYNMsHY_262648928.jpeg?h=960&w=960",
  },
  {
    id: "p-5",
    businessId: "biz-service",
    name: "iPhone 12 OLED Display",
    sku: "DSP-IP12",
    category: "Displays",
    unit: "pcs",
    cost: 4200,
    price: 6500,
    stock: 1,
    reorderLevel: 5,
    isActive: true,
    imageUrl:
      "https://parts-store.pl/hpeciai/67ffdc580256869ae1100554a87b9e4a/pol_pl_Oryginalny-wyswietlacz-LCD-ekran-dotyk-digitizer-do-Apple-iPhone-13-OLED-Wymieniona-szyba-4144_1.jpg",
  },
  {
    id: "p-6",
    businessId: "biz-service",
    name: "Redmi Note 11 Battery",
    sku: "BAT-RN11",
    category: "Batteries",
    unit: "pcs",
    cost: 680,
    price: 1200,
    stock: 8,
    reorderLevel: 6,
    isActive: true,
    imageUrl: "https://vseplus.com/images/p/full/194828a.jpg",
  },
];

const INITIAL_CUSTOMERS: PosCustomerOption[] = [
  { id: "cust-1", name: "Rahim Mia", phone: "01711-000111", totalDue: 1500 },
  { id: "cust-2", name: "Karim Uddin", phone: "01812-222333", totalDue: 0 },
  { id: "cust-3", name: "Sajib Hasan", phone: "01915-444555", totalDue: 3200 },
];

export const PosPage: React.FC = () => {
  const { items: businesses, activeBusinessId } = useSelector(
    (s: RootState) => s.business
  );

  const [products, setProducts] = useState<ProductItem[]>(INITIAL_PRODUCTS);
  const [customers, setCustomers] =
    useState<PosCustomerOption[]>(INITIAL_CUSTOMERS);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("ALL");
  const [cart, setCart] = useState<PosCartItem[]>([]);
  const [selectedCustomerId, setSelectedCustomerId] = useState("walk-in");
  const [paymentMethod, setPaymentMethod] = useState<
    "CASH" | "BKASH" | "CARD" | "DUE"
  >("CASH");
  const [discount, setDiscount] = useState("0");
  const [paidAmount, setPaidAmount] = useState("0");
  const [mobileCartOpen, setMobileCartOpen] = useState(false);
  const [customerPromptOpen, setCustomerPromptOpen] = useState(false);
  const [receipt, setReceipt] = useState<CompletedSaleReceipt | null>(null);

  const businessNameMap = useMemo(() => {
    const map: Record<string, string> = {};
    businesses.forEach((b: BusinessItem) => {
      map[b.id] = b.name;
    });
    return map;
  }, [businesses]);

  const workspaceProducts: PosProductItem[] = useMemo(
    () =>
      products
        .filter((p) => p.isActive)
        .filter((p) =>
          activeBusinessId === "ALL" ? true : p.businessId === activeBusinessId
        )
        .map((p) => ({
          id: p.id,
          businessId: p.businessId,
          name: p.name,
          sku: p.sku,
          category: p.category,
          unit: p.unit,
          price: p.price,
          stock: p.stock,
          imageUrl: p.imageUrl,
        })),
    [products, activeBusinessId]
  );

  const categories = useMemo(() => {
    const set = new Set(workspaceProducts.map((p) => p.category));
    return ["ALL", ...Array.from(set)];
  }, [workspaceProducts]);

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return workspaceProducts.filter((p) => {
      if (category !== "ALL" && p.category !== category) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    });
  }, [workspaceProducts, category, search]);

  const cartQtyMap = useMemo(() => {
    const map: Record<string, number> = {};
    cart.forEach((i) => {
      map[i.productId] = i.qty;
    });
    return map;
  }, [cart]);

  const handleCreateCustomer = (data: {
    name: string;
    phone: string;
  }): PosCustomerOption => {
    const created: PosCustomerOption = {
      id: `cust-${Date.now()}`,
      name: data.name,
      phone: data.phone,
      totalDue: 0,
    };
    setCustomers((prev) => [created, ...prev]);
    return created;
  };

  const handleAddToCart = (prod: PosProductItem) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.productId === prod.id);
      if (existing) {
        if (existing.qty >= prod.stock) return prev;
        const next = prev.map((i) =>
          i.productId === prod.id ? { ...i, qty: i.qty + 1 } : i
        );
        const nextSub = next.reduce((s, x) => s + x.price * x.qty, 0);
        setPaidAmount(String(Math.max(0, nextSub - (Number(discount) || 0))));
        return next;
      }
      if (prod.stock <= 0) return prev;
      const next: PosCartItem[] = [
        ...prev,
        {
          productId: prod.id,
          businessId: prod.businessId,
          name: prod.name,
          sku: prod.sku,
          unit: prod.unit,
          price: prod.price,
          maxStock: prod.stock,
          qty: 1,
        },
      ];
      const nextSub = next.reduce((s, x) => s + x.price * x.qty, 0);
      setPaidAmount(String(Math.max(0, nextSub - (Number(discount) || 0))));
      return next;
    });
  };

  const handleIncQty = (productId: string) => {
    setCart((prev) =>
      prev.map((i) =>
        i.productId === productId && i.qty < i.maxStock
          ? { ...i, qty: i.qty + 1 }
          : i
      )
    );
  };

  const handleDecQty = (productId: string) => {
    setCart((prev) =>
      prev
        .map((i) =>
          i.productId === productId ? { ...i, qty: i.qty - 1 } : i
        )
        .filter((i) => i.qty > 0)
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCart((prev) => prev.filter((i) => i.productId !== productId));
  };

  const finalizeSale = (
    customerIdOverride?: string,
    explicitCustomer?: PosCustomerOption
  ) => {
    if (cart.length === 0) return;

    const effectiveCustomerId =
      explicitCustomer?.id ?? customerIdOverride ?? selectedCustomerId;
    const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
    const numericDiscount = Math.max(0, Number(discount) || 0);
    const total = Math.max(0, subtotal - numericDiscount);
    const paid =
      paymentMethod === "DUE"
        ? 0
        : Math.min(total, Math.max(0, Number(paidAmount) || 0));
    const due = Math.max(0, total - paid);

    setProducts((prev) =>
      prev.map((p) => {
        const sold = cart.find((c) => c.productId === p.id);
        if (!sold) return p;
        return { ...p, stock: Math.max(0, p.stock - sold.qty) };
      })
    );

    if (effectiveCustomerId !== "walk-in" && due > 0) {
      setCustomers((prev) =>
        prev.map((c) =>
          c.id === effectiveCustomerId
            ? { ...c, totalDue: (c.totalDue ?? 0) + due }
            : c
        )
      );
    }

    const customer =
      explicitCustomer ??
      customers.find((c) => c.id === effectiveCustomerId);
    const bizId = cart[0].businessId;

    setReceipt({
      invoiceNo: `INV-${Math.floor(9000 + Math.random() * 999)}`,
      businessName: businessNameMap[bizId] ?? bizId,
      customerName: customer
        ? `${customer.name} (${customer.phone})`
        : "Walk-in Customer",
      paymentMethod,
      items: cart,
      subtotal,
      discount: numericDiscount,
      total,
      paid,
      due,
      timestamp: "Just now",
    });

    setCart([]);
    setDiscount("0");
    setPaidAmount("0");
    setPaymentMethod("CASH");
    setSelectedCustomerId("walk-in");
    setMobileCartOpen(false);
    setCustomerPromptOpen(false);
  };

  const handleCheckout = () => {
    if (cart.length === 0) return;

    if (selectedCustomerId === "walk-in") {
      setCustomerPromptOpen(true);
      return;
    }

    finalizeSale(selectedCustomerId);
  };

  const totalCartUnits = cart.reduce((s, i) => s + i.qty, 0);
  const cartSubtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const promptTotal = Math.max(0, cartSubtotal - (Number(discount) || 0));
  const promptPaid =
    paymentMethod === "DUE"
      ? 0
      : Math.min(promptTotal, Math.max(0, Number(paidAmount) || 0));
  const promptDue = Math.max(0, promptTotal - promptPaid);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="font-display font-semibold text-lg text-text-primary">
            POS Checkout
          </h2>
          <p className="text-xs text-text-muted">
            Tap active products to build an order, apply discounts, and deduct stock.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setMobileCartOpen(true)}
          className="lg:hidden inline-flex items-center gap-1.5 h-10 px-3.5 rounded-lg bg-brand-primary text-white text-xs font-semibold"
        >
          <ShoppingCart className="h-4 w-4" />
          Cart ({totalCartUnits})
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-8 space-y-4">
          <div className="bg-surface-card border border-border-subtle rounded-xl p-3.5 space-y-3">
            <div className="relative">
              <Search className="h-4 w-4 text-text-muted absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Scan barcode or search product name / SKU..."
                className="w-full h-10 pl-9 pr-3 rounded-lg border border-border-subtle bg-surface-canvas text-sm focus:outline-none focus:border-brand-primary"
              />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition ${
                    category === cat
                      ? "bg-brand-primary text-white"
                      : "bg-surface-canvas text-text-secondary hover:bg-surface-muted"
                  }`}
                >
                  {cat === "ALL" ? "All Items" : cat}
                </button>
              ))}
            </div>
          </div>

          <PosProductGrid
            products={filteredProducts}
            showBusinessBadge={activeBusinessId === "ALL"}
            businessNameMap={businessNameMap}
            cartQtyMap={cartQtyMap}
            onAddToCart={handleAddToCart}
          />
        </div>

        <div className="hidden lg:block lg:col-span-4 lg:sticky lg:top-4">
          <PosCartPanel
            items={cart}
            customers={customers}
            selectedCustomerId={selectedCustomerId}
            onSelectCustomer={setSelectedCustomerId}
            onCreateCustomer={handleCreateCustomer}
            discount={discount}
            onChangeDiscount={setDiscount}
            paidAmount={paidAmount}
            onChangePaidAmount={setPaidAmount}
            paymentMethod={paymentMethod}
            onChangePaymentMethod={setPaymentMethod}
            onIncQty={handleIncQty}
            onDecQty={handleDecQty}
            onRemoveItem={handleRemoveItem}
            onClearCart={() => setCart([])}
            onCheckout={handleCheckout}
          />
        </div>
      </div>

      {/* Mobile Floating Cart Button (visible once items are added to the order) */}
      {totalCartUnits > 0 && !mobileCartOpen && (
        <button
          type="button"
          onClick={() => setMobileCartOpen(true)}
          aria-label="Open current order cart"
          className="lg:hidden fixed right-4 bottom-5 z-40 h-14 px-4 rounded-full bg-brand-primary hover:bg-brand-primary-hover text-white shadow-lg flex items-center gap-2.5 active:scale-95 transition"
        >
          <span className="relative flex items-center justify-center">
            <ShoppingCart className="h-5 w-5" />
            <span className="absolute -top-2 -right-2.5 min-w-5 h-5 px-1 rounded-full bg-surface-card text-brand-primary text-[11px] font-bold flex items-center justify-center shadow-xs">
              {totalCartUnits}
            </span>
          </span>
          <span className="text-xs font-semibold">
            ৳{cartSubtotal.toLocaleString("en-US")}
          </span>
        </button>
      )}

      {mobileCartOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 lg:hidden flex justify-end">
          <div className="w-full max-w-md h-full bg-surface-card overflow-y-auto">
            <PosCartPanel
              items={cart}
              customers={customers}
              selectedCustomerId={selectedCustomerId}
              onSelectCustomer={setSelectedCustomerId}
              onCreateCustomer={handleCreateCustomer}
              discount={discount}
              onChangeDiscount={setDiscount}
              paidAmount={paidAmount}
              onChangePaidAmount={setPaidAmount}
              paymentMethod={paymentMethod}
              onChangePaymentMethod={setPaymentMethod}
              onIncQty={handleIncQty}
              onDecQty={handleDecQty}
              onRemoveItem={handleRemoveItem}
              onClearCart={() => setCart([])}
              onCheckout={handleCheckout}
              onCloseMobile={() => setMobileCartOpen(false)}
            />
          </div>
        </div>
      )}

      {customerPromptOpen && (
        <PosCustomerSelectModal
          customers={customers}
          selectedCustomerId={selectedCustomerId}
          allowWalkIn={promptDue === 0}
          dueAmount={promptDue}
          onSelectExisting={(customerId) => {
            setSelectedCustomerId(customerId);
            finalizeSale(customerId);
          }}
          onCreateAndSelect={(data) => {
            const created = handleCreateCustomer(data);
            setSelectedCustomerId(created.id);
            finalizeSale(created.id, created);
          }}
          onContinueWalkIn={() => finalizeSale("walk-in")}
          onClose={() => setCustomerPromptOpen(false)}
        />
      )}

      {receipt && (
        <PosReceiptModal receipt={receipt} onClose={() => setReceipt(null)} />
      )}
    </div>
  );
};
