<?php
namespace WpRadoCasinoFinder\Public\AJAX;

use WP_Query;

defined( 'ABSPATH' ) || exit;

class OnlineCasinoQuizResult {

    private string $custom_meta_fields_option_name = 'wp_rado_casino_finder_meta_fields';

    public function __construct() {
        add_action( 'wp_ajax_wp_rado_casino_finder_get_quiz_result', [ $this, 'get_quiz_result' ] );
        add_action( 'wp_ajax_nopriv_wp_rado_casino_finder_get_quiz_result', [ $this, 'get_quiz_result' ] );
    }

    public function get_quiz_result(): void {
        $questions = get_option( $this->custom_meta_fields_option_name, [] );
        $meta_query = [ 'relation' => 'AND' ];

        foreach ( $questions as $index => $question ) {

            $field_name = 'question-' . $index;

            if ( empty( $_POST[ $field_name ] ) ) {
                continue;
            }

            $field_key = $question[ 'key' ] ?? '';
            
            if ( empty( $field_key ) ) {
                continue;
            }

            $meta_query[] = [
                'key'   => $field_key,
                'value' => sanitize_text_field( $_POST[ $field_name ] ),
            ];
        }

        $query = new \WP_Query( [
            'post_type'      => 'online_casino',
            'posts_per_page' => 1,
            'meta_query'     => $meta_query,
        ] );

        if ( ! $query->have_posts() ) {
            wp_send_json_error( [
                'message' => __( 'No matching casino found.', 'wp-rado-casino-finder' ),
            ] );
        }

        $query->the_post();

        $post_id = get_the_ID();
        $logo_id = get_post_meta( $post_id, 'casino_logo', true );
        $logo_url = $logo_id ? wp_get_attachment_url( $logo_id ) : '';

        wp_send_json_success( [
            'casino' => [
                'id'                => $post_id,
                'name'              => get_post_meta( $post_id, 'casino_name', true ),
                'logo'              => $logo_url,
                'numberOfSlotGames' => get_post_meta( $post_id, 'casino_number_of_slot_games', true ),
                'packages'          => get_post_meta( $post_id, 'casino_packages', true ),
                'vip'               => get_post_meta( $post_id, 'casino_vip', true ),
                'offer'             => get_post_meta( $post_id, 'casino_offer', true ),
                'bonusCode'         => get_post_meta( $post_id, 'casino_bonus_code', true ),
                'affiliateLink'     => get_post_meta( $post_id, 'casino_affiliate_link', true ),
                'permalink'         => get_permalink( $post_id ),
            ]
        ] );

        wp_reset_postdata();
    }
}
