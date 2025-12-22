<?php

namespace WpRadoCasinoFinder\Public\Shortcodes;

defined( 'ABSPATH' ) || exit;

class OnlineCasinoFinderQuiz {
    public function __construct() {
        add_shortcode( 'online_casino_finder_quiz', [ $this, 'render_online_casino_finder_quiz' ] );
    }

    public function render_online_casino_finder_quiz( $atts ): string {
        $attributes = shortcode_atts( array(
            'title'       => '',
            'description' => '',
        ), $atts );
        
        ob_start();
        ?>
        <div class="online-casino-finder-quiz">
            <h2><?php echo esc_html( $attributes['title'] ); ?></h2>
            <p><?php echo esc_html( $attributes['description'] ); ?></p>
        </div>
        <?php
        return ob_get_clean();
    }
}