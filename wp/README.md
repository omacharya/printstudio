# Print Studio — running the demo locally

Everything is one command. You need **Docker Desktop running** and Python 3.

```
cd C:\Users\lenovo\printstudio
python wp/setup.py
```

It builds the plugin, starts WordPress, installs it, adds the demo customers,
activates the plugin and publishes the studio page. Takes about a minute the
first time, seconds afterwards. Run it as often as you like — it checks before
it changes anything.

| | |
|---|---|
| Studio, as a customer sees it | http://localhost:8899/design-your-print/ |
| Admin panel | http://localhost:8899/wp-admin/admin.php?page=nbps-admin |
| Sign in | `admin` / `admin123` |

Demo customers — Priya Shah, Northstar Cafe, Arjun Rao, Vertex Legal — sign in
with their first name and the password `demo12345`.

## Other commands

```
python wp/setup.py --stop     stop the site, keep everything
python wp/setup.py            start it again
python wp/setup.py --fresh    wipe the site and rebuild from nothing
```

`--fresh` deletes the database, including any settings you published. Use it if
the demo site gets into a state you would rather not explain on a call.

## After changing the design studio

The plugin is built from the files in the project root (`app.js`, `admin.js`,
`config.js` and friends). Rebuild and reload with:

```
python wp/setup.py
```

then refresh the browser. The container reads the built plugin straight from
`wp/navibutech-print-studio/`, so there is nothing to re-install.

## A suggested run of the demo

1. Open the **studio page** in one tab and the **admin panel** in another.
2. In the admin, change the theme or apply a colour palette, then press
   **Publish**. Refresh the studio tab — the change is there. The settings live
   on the server, not in the browser, so it is the same for every customer.
3. In **Templates**, press **New template**, pick a product; the studio opens,
   design something, and save it back to the library.
4. Share that template with **Priya Shah** using the search box.
5. Sign in as `priya` in a private window — the template is in her studio, and
   not in anybody else's.

## If something looks wrong

- **Page is blank** — Docker may still be starting. Re-run `python wp/setup.py`.
- **Port 8899 in use** — change the port in `wp/docker-compose.yml`, then run
  `python wp/setup.py --fresh`.
- **Plugin changes not showing** — hard-refresh the browser (Ctrl+F5); the
  browser caches the JavaScript.

## Installing on a real WordPress site

`wp/navibutech-print-studio-1.0.0.zip` → Plugins → Add New → Upload Plugin.
Then put `[print_studio]` on any page. Read the production notes before doing
this on a live shop — there is no order flow or print-ready PDF output yet.
