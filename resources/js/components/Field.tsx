import type { InputHTMLAttributes } from 'react';

interface Props extends InputHTMLAttributes<HTMLInputElement> {
    label: string;
    name: string;
    error?: string;
}

export default function Field({ label, error, ...input }: Props) {
    return (
        <label className="flex flex-col gap-1.5 text-sm font-medium text-stone-800">
            {label}
            <input
                {...input}
                className="rounded-md border border-stone-300 bg-white px-3 py-2 font-normal text-stone-900 focus:border-stone-900 focus:outline-none"
            />
            {error && <span className="font-normal text-red-600">{error}</span>}
        </label>
    );
}
