"use client";
import { useState, useMemo } from "react";
import { Plus, Search, Filter, Edit2, Trash2, Package, ChevronUp, ChevronDown } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { StatusBadge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ProductModal } from "@/components/ui/ProductModal";
import { useProducts } from "@/lib/products";
import { useAuth } from "@/lib/auth";
import { useToast } from "@/components/ui/Toast";
import { useConfirm } from "@/components/ui/Confirm";
import { Product } from "@/types";

type SortKey = "name" | "price" | "stock" | "category" | "status";
type SortDir = "asc" | "desc";

const ALL = "All";

export default function ProductsPage() {
  const { products, addProduct, updateProduct, deleteProduct } = useProducts();
  const { user } = useAuth();
  const { showToast } = useToast();
  const { confirm } = useConfirm();
  const isManager = user?.role === "manager";

  const [search, setSearch] = useState("");
  const [filterCat, setFilterCat] = useState(ALL);
  const [filterStatus, setFilterStatus] = useState(ALL);
  const [sortKey, setSortKey] = useState<SortKey>("name");
  const [sortDir, setSortDir] = useState<SortDir>("asc");
  const [modalOpen, setModalOpen] = useState(false);
  const [editProduct, setEditProduct] = useState<Product | null>(null);

  const categories = [ALL, ...new Set(products.map((p) => p.category))];
  const statuses = [ALL, "In Stock", "Low Stock", "Out of Stock"];

  const filtered = useMemo(() => {
    let list = [...products];
    if (search) {
      const q = search.toLowerCase();
      list = list.filter((p) =>
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.supplier.toLowerCase().includes(q)
      );
    }
    if (filterCat !== ALL) list = list.filter((p) => p.category === filterCat);
    if (filterStatus !== ALL) list = list.filter((p) => p.status === filterStatus);
    list.sort((a, b) => {
      let av: string | number = a[sortKey];
      let bv: string | number = b[sortKey];
      if (typeof av === "string") av = av.toLowerCase();
      if (typeof bv === "string") bv = bv.toLowerCase();
      if (av < bv) return sortDir === "asc" ? -1 : 1;
      if (av > bv) return sortDir === "asc" ? 1 : -1;
      return 0;
    });
    return list;
  }, [products, search, filterCat, filterStatus, sortKey, sortDir]);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else { setSortKey(key); setSortDir("asc"); }
  };

  const SortIcon = ({ k }: { k: SortKey }) => {
    if (sortKey !== k) return <ChevronUp size={12} style={{ opacity: 0.3 }} />;
    return sortDir === "asc"
      ? <ChevronUp size={12} style={{ color: "var(--accent)" }} />
      : <ChevronDown size={12} style={{ color: "var(--accent)" }} />;
  };

  const handleDelete = async (p: Product) => {
    const ok = await confirm({
      title: "Delete Product",
      message: `Remove "${p.name}" (${p.sku}) from inventory? This cannot be undone.`,
      confirmLabel: "Delete",
      danger: true,
    });
    if (ok) {
      deleteProduct(p.id);
      showToast(`"${p.name}" deleted`, "success");
    }
  };

  const handleSave = (data: Omit<Product, "id" | "createdAt" | "updatedAt">) => {
    if (editProduct) {
      updateProduct(editProduct.id, data);
      showToast("Product updated successfully", "success");
    } else {
      addProduct(data);
      showToast("Product added successfully", "success");
    }
    setEditProduct(null);
  };

  const openEdit = (p: Product) => { setEditProduct(p); setModalOpen(true); };
  const openAdd = () => { setEditProduct(null); setModalOpen(true); };

  const ColHeader = ({ k, label }: { k: SortKey; label: string }) => (
    <th className="px-5 py-3 text-left cursor-pointer select-none group"
      onClick={() => toggleSort(k)}>
      <div className="flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider"
        style={{ color: "var(--text-muted)" }}>
        {label}
        <SortIcon k={k} />
      </div>
    </th>
  );

  return (
    <AppShell title="Products" subtitle={`${filtered.length} of ${products.length} commodities`}>
      <ProductModal
        open={modalOpen}
        onClose={() => { setModalOpen(false); setEditProduct(null); }}
        onSave={handleSave}
        editProduct={editProduct}
      />

      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-3 mb-4">
        {/* Search */}
        <div className="relative flex-1 min-w-[200px] max-w-sm">
          <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2"
            style={{ color: "var(--text-muted)" }} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-glow w-full pl-9 pr-3.5 py-2.5 rounded-xl text-[13px] transition-all"
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border-2)",
              color: "var(--text-primary)",
            }}
            placeholder="Search products, SKU, supplier…"
          />
        </div>

        {/* Status filter */}
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="input-glow px-3.5 py-2.5 rounded-xl text-[13px] transition-all"
          style={{
            background: "var(--surface)",
            border: "1px solid var(--border-2)",
            color: "var(--text-primary)",
            minWidth: 140,
          }}
        >
          {statuses.map((s) => <option key={s}>{s}</option>)}
        </select>

        <div className="flex-1" />

        {isManager && (
          <Button variant="primary" size="md" onClick={openAdd}>
            <Plus size={15} />
            Add Product
          </Button>
        )}
      </div>

      {/* Category pills */}
      <div className="flex gap-2 flex-wrap mb-4">
        {categories.map((cat) => (
          <button key={cat} onClick={() => setFilterCat(cat)}
            className="px-3 py-1.5 rounded-full text-[12px] font-medium transition-all"
            style={{
              background: filterCat === cat ? "var(--accent-subtle)" : "var(--surface)",
              border: `1px solid ${filterCat === cat ? "var(--accent-border)" : "var(--border-2)"}`,
              color: filterCat === cat ? "var(--accent)" : "var(--text-secondary)",
            }}>
            {cat}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="rounded-2xl overflow-hidden animate-slide-up"
        style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 gap-3">
            <Package size={36} style={{ color: "var(--text-muted)", opacity: 0.4 }} />
            <p className="text-[14px]" style={{ color: "var(--text-muted)" }}>
              No products match your filters
            </p>
            <button onClick={() => { setSearch(""); setFilterCat(ALL); setFilterStatus(ALL); }}
              className="text-[13px] underline" style={{ color: "var(--accent)" }}>
              Clear filters
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px]">
              <thead>
                <tr style={{ background: "var(--bg-secondary)", borderBottom: "1px solid var(--border)" }}>
                  <ColHeader k="name" label="Product" />
                  <ColHeader k="category" label="Category" />
                  <ColHeader k="price" label="Price" />
                  <ColHeader k="stock" label="Stock" />
                  <th className="px-5 py-3 text-left text-[11px] font-semibold uppercase tracking-wider"
                    style={{ color: "var(--text-muted)" }}>Supplier</th>
                  <ColHeader k="status" label="Status" />
                  <th className="px-5 py-3 text-right text-[11px] font-semibold uppercase tracking-wider"
                    style={{ color: "var(--text-muted)" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((p, i) => (
                  <tr key={p.id} className="table-row-hover transition-colors"
                    style={{ borderTop: i > 0 ? "1px solid var(--border)" : undefined }}>
                    <td className="px-5 py-3.5">
                      <div className="font-medium text-[13px]" style={{ color: "var(--text-primary)" }}>{p.name}</div>
                      <div className="text-[11px] font-mono mt-0.5" style={{ color: "var(--text-muted)" }}>{p.sku}</div>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="text-[12px] px-2 py-1 rounded-lg font-medium"
                        style={{ background: "var(--accent-subtle)", color: "var(--accent)" }}>
                        {p.category}
                      </span>
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="text-[13px] font-semibold" style={{ color: "var(--text-primary)" }}>
                        ${p.price.toFixed(2)}
                      </div>
                      <div className="text-[11px]" style={{ color: "var(--text-muted)" }}>per {p.unit}</div>
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="text-[13px] font-semibold" style={{ color: "var(--text-primary)" }}>
                        {p.stock.toLocaleString()}
                      </div>
                      <div className="text-[11px]" style={{ color: "var(--text-muted)" }}>{p.unit}</div>
                    </td>
                    <td className="px-5 py-3.5 text-[13px] max-w-[160px] truncate"
                      style={{ color: "var(--text-secondary)" }}>
                      {p.supplier}
                    </td>
                    <td className="px-5 py-3.5">
                      <StatusBadge status={p.status} />
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center justify-end gap-1.5">
                        {isManager ? (
                          <>
                            <Button variant="ghost" size="sm" onClick={() => openEdit(p)}>
                              <Edit2 size={13} />
                              Edit
                            </Button>
                            <Button variant="danger" size="sm" onClick={() => handleDelete(p)}>
                              <Trash2 size={13} />
                            </Button>
                          </>
                        ) : (
                          <span className="text-[11px]" style={{ color: "var(--text-muted)" }}>
                            View only
                          </span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Footer stats */}
      <div className="flex items-center gap-4 mt-3 text-[12px]" style={{ color: "var(--text-muted)" }}>
        <span>{filtered.length} products shown</span>
        <span>·</span>
        <span style={{ color: "var(--green)" }}>
          {filtered.filter((p) => p.status === "In Stock").length} in stock
        </span>
        <span>·</span>
        <span style={{ color: "var(--amber)" }}>
          {filtered.filter((p) => p.status === "Low Stock").length} low stock
        </span>
        <span>·</span>
        <span style={{ color: "var(--red)" }}>
          {filtered.filter((p) => p.status === "Out of Stock").length} out of stock
        </span>
        {!isManager && (
          <>
            <span>·</span>
            <span style={{ color: "var(--accent)" }}>View-only mode</span>
          </>
        )}
      </div>
    </AppShell>
  );
}
