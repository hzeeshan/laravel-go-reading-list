package feature_test

import (
	"net/url"
	"strconv"
	"testing"

	"go.laravel.com/db"

	"app/database/factories"
	"app/tests"
)

func TestGuestsAreSentToTheLoginPage(t *testing.T) {
	client := tests.New(t)

	client.Get("/").AssertRedirect("/login")
}

func TestUsersCanSaveALink(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)

	client.ActingAs(&user).
		Post("/links", url.Values{
			"url":   {"https://go.dev/blog/routing-enhancements"},
			"title": {"Routing Enhancements for Go 1.22"},
		}).
		AssertRedirect("/")

	client.AssertDatabaseHas("links", db.Values{
		"user_id": user.ID,
		"url":     "https://go.dev/blog/routing-enhancements",
	})
}

func TestALinkNeedsAnHTTPURL(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)

	client.ActingAs(&user).
		Post("/links", url.Values{"url": {"javascript:alert(1)"}, "title": {"Nope"}}).
		AssertInvalid("url")

	client.AssertDatabaseCount("links", 0)
}

func TestUsersCannotTouchSomeoneElsesLink(t *testing.T) {
	client := tests.New(t)
	owner := client.Create(factories.User)
	stranger := client.Create(factories.User)
	link := client.Create(factories.Link.State(factories.OwnedBy(owner)))
	path := "/links/" + strconv.FormatInt(link.ID, 10)

	client.ActingAs(&stranger).Post(path+"/read", nil).AssertNotFound()
	client.ActingAs(&stranger).Delete(path).AssertNotFound()

	client.AssertDatabaseHas("links", db.Values{"id": link.ID, "read_at": nil})
}
