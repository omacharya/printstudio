# -*- coding: utf-8 -*-
"""
Stand up a local WordPress with the Print Studio plugin installed.

    python wp/setup.py            # start (or repair) the demo site
    python wp/setup.py --fresh    # throw the site away and rebuild it
    python wp/setup.py --stop     # stop the containers, keep the data

Safe to run repeatedly: every step checks before it acts, so a second run
changes nothing. Needs Docker Desktop running, and nothing else.
"""
import subprocess, sys, time, urllib.request, urllib.error, pathlib

HERE = pathlib.Path(__file__).resolve().parent
COMPOSE = ["docker", "compose", "-f", str(HERE / "docker-compose.yml")]
SITE = "http://localhost:8899"
ADMIN_USER, ADMIN_PASS, ADMIN_MAIL = "admin", "admin123", "admin@example.test"

# The people templates get shared with in the demo.
CUSTOMERS = [
    ("priya",  "Priya Shah",      "priya@example.test"),
    ("north",  "Northstar Cafe",  "north@example.test"),
    ("arjun",  "Arjun Rao",       "arjun@example.test"),
    ("vertex", "Vertex Legal",    "vertex@example.test"),
]

PAGE_TITLE = "Design your print"
PAGE_SLUG = "design-your-print"
PAGE_BODY = '<!-- wp:shortcode -->[print_studio height="880"]<!-- /wp:shortcode -->'


def say(msg):
    print(msg, flush=True)


def run(cmd, **kw):
    return subprocess.run(cmd, capture_output=True, text=True, **kw)


def wp(*args, check=True):
    """Run wp-cli inside the container."""
    r = run(COMPOSE + ["exec", "-T", "cli", "wp"] + list(args) + ["--allow-root"])
    if check and r.returncode:
        raise SystemExit(f"wp {' '.join(args)} failed:\n{r.stderr or r.stdout}")
    return r


def wait_for_http(url, label, timeout=180):
    say(f"  waiting for {label} ...")
    deadline = time.time() + timeout
    while time.time() < deadline:
        try:
            urllib.request.urlopen(url, timeout=5)
            return
        except urllib.error.HTTPError:
            return                      # answering at all is enough
        except Exception:
            time.sleep(2)
    raise SystemExit(f"{label} did not come up within {timeout}s")


def wait_for_db(timeout=180):
    say("  waiting for the database ...")
    deadline = time.time() + timeout
    while time.time() < deadline:
        if run(COMPOSE + ["exec", "-T", "cli", "wp", "db", "check", "--allow-root"]).returncode == 0:
            return
        time.sleep(3)
    raise SystemExit("the database did not become reachable")


def main():
    fresh = "--fresh" in sys.argv

    if "--stop" in sys.argv:
        say("Stopping the demo site (data kept) ...")
        subprocess.run(COMPOSE + ["stop"])
        say("Stopped. Start it again with: python wp/setup.py")
        return

    if run(["docker", "info"]).returncode:
        raise SystemExit("Docker is not running. Start Docker Desktop and try again.")

    say("1/6  Building the plugin from source ...")
    r = run([sys.executable, "-X", "utf8", str(HERE / "build.py")])
    if r.returncode:
        raise SystemExit(r.stderr or r.stdout)
    say("     built wp/navibutech-print-studio/")

    if fresh:
        say("2/6  Removing the previous site (--fresh) ...")
        subprocess.run(COMPOSE + ["down", "-v"])
    else:
        say("2/6  Keeping any existing site")

    say("3/6  Starting WordPress and MariaDB ...")
    if subprocess.run(COMPOSE + ["up", "-d"]).returncode:
        raise SystemExit("could not start the containers")
    wait_for_http(SITE, "the web server")
    wait_for_db()

    say("4/6  Installing WordPress ...")
    if wp("core", "is-installed", check=False).returncode:
        wp("core", "install", f"--url={SITE}", "--title=NaviBuTech Print Demo",
           f"--admin_user={ADMIN_USER}", f"--admin_password={ADMIN_PASS}",
           f"--admin_email={ADMIN_MAIL}", "--skip-email")
        say("     installed")
    else:
        say("     already installed")
    # pretty permalinks, so the studio page has a real URL
    wp("rewrite", "structure", "/%postname%/")
    wp("rewrite", "flush")

    say("5/6  Adding demo customers ...")
    for login, name, mail in CUSTOMERS:
        if wp("user", "get", login, check=False).returncode:
            wp("user", "create", login, mail, "--role=subscriber",
               f"--display_name={name}", "--user_pass=demo12345")
            say(f"     + {name}")
        else:
            say(f"     · {name} already there")

    say("6/6  Activating the plugin and publishing the studio page ...")
    wp("plugin", "activate", "navibutech-print-studio")

    found = wp("post", "list", "--post_type=page", f"--name={PAGE_SLUG}",
               "--field=ID", "--format=ids").stdout.strip()
    if found:
        say("     studio page already published")
    else:
        wp("post", "create", "--post_type=page", "--post_status=publish",
           f"--post_title={PAGE_TITLE}", f"--post_name={PAGE_SLUG}",
           f"--post_content={PAGE_BODY}")
        say(f"     published /{PAGE_SLUG}/")

    say("\n" + "=" * 62)
    say("  Ready.")
    say("=" * 62)
    say(f"  Studio (what a customer sees)  {SITE}/{PAGE_SLUG}/")
    say(f"  Admin panel                    {SITE}/wp-admin/admin.php?page=nbps-admin")
    say(f"  Sign in                        {ADMIN_USER} / {ADMIN_PASS}")
    say("")
    say("  Demo customers: " + ", ".join(name for _, name, _ in CUSTOMERS))
    say("  (they sign in with their first name, password demo12345)")
    say("")
    say("  After editing the source, run this again to rebuild and reload.")
    say("  Stop it with:  python wp/setup.py --stop")


if __name__ == "__main__":
    main()
