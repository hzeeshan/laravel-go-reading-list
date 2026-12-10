package factories

import (
	"go.laravel.com/factory"

	"app/models"
)

var Link = factory.New(func(fake *factory.Faker) models.Link {
	return models.Link{
		URL:   "https://go.dev/doc/effective_go",
		Title: fake.Sentence(),
	}
})

func OwnedBy(user models.User) func(*factory.Faker, *models.Link) {
	return func(_ *factory.Faker, link *models.Link) {
		link.UserID = user.ID
	}
}
