<?php

namespace WpRadoCasinoFinder\Core\PostTypes;

defined( 'ABSPATH' ) || exit;

class OnlineCasino
{
    public function __construct()
    {
        add_action( 'init', [ $this, 'register_casino_post_type' ] );
    }

    public function register_casino_post_type()
    {
        $labels = [
            'name'                  => __( 'Online Casinos', 'wp-rado-casino-finder' ),
            'singular_name'         => __( 'Online Casino', 'wp-rado-casino-finder' ),
            'menu_name'             => __( 'Online Casinos', 'wp-rado-casino-finder' ),
            'add_new'               => __( 'Add New', 'wp-rado-casino-finder' ),
            'add_new_item'          => __( 'Add New Casino', 'wp-rado-casino-finder' ),
            'edit_item'             => __( 'Edit Casino', 'wp-rado-casino-finder' ),
            'new_item'              => __( 'New Casino', 'wp-rado-casino-finder' ),
            'view_item'             => __( 'View Casino', 'wp-rado-casino-finder' ),
            'search_items'          => __( 'Search Casinos', 'wp-rado-casino-finder' ),
            'not_found'             => __( 'No casinos found', 'wp-rado-casino-finder' ),
            'not_found_in_trash'    => __( 'No casinos found in Trash', 'wp-rado-casino-finder' ),
            'all_items'             => __( 'All Casinos', 'wp-rado-casino-finder' ),
        ];

        register_post_type( 'online_casino', [
                'labels'                => $labels,
                'public'                => true,
                'show_ui'               => true,
                'show_in_menu'          => 'wp-rado-casino-finder',
                'show_in_rest'          => true,
                'rest_base'             => 'online-casinos',
                'rest_controller_class' => 'WP_REST_Posts_Controller',
                'supports'              => [ 'title', 'editor', 'thumbnail', 'excerpt' ],
                'has_archive'           => false,
                'rewrite'               => [ 'slug' => 'online-casinos' ],
                'menu_icon'             => 'dashicons-games',
                'menu_position'         => 5,
                'capability_type'       => 'post',
                'hierarchical'          => false,
            ]
        );
    }
}