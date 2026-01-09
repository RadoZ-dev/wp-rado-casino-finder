<?php

namespace WpRadoCasinoFinder\Public\AJAX;

use WpRadoCasinoFinder\Core\Services\RatingService;

defined( 'ABSPATH' ) || exit;

class CasinoRatingHandler {
    
    private RatingService $rating_service;
    
    public function __construct() {
        $this->rating_service = new RatingService();
        
        add_action( 'wp_ajax_wp_rado_casino_submit_rating', [ $this, 'submit_rating' ] );
        add_action( 'wp_ajax_nopriv_wp_rado_casino_submit_rating', [ $this, 'submit_rating' ] );
    }
    
    public function submit_rating(): void {
        if ( ! isset( $_POST['nonce'] ) || ! wp_verify_nonce( $_POST['nonce'], 'casino_rating_nonce' ) ) {
            wp_send_json_error( [ 'message' => __( 'Security check failed', 'wp-rado-casino-finder' ) ] );
        }
        
        $post_id = isset( $_POST['post_id'] ) ? absint( $_POST['post_id'] ) : 0;
        $rating = isset( $_POST['rating'] ) ? floatval( $_POST['rating'] ) : 0;
        
        if ( ! $post_id || get_post_type( $post_id ) !== 'online_casino' ) {
            wp_send_json_error( [ 'message' => __( 'Invalid casino', 'wp-rado-casino-finder' ) ] );
        }
        
        $result = $this->rating_service->add_rating( $post_id, $rating );
        
        if ( $result['success'] ) {
            wp_send_json_success( $result );
        } else {
            wp_send_json_error( $result );
        }
    }
}
