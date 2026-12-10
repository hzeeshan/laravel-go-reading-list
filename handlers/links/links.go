package links

import (
	"go.laravel.com/auth"
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/validation"
	"go.laravel.com/validation/rule"
	"go.laravel.com/web"

	"app/models"
)

type NewLink struct {
	URL   string  `json:"url"`
	Title string  `json:"title"`
	Note  *string `json:"note"`
}

func (f *NewLink) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.URL, rule.Required, rule.URL, rule.Max(2048)),
		rule.Field(&f.Title, rule.Required, rule.Max(255)),
		rule.Field(&f.Note, rule.Max(1000)),
	)
}

func Index(r *web.Request) *web.Response {
	links, err := model.Query[models.Link]().
		Where("user_id", "=", models.CurrentUser(r).ID).
		OrderByDesc("created_at").
		OrderByDesc("id").
		Get(r)
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("Links/Index", inertia.Props{"links": links})
}

func Store(r *web.Request) *web.Response {
	form, err := r.Validate[NewLink]()
	if err != nil {
		return web.Fail(err)
	}

	link := models.Link{
		UserID: models.CurrentUser(r).ID,
		URL:    form.URL,
		Title:  form.Title,
		Note:   form.Note,
	}
	if err := model.Create(r, &link); err != nil {
		return web.Fail(err)
	}

	inertia.Flash(r, "toast", "Saved for later.")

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

	if err := model.Delete(r, &link); err != nil {
		return web.Fail(err)
	}

	return web.RedirectRoute("dashboard")
}
