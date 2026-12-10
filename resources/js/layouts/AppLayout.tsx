import { Link, usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';
import type { SharedProps } from '@/types';

export default function AppLayout({ children }: { children: ReactNode }) {
    const { props, flash } = usePage<SharedProps>();
    const user = props.auth.user;

    return (
        <div className="min-h-screen bg-stone-50 text-stone-900">
            <header className="border-b border-stone-200 bg-white">
                <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-4">
                    <Link href="/" className="font-serif text-2xl">
                        {props.name}
                    </Link>
                    {user && (
                        <div className="flex items-center gap-4 text-sm text-stone-600">
                            <span>{user.name}</span>
                            <Link
                                href="/logout"
                                method="post"
                                as="button"
                                className="rounded-md border border-stone-300 px-3 py-1.5 hover:bg-stone-100"
                            >
                                Log out
                            </Link>
                        </div>
                    )}
                </div>
            </header>
            <main className="mx-auto max-w-3xl px-6 py-10">
                {typeof flash.toast === 'string' && (
                    <div role="status" className="mb-6 rounded-md bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
                        {flash.toast}
                    </div>
                )}
                {children}
            </main>
        </div>
    );
}
