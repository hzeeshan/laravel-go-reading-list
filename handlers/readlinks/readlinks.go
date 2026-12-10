package readlinks

import (
	"go.laravel.com/auth"
	"go.laravel.com/date"
	"go.laravel.com/model"
	"go.laravel.com/web"

	"app/models"
)

func Store(r *web.Request) *web.Response {
	link, err := model.FromRoute[models.Link](r, "link")
	if err != nil {
		return web.Fail(err)
	}

	if err := auth.Authorize(r, models.ManageLink(&link)); err != nil {
		return web.Fail(err)
	}

	now := date.Now(r)
	link.ReadAt = &now

	if err := model.Save(r, &link); err != nil {
		return web.Fail(err)
	}

	return web.RedirectRoute("dashboard")
}

func Destroy(r *web.Request) *web.Response {
	link, err := model.FromRoute[models.Link](r, "link")
	if err != nil {
		return web.Fail(err)
	}

	if err := auth.Authorize(r, models.ManageLink(&link)); err != nil {
		return web.Fail(err)
	}

	link.ReadAt = nil

	if err := model.Save(r, &link); err != nil {
		return web.Fail(err)
	}

	return web.RedirectRoute("dashboard")
}
