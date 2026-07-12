"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

type ToastType = "success" | "error";

type ToastInput = {
  type: ToastType;
  title: string;
  message: string;
};

type ToastItem = ToastInput & {
  id: number;
};

type ToastContextValue = {
  showToast: (toast: ToastInput) => void;
};

const ToastContext = createContext<ToastContextValue | null>(null);

const toastStyles: Record<
  ToastType,
  {
    container: string;
    marker: string;
    title: string;
    message: string;
  }
> = {
  success: {
    container: "border-pastel-green-border bg-pastel-green-bg",
    marker: "bg-pastel-green-text",
    title: "text-[#1F4F23]",
    message: "text-pastel-green-text",
  },
  error: {
    container: "border-pastel-red-border bg-pastel-red-bg",
    marker: "bg-pastel-red-text",
    title: "text-[#7F2422]",
    message: "text-pastel-red-text",
  },
};

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const removeToast = useCallback((id: number) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  }, []);

  const showToast = useCallback(
    (toast: ToastInput) => {
      const id = Date.now();

      setToasts((current) => [...current.slice(-2), { ...toast, id }]);
      window.setTimeout(() => removeToast(id), 4200);
    },
    [removeToast],
  );

  const value = useMemo(() => ({ showToast }), [showToast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="fixed right-4 top-4 z-[100] flex w-[calc(100vw-2rem)] max-w-sm flex-col gap-3">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`rounded-lg border p-4 text-sm shadow-[0_8px_30px_rgba(0,0,0,0.04)] ${toastStyles[toast.type].container}`}
            role={toast.type === "error" ? "alert" : "status"}
            aria-live={toast.type === "error" ? "assertive" : "polite"}
          >
            <div className="flex gap-3">
              <span
                className={`mt-1 h-2.5 w-2.5 rounded-full ${toastStyles[toast.type].marker}`}
                aria-hidden="true"
              />
              <div className="space-y-1">
                <p className={`font-semibold ${toastStyles[toast.type].title}`}>
                  {toast.title}
                </p>
                <p className={`leading-6 ${toastStyles[toast.type].message}`}>
                  {toast.message}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error("useToast must be used inside ToastProvider.");
  }

  return context;
}
