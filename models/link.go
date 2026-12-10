package models

import (
	"context"
	"time"

	"go.laravel.com/auth"
)

type Link struct {
	ID        int64      `json:"id"`
	UserID    int64      `json:"user_id"`
	URL       string     `json:"url"`
	Title     string     `json:"title"`
	Note      *string    `json:"note"`
	ReadAt    *time.Time `json:"read_at"`
	CreatedAt time.Time  `json:"created_at"`
	UpdatedAt time.Time  `json:"updated_at"`
}

func ManageLink(link *Link) auth.Ability[User] {
	return func(_ context.Context, user *User) error {
		if user.ID != link.UserID {
			return auth.DenyAsNotFound()
		}

		return nil
	}
}
