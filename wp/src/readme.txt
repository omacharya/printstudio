=== NaviBuTech Print Studio ===
Contributors: navibutech
Tags: print, design, web-to-print, product designer, personalisation
Requires at least: 6.0
Tested up to: 6.6
Requires PHP: 7.4
Stable tag: 1.0.0
License: GPLv2 or later

An online design studio your customers use, with an admin panel you control.

== Description ==

Add a design studio to any page with `[print_studio]`, and control exactly how
it behaves from Print Studio in the WordPress admin.

What the admin controls:

* Which tools customers get — text, images, graphics, shapes, colour, layers
* Canvas and zoom limits, and the print guides
* Where every tool sits, and what it is called
* Studio theme
* Colour palettes, including restricting customers to your brand colours,
  with hex codes and starred favourites
* Fonts, with per-format checks and a licence record. A font cannot be
  published until every format is supplied and its licence recorded.
* Templates — ready-made designs your customers start from. Create one by
  choosing a product, designing it in the studio, and saving it back.
* Sharing — a template can go to everyone, or to named WordPress users
* Per-product overrides for any setting

Nothing reaches customers until you press Publish.

== Installation ==

1. Upload the plugin through Plugins > Add New > Upload, or unzip into
   `/wp-content/plugins/`.
2. Activate it.
3. Open **Print Studio** in the admin to configure the studio.
4. Put `[print_studio]` on any page. Optional attributes:
   `[print_studio product="bizcard" height="900"]`

== Frequently Asked Questions ==

= Who can change the settings? =

Anyone with `manage_options`. Filter `nbps_admin_capability` to change that.

= Where is the configuration stored? =

Two WordPress options: `nbps_config_draft` and `nbps_config_published`.
Customers only ever read the published one.

= Do customers see my changes immediately? =

A studio open in the same browser updates the moment you publish. Other
visitors pick the change up within about twenty seconds, or on their next
page load.

== Changelog ==

= 1.0.0 =
* First release.
