<?php

namespace WpRadoCasinoFinder\Assets;

defined( 'ABSPATH' ) || exit;

class PublicAssets {
    public function __construct() {
        add_action( 'wp_enqueue_scripts', [ $this, 'enqueue_scripts' ] );
        add_action( 'wp_enqueue_scripts', [ $this, 'enqueue_styles' ] );
    }

    public function enqueue_scripts(): void {
        if ( ! $this->should_load_assets() ) {
            return;
        }

        wp_enqueue_script(
            'wp-rado-casino-finder-public',
            WP_RADO_CASINO_FINDER_PLUGIN_URL . 'assets/public/dist/js/main.min.js',
            [],
            WP_RADO_CASINO_FINDER_VERSION,
            true
        );

        wp_localize_script(
            'wp-rado-casino-finder-public',
            'wpRadoCasinoFinderQuiz',
            [
                'ajaxUrl' => admin_url( 'admin-ajax.php' ),
            ]
        );
        
        wp_localize_script(
            'wp-rado-casino-finder-public',
            'wpRadoCasinoRating',
            [
                'ajaxUrl' => admin_url( 'admin-ajax.php' ),
            ]
        );
    }

    public function enqueue_styles(): void {
        if ( ! $this->should_load_assets() ) {
            return;
        }

        wp_enqueue_style(
            'wp-rado-casino-finder-public',
            WP_RADO_CASINO_FINDER_PLUGIN_URL . 'assets/public/dist/css/main.min.css',
            [],
            WP_RADO_CASINO_FINDER_VERSION
        );
    }

    private function should_load_assets(): bool {
        if ( is_singular( 'online_casino' ) || is_post_type_archive( 'online_casino' ) ) {
            return true;
        }

        global $post;
        if ( $post && ( has_shortcode( $post->post_content, 'online_casino_finder_quiz' ) || has_shortcode( $post->post_content, 'casino_rating' ) ) ) {
            return true;
        }

        return false;
    }
}
