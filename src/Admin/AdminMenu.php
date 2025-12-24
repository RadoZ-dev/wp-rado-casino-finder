<?php
namespace WpRadoCasinoFinder\Admin;

use WpRadoCasinoFinder\Admin\MetaBoxes\CustomMetaFields;

defined('ABSPATH') || exit;

class AdminMenu {
    public function __construct()
    {
        add_action( 'admin_menu', [ $this, 'register' ] );
    }

    public function register(): void
    {
        add_menu_page(
            __( 'Online Casinos Finder', 'wp-rado-casino-finder' ),
            __( 'Online Casinos Finder', 'wp-rado-casino-finder' ),
            'manage_options',
            'wp-rado-casino-finder',
            [ $this, 'render_custom_meta_fields_page' ],
            'dashicons-games',
            25
        );

        add_submenu_page(
            'wp-rado-casino-finder',
            __( 'Add New Casino', 'wp-rado-casino-finder' ),
            __( 'Add New Casino', 'wp-rado-casino-finder' ),
            'edit_posts',
            'post-new.php?post_type=online_casino'
        );

        add_submenu_page(
            'wp-rado-casino-finder',
            __( 'Custom Meta Fields', 'wp-rado-casino-finder' ),
            __( 'Custom Meta Fields', 'wp-rado-casino-finder' ),
            'manage_options',
            'wp-rado-casino-finder-fields',
            [ $this, 'render_custom_meta_fields_page' ]
        );
    }

    public function render_custom_meta_fields_page(): void {
        ( new CustomMetaFields() )->render();
    }
}
