<?php

namespace WpRadoCasinoFinder\Core\Services;

defined( 'ABSPATH' ) || exit;

class RatingService {
    
    private string $table_name;
    
    public function __construct() {
        global $wpdb;
        $this->table_name = $wpdb->prefix . 'casino_ratings';
    }
    
    public function add_rating( int $post_id, float $rating ): array {
        global $wpdb;
        
        $ip_address = $this->get_client_ip();
        $user_id = get_current_user_id();
        
        if ( $rating < 0.5 || $rating > 5.0 ) {
            return [ 'success' => false, 'message' => __( 'Invalid rating value', 'wp-rado-casino-finder' ) ];
        }
        
        if ( $this->has_user_rated( $post_id, $ip_address ) ) {
            return [ 'success' => false, 'message' => __( 'You have already rated this casino', 'wp-rado-casino-finder' ) ];
        }
        
        $result = $wpdb->insert(
            $this->table_name,
            [
                'post_id'     => $post_id,
                'rating'      => $rating,
                'ip_address'  => $ip_address,
                'user_id'     => $user_id ?: null,
                'created_at'  => current_time( 'mysql' ),
            ],
            [ '%d', '%f', '%s', '%d', '%s' ]
        );
        
        if ( $result ) {
            $this->update_post_meta_aggregates( $post_id );
            return [ 
                'success' => true, 
                'average' => $this->get_average_rating( $post_id ),
                'count'   => $this->get_rating_count( $post_id )
            ];
        }
        
        return [ 'success' => false, 'message' => __( 'Failed to save rating', 'wp-rado-casino-finder' ) ];
    }
    
    public function has_user_rated( int $post_id, ?string $ip_address = null ): bool {
        global $wpdb;
        
        $ip_address = $ip_address ?: $this->get_client_ip();
        
        $count = $wpdb->get_var( $wpdb->prepare(
            "SELECT COUNT(*) FROM {$this->table_name} WHERE post_id = %d AND ip_address = %s",
            $post_id,
            $ip_address
        ) );
        
        return (int) $count > 0;
    }
    
    public function get_user_rating( int $post_id, ?string $ip_address = null ): ?float {
        global $wpdb;
        
        $ip_address = $ip_address ?: $this->get_client_ip();
        
        $rating = $wpdb->get_var( $wpdb->prepare(
            "SELECT rating FROM {$this->table_name} WHERE post_id = %d AND ip_address = %s",
            $post_id,
            $ip_address
        ) );
        
        return $rating ? (float) $rating : null;
    }
    
    public function get_average_rating( int $post_id ): float {
        global $wpdb;
        
        $average = $wpdb->get_var( $wpdb->prepare(
            "SELECT AVG(rating) FROM {$this->table_name} WHERE post_id = %d",
            $post_id
        ) );
        
        return $average ? round( (float) $average, 1 ) : 0.0;
    }
    
    public function get_rating_count( int $post_id ): int {
        global $wpdb;
        
        $count = $wpdb->get_var( $wpdb->prepare(
            "SELECT COUNT(*) FROM {$this->table_name} WHERE post_id = %d",
            $post_id
        ) );
        
        return (int) $count;
    }
    
    private function update_post_meta_aggregates( int $post_id ): void {
        update_post_meta( $post_id, '_casino_rating_average', $this->get_average_rating( $post_id ) );
        update_post_meta( $post_id, '_casino_rating_count', $this->get_rating_count( $post_id ) );
    }
    
    private function get_client_ip(): string {
        $ip = '';
        
        if ( ! empty( $_SERVER['HTTP_CLIENT_IP'] ) ) {
            $ip = $_SERVER['HTTP_CLIENT_IP'];
        } elseif ( ! empty( $_SERVER['HTTP_X_FORWARDED_FOR'] ) ) {
            $ip = explode( ',', $_SERVER['HTTP_X_FORWARDED_FOR'] )[0];
        } elseif ( ! empty( $_SERVER['REMOTE_ADDR'] ) ) {
            $ip = $_SERVER['REMOTE_ADDR'];
        }
        
        return sanitize_text_field( trim( $ip ) );
    }
}
