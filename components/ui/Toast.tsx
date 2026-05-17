import { CheckCircle2, XCircle, X, Info } from 'lucide-react'

export type ToastType = 'success' | 'error' | 'info'

export interface ToastMessage {
    id: string
    message: string
    type: ToastType
}

export function ToastContainer({ toasts, removeToast }: { toasts: ToastMessage[], removeToast: (id: string) => void }) {
    return (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
            {toasts.map((t) => (
                <div key={t.id} className="animate-fade-up bg-navy-800 border border-navy-600 shadow-xl rounded-xl p-4 flex items-start gap-3 w-80">
                    {t.type === 'success' ? <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" /> :
                     t.type === 'error' ? <XCircle className="w-5 h-5 text-red-400 flex-shrink-0" /> :
                     <Info className="w-5 h-5 text-blue-400 flex-shrink-0" />}
                    <p className="text-sm text-slate-200 flex-1 leading-snug">{t.message}</p>
                    <button onClick={() => removeToast(t.id)} className="text-slate-500 hover:text-white transition-colors">
                        <X className="w-4 h-4" />
                    </button>
                </div>
            ))}
        </div>
    )
}
