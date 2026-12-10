import { Form, Head, Link } from '@inertiajs/react';
import Field from '@/components/Field';
import AppLayout from '@/layouts/AppLayout';

export default function Register() {
    return (
        <AppLayout>
            <Head title="Create an account" />
            <div className="mx-auto max-w-sm">
                <h1 className="font-serif text-4xl">Create an account</h1>
                <Form
                    action="/register"
                    method="post"
                    resetOnError={['password', 'password_confirmation']}
                    className="mt-8 flex flex-col gap-5"
                >
                    {({ errors, processing }) => (
                        <>
                            <Field label="Name" name="name" autoComplete="name" error={errors.name} />
                            <Field label="Email" name="email" type="email" autoComplete="email" error={errors.email} />
                            <Field
                                label="Password"
                                name="password"
                                type="password"
                                autoComplete="new-password"
                                error={errors.password}
                            />
                            <Field
                                label="Confirm password"
                                name="password_confirmation"
                                type="password"
                                autoComplete="new-password"
                            />
                            <button
                                type="submit"
                                disabled={processing}
                                className="rounded-md bg-stone-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-stone-700 disabled:opacity-50"
                            >
                                Create account
                            </button>
                        </>
                    )}
                </Form>
                <p className="mt-6 text-sm text-stone-600">
                    Already have an account?{' '}
                    <Link href="/login" className="font-medium text-stone-900 underline">
                        Log in
                    </Link>
                </p>
            </div>
        </AppLayout>
    );
}
