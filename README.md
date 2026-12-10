# Reading List

A small reading list built with [Laravel Go](https://laravel.com/go) v0.3.0 and deployed to [Laravel Cloud](https://cloud.laravel.com). You sign up, save links with an optional note, and mark them as read.

It goes with the tutorial [Laravel Go Tutorial: Build Your First App and Deploy It to Laravel Cloud](https://hafiz.dev/blog/laravel-go-tutorial-deploy-laravel-cloud).

## What is in it

- `models/link.go`: the `Link` model and the `ManageLink` policy (a 404 for anyone but the owner)
- `database/migrations/2026_12_10_095218_create_links_table.go`: the `links` table
- `handlers/registrations`, `handlers/sessions`: sign up, log in (rate limited), log out
- `handlers/links`, `handlers/readlinks`: list, save and delete links, mark them read or unread
- `routes/web.go`: guest routes and routes behind `auth.Authenticate`
- `resources/js/pages`: the Inertia React pages
- `tests/feature/links_test.go`: feature tests

## Run it locally

You need Go 1.27 or later, Node.js, PostgreSQL and the [Laravel CLI](https://laravel.com/go/docs/installation).

```shell
cp .env.example .env
laravel key:generate
npm ci
```

Point `DATABASE_URL` in `.env` at your PostgreSQL server. With Homebrew's PostgreSQL there is no `postgres` role, so use your macOS user name:

```ini
DATABASE_URL=postgres://your-user@127.0.0.1/reading_list
```

Then create the tables and start the app:

```shell
laravel migrate
laravel dev
```

Open http://127.0.0.1:8000 and create an account. Run the tests with `go test ./...`.

## License

MIT, like the Laravel Go skeleton it started from.
