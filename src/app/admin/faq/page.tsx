"use client";

import { useState } from "react";
import AdminHeader from "@/components/admin/AdminHeader";
import { useTable } from "@/hooks/useSupabase";
import { demoFaq } from "@/lib/demo-data";

interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
  sort_order: number;
  is_published: boolean;
}

export default function AdminFaqPage() {
  const { data: items, loading, create, update, remove } = useTable<FaqItem>(
    "faq_items",
    demoFaq as FaqItem[],
    { orderBy: "sort_order", orderAsc: true }
  );
  const [editing, setEditing] = useState<FaqItem | null>(null);
  const [showForm, setShowForm] = useState(false);

  async function handleSave(item: FaqItem) {
    if (editing) {
      await update(editing.id, item);
    } else {
      await create(item);
    }
    setEditing(null);
    setShowForm(false);
  }

  async function handleDelete(id: string) {
    if (confirm("Supprimer cette question ?")) {
      await remove(id);
    }
  }

  return (
    <>
      <AdminHeader
        title="FAQ"
        description={`${items.length} question(s)`}
        action={
          <button
            onClick={() => {
              setEditing(null);
              setShowForm(true);
            }}
            className="rounded-xl bg-primary text-white px-5 py-2.5 text-sm font-medium hover:bg-primary-hover transition-colors cursor-pointer"
          >
            + Ajouter une question
          </button>
        }
      />

      {showForm && (
        <FaqForm
          item={editing}
          onSave={handleSave}
          onCancel={() => {
            setShowForm(false);
            setEditing(null);
          }}
        />
      )}

      <div className="space-y-3">
        {items.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-xl p-5 shadow-sm border border-beige-dark/30"
          >
            <div className="flex items-start gap-4">
              <div className="h-8 w-8 rounded-lg bg-beige flex items-center justify-center text-lg shrink-0">
                ❓
              </div>
              <div className="flex-1">
                <h3 className="font-medium text-brown">{item.question}</h3>
                <p className="text-sm text-muted mt-1 line-clamp-2">
                  {item.answer}
                </p>
              </div>
              <div className="flex gap-2 shrink-0">
                <button
                  onClick={() => {
                    setEditing(item);
                    setShowForm(true);
                  }}
                  className="text-sm text-primary hover:underline cursor-pointer"
                >
                  Modifier
                </button>
                <button
                  onClick={() => handleDelete(item.id)}
                  className="text-sm text-red-500 hover:underline cursor-pointer"
                >
                  Supprimer
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

function FaqForm({
  item,
  onSave,
  onCancel,
}: {
  item: FaqItem | null;
  onSave: (i: FaqItem) => void;
  onCancel: () => void;
}) {
  const [question, setQuestion] = useState(item?.question || "");
  const [answer, setAnswer] = useState(item?.answer || "");
  const [category, setCategory] = useState(item?.category || "general");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onSave({
      id: item?.id || "",
      question,
      answer,
      category,
      sort_order: item?.sort_order || 0,
      is_published: true,
    });
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-xl p-6 shadow-sm border border-beige-dark/30 mb-6 space-y-4"
    >
      <h3 className="font-bold text-brown">
        {item ? "Modifier la question" : "Nouvelle question"}
      </h3>

      <div className="grid gap-4 sm:grid-cols-[1fr_200px]">
        <div>
          <label className="block text-sm font-medium text-brown mb-1">
            Question
          </label>
          <input
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            required
            className="w-full rounded-lg border border-beige-dark px-4 py-2.5 text-brown focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-brown mb-1">
            Catégorie
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full rounded-lg border border-beige-dark px-4 py-2.5 text-brown focus:outline-none focus:ring-2 focus:ring-primary/30"
          >
            <option value="general">Général</option>
            <option value="services">Services</option>
            <option value="tarifs">Tarifs</option>
            <option value="pratique">Pratique</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-brown mb-1">
          Réponse
        </label>
        <textarea
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          required
          rows={4}
          className="w-full rounded-lg border border-beige-dark px-4 py-2.5 text-brown focus:outline-none focus:ring-2 focus:ring-primary/30"
        />
      </div>

      <div className="flex gap-3">
        <button
          type="submit"
          className="rounded-lg bg-primary text-white px-5 py-2.5 text-sm font-medium hover:bg-primary-hover transition-colors cursor-pointer"
        >
          {item ? "Enregistrer" : "Créer"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg border border-beige-dark px-5 py-2.5 text-sm text-muted hover:bg-beige-dark/50 transition-colors cursor-pointer"
        >
          Annuler
        </button>
      </div>
    </form>
  );
}
