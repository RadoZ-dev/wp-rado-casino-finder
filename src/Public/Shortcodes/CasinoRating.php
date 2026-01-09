<?php

namespace WpRadoCasinoFinder\Public\Shortcodes;

use WpRadoCasinoFinder\Core\Services\RatingService;

defined( 'ABSPATH' ) || exit;

class CasinoRating {
    
    private RatingService $rating_service;
    
    public function __construct() {
        $this->rating_service = new RatingService();
        add_shortcode( 'casino-rating', [ $this, 'render_rating' ] );
    }
    
    public function render_rating( $atts ): string {
        $atts = shortcode_atts( [
            'post_id' => get_the_ID(),
        ], $atts );
        
        $post_id = absint( $atts['post_id'] );
        
        if ( ! $post_id || get_post_type( $post_id ) !== 'online_casino' ) {
            return '';
        }
        
        $average = $this->rating_service->get_average_rating( $post_id );
        $count = $this->rating_service->get_rating_count( $post_id );
        $has_rated = $this->rating_service->has_user_rated( $post_id );
        $user_rating = $has_rated ? $this->rating_service->get_user_rating( $post_id ) : 0;
        
        $interactive = ! $has_rated;
        $nonce = wp_create_nonce( 'casino_rating_nonce' );
        
        ob_start();
        ?>
        <div class="casino-rating-wrapper">
            <div class="casino-rating-container <?php echo $interactive ? 'casino-rating-interactive' : 'casino-rating-readonly'; ?>"
                 data-post-id="<?php echo esc_attr( $post_id ); ?>"
                 data-current-rating="<?php echo esc_attr( $user_rating ?: $average ); ?>"
                 data-nonce="<?php echo esc_attr( $nonce ); ?>">
            </div>
            <div class="casino-rating-meta">
                <span class="casino-rating-average"><?php echo number_format( $average, 1 ); ?></span>
                <span class="casino-rating-count">(<?php echo esc_html( $count ); ?> <?php echo _n( 'rating', 'ratings', $count, 'wp-rado-casino-finder' ); ?>)</span>
            </div>
            <?php if ( $has_rated ) : ?>
                <p class="casino-rating-notice"><?php esc_html_e( 'You have already rated this casino', 'wp-rado-casino-finder' ); ?></p>
            <?php endif; ?>
        </div>
        <?php
        return ob_get_clean();
    }
}
