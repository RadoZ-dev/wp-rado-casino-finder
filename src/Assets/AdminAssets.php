<?php

namespace WpRadoCasinoFinder\Assets;

defined( 'ABSPATH' ) || exit;

class AdminAssets {
    public function __construct() {
        add_action( 'admin_enqueue_scripts', [ $this, 'enqueue_scripts' ] );
        add_action( 'admin_enqueue_scripts', [ $this, 'enqueue_styles' ] );
    }

    public function enqueue_scripts( string $hook ): void {
        if ( ! $this->is_plugin_page( $hook ) ) {
            return;
        }

        if ( $this->is_meta_fields_page( $hook ) ) {
            wp_enqueue_script(
                'wp-rado-casino-meta-fields',
                WP_RADO_CASINO_FINDER_PLUGIN_URL . 'assets/admin/js/custom-meta-fields.js',
                [],
                WP_RADO_CASINO_FINDER_VERSION,
                true
            );

            $this->localize_meta_fields_script();
        }

        if ( $this->is_casino_post_page( $hook ) ) {
            wp_enqueue_media();
            wp_enqueue_script(
                'wp-rado-casino-media-uploader',
                WP_RADO_CASINO_FINDER_PLUGIN_URL . 'assets/admin/js/enqueue-media-uploader.js',
                [],
                WP_RADO_CASINO_FINDER_VERSION,
                true
            );

            $this->localize_media_uploader_script();
        }
    }

    public function enqueue_styles( string $hook ): void {
        if ( ! $this->is_plugin_page( $hook ) ) {
            return;
        }

        wp_enqueue_style(
            'wp-rado-casino-admin',
            WP_RADO_CASINO_FINDER_PLUGIN_URL . 'assets/admin/css/custom-meta-fields.css',
            [],
            WP_RADO_CASINO_FINDER_VERSION
        );
    }

    private function localize_meta_fields_script(): void {
        $fields = get_option( 'wp_rado_casino_finder_meta_fields', [] );

        wp_localize_script( 'wp-rado-casino-meta-fields', 'casinoMetaFields', [
            'fieldIndex' => count( $fields ),
            'i18n' => [
                'fieldLabel'      => __( 'Field Label', 'wp-rado-casino-finder' ),
                'removeField'     => __( 'Remove Field', 'wp-rado-casino-finder' ),
                'dropdownOptions' => __( 'Dropdown Options:', 'wp-rado-casino-finder' ),
                'addOption'       => __( 'Add Option', 'wp-rado-casino-finder' ),
            ]
        ] );
    }

    private function localize_media_uploader_script(): void {
        wp_localize_script( 'wp-rado-casino-media-uploader', 'casinoMediaUploader', [
            'selectLogoTitle' => __( 'Select Logo', 'wp-rado-casino-finder' ),
            'useImageText'    => __( 'Use this image', 'wp-rado-casino-finder' ),
        ] );
    }

    private function is_plugin_page( string $hook ): bool {
        $plugin_pages = [
            'toplevel_page_wp-rado-casino-finder',
            'online-casinos-finder_page_wp-rado-casino-finder-fields',
            'post.php',
            'post-new.php',
        ];

        if ( in_array( $hook, $plugin_pages, true ) ) {
            return true;
        }

        global $post_type;
        if ( 'online_casino' === $post_type ) {
            return true;
        }

        return false;
    }

    private function is_meta_fields_page( string $hook ): bool {
        return 'online-casinos-finder_page_wp-rado-casino-finder-fields' === $hook;
    }

    private function is_casino_post_page( string $hook ): bool {
        if ( ! in_array( $hook, [ 'post.php', 'post-new.php' ] ) ) {
            return false;
        }

        global $post_type;
        return 'online_casino' === $post_type;
    }
}

