package migrations

import (
	"context"

	"go.laravel.com/schema"
)

func createLinksTable(ctx context.Context) error {
	return schema.Create(ctx, "links", func(table *schema.Blueprint) {
		table.ID()
		table.ForeignID("user_id").Constrained().CascadeOnDelete()
		table.String("url").Length(2048)
		table.String("title")
		table.Text("note").Nullable()
		table.Timestamp("read_at").Nullable()
		table.Timestamps()

		table.Index("user_id", "read_at")
	})
}
