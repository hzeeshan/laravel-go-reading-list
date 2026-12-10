import { Form, Head, Link } from '@inertiajs/react';
import Field from '@/components/Field';
import AppLayout from '@/layouts/AppLayout';
import type { SavedLink } from '@/types';

interface Props {
    links: SavedLink[];
}

export default function Index({ links }: Props) {
    const unread = links.filter((link) => link.read_at === null);
    const read = links.filter((link) => link.read_at !== null);

    return (
        <AppLayout>
            <Head title="Reading list" />
            <section className="rounded-xl border border-stone-200 bg-white p-6">
                <h1 className="font-serif text-3xl">Save a link</h1>
                <Form action="/links" method="post" resetOnSuccess className="mt-6 grid gap-5">
                    {({ errors, processing }) => (
                        <>
                            <Field label="URL" name="url" type="url" placeholder="https://" error={errors.url} />
                            <Field label="Title" name="title" error={errors.title} />
                            <label className="flex flex-col gap-1.5 text-sm font-medium text-stone-800">
                                Note (optional)
                                <textarea
                                    name="note"
                                    rows={2}
                                    className="rounded-md border border-stone-300 px-3 py-2 font-normal text-stone-900 focus:border-stone-900 focus:outline-none"
                                />
                                {errors.note && <span className="font-normal text-red-600">{errors.note}</span>}
                            </label>
                            <button
                                type="submit"
                                disabled={processing}
                                className="justify-self-start rounded-md bg-stone-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-stone-700 disabled:opacity-50"
                            >
                                Save for later
                            </button>
                        </>
                    )}
                </Form>
            </section>

            <LinkList title="To read" links={unread} empty="Nothing waiting. Save a link above." />
            {read.length > 0 && <LinkList title="Read" links={read} />}
        </AppLayout>
    );
}

function LinkList({ title, links, empty }: { title: string; links: SavedLink[]; empty?: string }) {
    return (
        <section className="mt-10">
            <h2 className="text-sm font-semibold tracking-wide text-stone-500 uppercase">
                {title} ({links.length})
            </h2>
            {links.length === 0 && empty && <p className="mt-4 text-stone-500">{empty}</p>}
            <ul className="mt-2 divide-y divide-stone-200">
                {links.map((link) => (
                    <LinkRow key={link.id} link={link} />
                ))}
            </ul>
        </section>
    );
}

function LinkRow({ link }: { link: SavedLink }) {
    const isRead = link.read_at !== null;

    return (
        <li className="flex items-start justify-between gap-6 py-4">
            <div className="min-w-0">
                <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`font-medium hover:underline ${isRead ? 'text-stone-500' : ''}`}
                >
                    {link.title}
                </a>
                <p className="truncate text-sm text-stone-500">{new URL(link.url).hostname}</p>
                {link.note && <p className="mt-1 text-sm text-stone-700">{link.note}</p>}
            </div>
            <div className="flex shrink-0 gap-2 text-sm">
                <Link
                    href={`/links/${link.id}/read`}
                    method={isRead ? 'delete' : 'post'}
                    as="button"
                    preserveScroll
                    className="rounded-md border border-stone-300 px-3 py-1.5 hover:bg-stone-100"
                >
                    {isRead ? 'Mark unread' : 'Mark read'}
                </Link>
                <Link
                    href={`/links/${link.id}`}
                    method="delete"
                    as="button"
                    preserveScroll
                    className="rounded-md px-3 py-1.5 text-stone-500 hover:bg-stone-100 hover:text-red-600"
                >
                    Delete
                </Link>
            </div>
        </li>
    );
}
