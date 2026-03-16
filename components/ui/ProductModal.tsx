"use client";
import { useState, useEffect } from "react";
import { X, Package } from "lucide-react";
import { Product } from "@/types";
import { CATEGORIES, UNITS } from "@/lib/data";
import { Button } from "@/components/ui/Button";

type ProductFormData = {
  name: string;
  sku: string;
  category: string;
  unit: string;
  price: string;
  stock: string;
  status: Product["status"];
  supplier: string;
};

const DEFAULT_FORM: ProductFormData = {
  name: "", sku: "", category: CATEGORIES[0], unit: UNITS[0],
  price: "", stock: "", status: "In Stock", supplier: "",
};

interface ProductModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (data: Omit<Product, "id" | "createdAt" | "updatedAt">) => void;
  editProduct?: Product | null;
}

export function ProductModal({ open, onClose, onSave, editProduct }: ProductModalProps) {
  const [form, setForm] = useState<ProductFormData>(DEFAULT_FORM);
  const [errors, setErrors] = useState<Partial<ProductFormData>>({});

  useEffect(() => {
    if (editProduct) {
      setForm({
        name: editProduct.name,
        sku: editProduct.sku,
        category: editProduct.category,
        unit: editProduct.unit,
        price: String(editProduct.price),
        stock: String(editProduct.stock),
        status: editProduct.status,
        supplier: editProduct.supplier,
      });
    } else {
      setForm(DEFAULT_FORM);
    }
    setErrors({});
  }, [editProduct, open]);

  if (!open) return null;

  const set = (k: keyof ProductFormData, v: string) => {
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const validate = (): boolean => {
    const errs: Partial<ProductFormData> = {};
    if (!form.name.trim()) errs.name = "Required";
    if (!form.sku.trim()) errs.sku = "Required";
    if (!form.price || isNaN(Number(form.price)) || Number(form.price) < 0) errs.price = "Valid price required";
    if (!form.stock || isNaN(Number(form.stock)) || Number(form.stock) < 0) errs.stock = "Valid quantity required";
    if (!form.supplier.trim()) errs.supplier = "Required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;
    onSave({
      name: form.name.trim(),
      sku: form.sku.trim().toUpperCase(),
      category: form.category,
      unit: form.unit,
      price: parseFloat(form.price),
      stock: parseInt(form.stock, 10),
      status: form.status,
      supplier: form.supplier.trim(),
    });
    onClose();
  };

  const Field = ({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) => (
    <div className="flex flex-col gap-1.5">
      <label className="text-[12px] font-medium tracking-wide" style={{ color: "var(--text-secondary)" }}>{label}</label>
      {children}
      {error && <span className="text-[11px]" style={{ color: "var(--red)" }}>{error}</span>}
    </div>
  );

  const inputStyle = (hasError?: string) => ({
    background: hasError ? "var(--red-bg)" : "var(--bg-tertiary)",
    border: `1px solid ${hasError ? "var(--red-border)" : "var(--border-2)"}`,
    color: "var(--text-primary)",
  });

  const inputClass = "input-glow w-full px-3.5 py-2.5 rounded-xl text-[14px] transition-all outline-none";

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="animate-scale-in w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl"
        style={{ background: "var(--surface)", border: "1px solid var(--border-2)" }}>
        {/* Header */}
        <div className="flex items-center gap-3 px-6 py-5" style={{ borderBottom: "1px solid var(--border)" }}>
          <div className="w-9 h-9 rounded-xl flex items-center justify-center"
            style={{ background: "var(--accent-subtle)" }}>
            <Package size={18} style={{ color: "var(--accent)" }} />
          </div>
          <div className="flex-1">
            <h2 className="font-display font-bold text-[16px]" style={{ color: "var(--text-primary)" }}>
              {editProduct ? "Edit Product" : "Add New Product"}
            </h2>
            <p className="text-[12px]" style={{ color: "var(--text-muted)" }}>
              {editProduct ? `Editing ${editProduct.sku}` : "Fill in commodity details below"}
            </p>
          </div>
          <button onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors hover:bg-[var(--bg-hover)]"
            style={{ color: "var(--text-muted)" }}>
            <X size={16} />
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-5 flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-4">
            <Field label="Product Name" error={errors.name}>
              <input className={inputClass} style={inputStyle(errors.name)}
                value={form.name} onChange={(e) => set("name", e.target.value)}
                placeholder="e.g. Arabica Coffee Beans" />
            </Field>
            <Field label="SKU Code" error={errors.sku}>
              <input className={inputClass} style={inputStyle(errors.sku)}
                value={form.sku} onChange={(e) => set("sku", e.target.value)}
                placeholder="e.g. CBN-001" />
            </Field>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Field label="Category">
              <select className={inputClass} style={inputStyle()}
                value={form.category} onChange={(e) => set("category", e.target.value)}>
                {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
              </select>
            </Field>
            <Field label="Unit of Measure">
              <select className={inputClass} style={inputStyle()}
                value={form.unit} onChange={(e) => set("unit", e.target.value)}>
                {UNITS.map((u) => <option key={u}>{u}</option>)}
              </select>
            </Field>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Field label="Price (USD)" error={errors.price}>
              <input className={inputClass} style={inputStyle(errors.price)}
                type="number" min="0" step="0.01"
                value={form.price} onChange={(e) => set("price", e.target.value)}
                placeholder="0.00" />
            </Field>
            <Field label="Stock Quantity" error={errors.stock}>
              <input className={inputClass} style={inputStyle(errors.stock)}
                type="number" min="0"
                value={form.stock} onChange={(e) => set("stock", e.target.value)}
                placeholder="0" />
            </Field>
          </div>

          <Field label="Status">
            <div className="grid grid-cols-3 gap-2">
              {(["In Stock", "Low Stock", "Out of Stock"] as Product["status"][]).map((s) => {
                const colors = {
                  "In Stock": { bg: "var(--green-bg)", border: "var(--green-border)", text: "var(--green)" },
                  "Low Stock": { bg: "var(--amber-bg)", border: "var(--amber-border)", text: "var(--amber)" },
                  "Out of Stock": { bg: "var(--red-bg)", border: "var(--red-border)", text: "var(--red)" },
                };
                const c = colors[s];
                const active = form.status === s;
                return (
                  <button key={s} type="button" onClick={() => set("status", s)}
                    className="py-2 px-3 rounded-xl text-[12px] font-semibold transition-all"
                    style={{
                      background: active ? c.bg : "var(--bg-tertiary)",
                      border: `1.5px solid ${active ? c.border : "var(--border)"}`,
                      color: active ? c.text : "var(--text-muted)",
                    }}>
                    {s}
                  </button>
                );
              })}
            </div>
          </Field>

          <Field label="Supplier" error={errors.supplier}>
            <input className={inputClass} style={inputStyle(errors.supplier)}
              value={form.supplier} onChange={(e) => set("supplier", e.target.value)}
              placeholder="e.g. Global Commodities Ltd." />
          </Field>
        </div>

        {/* Footer */}
        <div className="flex gap-3 px-6 py-4" style={{ borderTop: "1px solid var(--border)" }}>
          <Button variant="secondary" className="flex-1" onClick={onClose}>Cancel</Button>
          <Button variant="primary" className="flex-2 flex-[2]" onClick={handleSave}>
            {editProduct ? "Save Changes" : "Add Product"}
          </Button>
        </div>
      </div>
    </div>
  );
}
