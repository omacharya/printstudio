<?php
/**
 * Plugin Name:       NaviBuTech Print Studio
 * Description:       Online design studio with an owner-controlled admin panel. Add the studio to any page with [print_studio].
 * Version:           1.0.0
 * Requires at least: 6.0
 * Requires PHP:      7.4
 * Author:            NaviBuTech
 * License:           GPL-2.0-or-later
 * Text Domain:       nbps
 *
 * This file is deliberately thin. It does only what WordPress cannot do from
 * JavaScript: load the plugin, enqueue assets, place a mount point, and expose
 * storage over the REST API. Every piece of behaviour lives in assets/js.
 */

if ( ! defined( 'ABSPATH' ) ) { exit; }

define( 'NBPS_VER', '1.0.0' );
define( 'NBPS_URL', plugin_dir_url( __FILE__ ) );

/** Options holding the owner's draft and what customers actually see. */
const NBPS_DRAFT = 'nbps_config_draft';
const NBPS_LIVE  = 'nbps_config_published';

/** Who may change studio settings. */
function nbps_admin_cap() { return apply_filters( 'nbps_admin_capability', 'manage_options' ); }

/* -------------------------------------------------------------------------
   Assets
   ------------------------------------------------------------------------- */
function nbps_register_assets() {
	wp_register_style( 'nbps-studio', NBPS_URL . 'assets/css/nbps-studio.css', [], NBPS_VER );
	wp_register_style( 'nbps-admin',  NBPS_URL . 'assets/css/nbps-admin.css',  [], NBPS_VER );

	wp_register_script( 'nbps-markup', NBPS_URL . 'assets/js/nbps-markup.js', [], NBPS_VER, true );
	wp_register_script( 'nbps-studio', NBPS_URL . 'assets/js/nbps-studio.js', [ 'nbps-markup' ], NBPS_VER, true );
	wp_register_script( 'nbps-admin',  NBPS_URL . 'assets/js/nbps-admin.js',  [ 'nbps-markup' ], NBPS_VER, true );
	wp_register_script( 'nbps-wp',     NBPS_URL . 'assets/js/nbps-wp.js',     [ 'nbps-markup' ], NBPS_VER, true );
}
add_action( 'init', 'nbps_register_assets' );

/**
 * Where the studio is served.
 *
 * The admin panel opens the studio for a live preview and for drawing
 * templates. Standalone that is a file next door; here it is whichever page
 * carries the [print_studio] shortcode, so go and find one. Shops with several
 * such pages can name the right one with the nbps_studio_page_id filter.
 */
function nbps_studio_url() {
	$page_id = (int) apply_filters( 'nbps_studio_page_id', 0 );

	if ( ! $page_id ) {
		$found = get_posts( [
			'post_type'      => 'page',
			'post_status'    => 'publish',
			'posts_per_page' => 1,
			'orderby'        => 'ID',
			'order'          => 'ASC',
			's'              => '[print_studio',
			'fields'         => 'ids',
		] );
		$page_id = $found ? (int) $found[0] : 0;
	}

	return $page_id ? get_permalink( $page_id ) : '';
}

/** Everything the JavaScript needs to talk to WordPress. */
function nbps_boot_data( $surface ) {
	$user = wp_get_current_user();
	return [
		'surface'  => $surface,
		'root'     => esc_url_raw( rest_url( 'nbps/v1/' ) ),
		'nonce'    => wp_create_nonce( 'wp_rest' ),
		'canAdmin' => current_user_can( nbps_admin_cap() ),
		'studioUrl' => nbps_studio_url(),
		'adminUrl' => admin_url( 'admin.php?page=nbps-admin' ),
		'user'     => [
			'id'    => 'wp-' . $user->ID,
			'name'  => $user->ID ? $user->display_name : __( 'Guest', 'nbps' ),
			'email' => $user->user_email,
		],
	];
}

/* -------------------------------------------------------------------------
   Admin screen
   ------------------------------------------------------------------------- */
function nbps_admin_menu() {
	add_menu_page(
		__( 'Print Studio', 'nbps' ), __( 'Print Studio', 'nbps' ),
		nbps_admin_cap(), 'nbps-admin', 'nbps_render_admin', 'dashicons-art', 58
	);
}
add_action( 'admin_menu', 'nbps_admin_menu' );

/**
 * The panel opens the studio for its live preview and for drawing templates,
 * so a page carrying the shortcode has to exist. On a fresh install it does
 * not, and the symptom (an empty preview) does not explain itself -- so say so.
 */
function nbps_setup_notice() {
	$screen = get_current_screen();
	if ( ! $screen || 'toplevel_page_nbps-admin' !== $screen->id ) { return; }
	if ( nbps_studio_url() ) { return; }

	$new_page = admin_url( 'post-new.php?post_type=page' );
	echo '<div class="notice notice-warning"><p><strong>' .
		esc_html__( 'One step left: give the studio a page.', 'nbps' ) . '</strong><br>' .
		esc_html__( 'Create a page and put the shortcode [print_studio] in it, then publish it. That page is what your customers use to design, and this panel previews it here.', 'nbps' ) .
		'</p><p><a class="button button-primary" href="' . esc_url( $new_page ) . '">' .
		esc_html__( 'Create the page', 'nbps' ) . '</a></p></div>';
}
add_action( 'admin_notices', 'nbps_setup_notice' );

function nbps_render_admin() {
	echo '<div id="nbps-admin-root" class="nbps-root"></div>';
}

function nbps_admin_assets( $hook ) {
	if ( 'toplevel_page_nbps-admin' !== $hook ) { return; }
	wp_enqueue_style( 'nbps-admin' );
	wp_enqueue_style( 'nbps-studio' );          // the live preview renders the studio
	wp_enqueue_script( 'nbps-admin' );
	wp_enqueue_script( 'nbps-wp' );
	wp_add_inline_script( 'nbps-markup', 'window.NBPS_BOOT=' . wp_json_encode( nbps_boot_data( 'admin' ) ) . ';', 'before' );
}
add_action( 'admin_enqueue_scripts', 'nbps_admin_assets' );

/* -------------------------------------------------------------------------
   Front end: [print_studio]
   ------------------------------------------------------------------------- */
function nbps_shortcode( $atts ) {
	$atts = shortcode_atts( [ 'product' => '', 'height' => '820' ], $atts, 'print_studio' );

	wp_enqueue_style( 'nbps-studio' );
	wp_enqueue_script( 'nbps-studio' );
	wp_enqueue_script( 'nbps-wp' );
	$boot = nbps_boot_data( 'studio' );
	$boot['product'] = sanitize_key( $atts['product'] );
	wp_add_inline_script( 'nbps-markup', 'window.NBPS_BOOT=' . wp_json_encode( $boot ) . ';', 'before' );

	return sprintf(
		'<div id="nbps-studio-root" class="nbps-root" style="min-height:%dpx"></div>',
		absint( $atts['height'] )
	);
}
add_shortcode( 'print_studio', 'nbps_shortcode' );

/* -------------------------------------------------------------------------
   REST: the only storage the plugin owns
   ------------------------------------------------------------------------- */
/**
 * Trim a stored configuration down to what this requester may see.
 *
 * The option holds everything the owner works with, including the customer
 * directory and templates meant for particular people. A shopper's browser
 * only needs the settings that shape their own studio, so strip the rest here
 * rather than trusting the front end to ignore it.
 */
function nbps_public_config( $config, $user_id ) {
	if ( ! is_array( $config ) ) { return $config; }

	unset( $config['users'] );          // names and email addresses are not shop settings
	$config['currentUserId'] = $user_id;

	if ( ! empty( $config['templates'] ) && is_array( $config['templates'] ) ) {
		$config['templates'] = array_values( array_filter( $config['templates'], function ( $t ) use ( $user_id ) {
			if ( isset( $t['enabled'] ) && ! $t['enabled'] ) { return false; }
			$visibility = isset( $t['visibility'] ) ? $t['visibility'] : 'all';
			if ( 'all' === $visibility ) { return true; }
			if ( isset( $t['ownerUserId'] ) && $t['ownerUserId'] === $user_id ) { return true; }
			$shared = ( isset( $t['sharedWith'] ) && is_array( $t['sharedWith'] ) ) ? $t['sharedWith'] : [];
			return in_array( $user_id, $shared, true );
		} ) );
	}

	return $config;
}

function nbps_rest_routes() {
	register_rest_route( 'nbps/v1', '/config', [
		[
			'methods'             => WP_REST_Server::READABLE,
			'permission_callback' => '__return_true',      // customers need the published config
			'callback'            => function () {
				$can_admin = current_user_can( nbps_admin_cap() );
				$user_id   = 'wp-' . get_current_user_id();
				$published = get_option( NBPS_LIVE, null );

				// Only the owner sees unpublished work, or the whole record.
				return [
					'draft'     => $can_admin ? get_option( NBPS_DRAFT, null ) : null,
					'published' => $can_admin ? $published : nbps_public_config( $published, $user_id ),
					'canAdmin'  => $can_admin,
				];
			},
		],
		[
			'methods'             => WP_REST_Server::EDITABLE,
			'permission_callback' => function () { return current_user_can( nbps_admin_cap() ); },
			'callback'            => function ( WP_REST_Request $req ) {
				$which  = $req->get_param( 'which' );
				$config = $req->get_param( 'config' );
				if ( ! is_array( $config ) ) {
					return new WP_Error( 'nbps_bad_config', __( 'Configuration must be an object.', 'nbps' ), [ 'status' => 400 ] );
				}
				$option = ( 'published' === $which ) ? NBPS_LIVE : NBPS_DRAFT;
				update_option( $option, $config, false );
				return [ 'saved' => $which ];
			},
		],
	] );

	// real WordPress accounts, so templates can be shared with actual people
	register_rest_route( 'nbps/v1', '/users', [
		'methods'             => WP_REST_Server::READABLE,
		'permission_callback' => function () { return current_user_can( nbps_admin_cap() ); },
		'callback'            => function ( WP_REST_Request $req ) {
			$search = sanitize_text_field( (string) $req->get_param( 'search' ) );
			$users  = get_users( [
				'number'         => 100,
				'search'         => $search ? '*' . $search . '*' : '',
				'search_columns' => [ 'user_login', 'user_email', 'display_name' ],
				'fields'         => [ 'ID', 'display_name', 'user_email' ],
			] );
			return array_map( function ( $u ) {
				$roles = get_userdata( $u->ID )->roles;
				return [
					'id'    => 'wp-' . $u->ID,
					'name'  => $u->display_name,
					'email' => $u->user_email,
					'group' => $roles ? ucfirst( $roles[0] ) : 'Subscriber',
				];
			}, $users );
		},
	] );
}
add_action( 'rest_api_init', 'nbps_rest_routes' );

/* -------------------------------------------------------------------------
   A way in from the plugins list
   ------------------------------------------------------------------------- */
function nbps_action_links( $links ) {
	$url = admin_url( 'admin.php?page=nbps-admin' );
	array_unshift( $links, '<a href="' . esc_url( $url ) . '">' . esc_html__( 'Settings', 'nbps' ) . '</a>' );
	return $links;
}
add_filter( 'plugin_action_links_' . plugin_basename( __FILE__ ), 'nbps_action_links' );

/* Translations, and a tidy uninstall: remove what the plugin created. */
function nbps_load_textdomain() {
	load_plugin_textdomain( 'nbps', false, dirname( plugin_basename( __FILE__ ) ) . '/languages' );
}
add_action( 'init', 'nbps_load_textdomain' );

function nbps_uninstall() {
	delete_option( NBPS_DRAFT );
	delete_option( NBPS_LIVE );
}
register_uninstall_hook( __FILE__, 'nbps_uninstall' );
