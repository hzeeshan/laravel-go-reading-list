import { Form, Head, Link } from '@inertiajs/react';
import Field from '@/components/Field';
import AppLayout from '@/layouts/AppLayout';

export default function Login() {
    return (
        <AppLayout>
            <Head title="Log in" />
            <div className="mx-auto max-w-sm">
                <h1 className="font-serif text-4xl">Log in</h1>
                <Form action="/login" method="post" resetOnError={['password']} className="mt-8 flex flex-col gap-5">
                    {({ errors, processing }) => (
                        <>
                            <Field label="Email" name="email" type="email" autoComplete="email" error={errors.email} />
                            <Field
                                label="Password"
                                name="password"
                                type="password"
                                autoComplete="current-password"
                                error={errors.password}
                            />
                            <label className="flex items-center gap-2 text-sm text-stone-700">
                                <input type="checkbox" name="remember" value="true" /> Remember me
                            </label>
                            <button
                                type="submit"
                                disabled={processing}
                                className="rounded-md bg-stone-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-stone-700 disabled:opacity-50"
                            >
                                Log in
                            </button>
                        </>
                    )}
                </Form>
                <p className="mt-6 text-sm text-stone-600">
                    No account yet?{' '}
                    <Link href="/register" className="font-medium text-stone-900 underline">
                        Create one
                    </Link>
                </p>
            </div>
        </AppLayout>
    );
}
