<?php

namespace WpRadoCasinoFinder\Admin\MetaBoxes;

defined( 'ABSPATH' ) || exit;

class OnlineCasinoMetaBox {

    private string $option = 'wp_rado_casino_finder_meta_fields';

    public function __construct() {
        add_action( 'add_meta_boxes', [ $this, 'add_meta_boxes' ] );
        add_action( 'save_post_online_casino', [ $this, 'save_meta_boxes' ], 10, 2 );
    }

    public function add_meta_boxes(): void {
        add_meta_box(
            'casino_static_fields',
            __( 'Casino Information', 'wp-rado-casino-finder' ),
            [ $this, 'render_static_fields' ],
            'online_casino',
            'normal',
            'high'
        );

        $fields = $this->get_custom_fields();

        if ( ! empty( $fields ) ) {
            add_meta_box(
                'casino_custom_fields',
                __( 'Custom Meta Fields', 'wp-rado-casino-finder' ),
                [ $this, 'render_dynamic_fields' ],
                'online_casino',
                'normal',
                'default'
            );
        }
    }

    public function render_static_fields( \WP_Post $post ): void {
        wp_nonce_field( 'casino_meta_box', 'casino_meta_box_nonce' );

        $casino_name = get_post_meta( $post->ID, 'casino_name', true );
        $logo_id = get_post_meta( $post->ID, 'casino_logo', true );
        $packages = get_post_meta( $post->ID, 'casino_packages', true );
        $vip = get_post_meta( $post->ID, 'casino_vip', true );
        $offer = get_post_meta( $post->ID, 'casino_offer', true );
        $bonus_code = get_post_meta( $post->ID, 'casino_bonus_code', true );
        $affiliate_link = get_post_meta( $post->ID, 'casino_affiliate_link', true );
        $number_of_slot_games = get_post_meta( $post->ID, 'casino_number_of_slot_games', true );

        $logo_url = $logo_id ? wp_get_attachment_url( $logo_id ) : '';
        ?>

        <div class="online-casino-static-fields">
            <div class="online-casino-meta-field" style="margin-bottom: 20px;">
                <label style="display: block; font-weight: 600; margin-bottom: 5px;">
                    <?php esc_html_e( 'Casino Name', 'wp-rado-casino-finder' ); ?>
                </label>
                <input type="text" name="casino_name" value="<?php echo esc_attr( $casino_name ); ?>" style="width: 100%; max-width: 400px;">
            </div>

            <div class="online-casino-meta-field" style="margin-bottom: 20px;">
                <label style="display: block; font-weight: 600; margin-bottom: 5px;">
                    <?php esc_html_e( 'Logo', 'wp-rado-casino-finder' ); ?>
                    <span style="font-weight: 400; font-size: 12px; color: #666;">
                        (<?php esc_html_e( 'Recommended: 216 x 48px', 'wp-rado-casino-finder' ); ?>)
                    </span>
                </label>
                <div class="casino-logo-upload">
                    <input type="hidden" name="casino_logo" id="casino_logo" value="<?php echo esc_attr( $logo_id ); ?>">
                    <button type="button" class="button casino-logo-upload-btn">
                        <?php esc_html_e( 'Upload Logo', 'wp-rado-casino-finder' ); ?>
                    </button>
                    <button type="button" class="button casino-logo-remove-btn" style="<?php echo $logo_url ? '' : 'display:none;'; ?>">
                        <?php esc_html_e( 'Remove Logo', 'wp-rado-casino-finder' ); ?>
                    </button>
                    <div class="casino-logo-preview" style="margin-top: 10px; <?php echo $logo_url ? '' : 'display:none;'; ?>">
                        <img src="<?php echo esc_url( $logo_url ); ?>" style="max-width: 216px; height: auto; border: 1px solid #ddd;">
                    </div>
                </div>
            </div>

            <div class="online-casino-meta-field" style="margin-bottom: 20px;">
                <label style="display: block; font-weight: 600; margin-bottom: 5px;">
                    <?php esc_html_e( 'Number of Slot Games', 'wp-rado-casino-finder' ); ?>
                </label>
                <input type="number" name="casino_number_of_slot_games" value="<?php echo esc_attr( $number_of_slot_games ); ?>" style="width: 100%; max-width: 400px;" min="0" step="1">
            </div>

            <div class="online-casino-meta-field" style="margin-bottom: 20px;">
                <label style="display: block; font-weight: 600; margin-bottom: 5px;">
                    <?php esc_html_e( 'Packages', 'wp-rado-casino-finder' ); ?>
                </label>
                <select name="casino_packages" style="width: 100%; max-width: 400px;">
                    <option value=""><?php esc_html_e( '-- Select --', 'wp-rado-casino-finder' ); ?></option>
                    <option value="yes" <?php selected( $packages, 'yes' ); ?>><?php esc_html_e( 'Yes', 'wp-rado-casino-finder' ); ?></option>
                    <option value="no" <?php selected( $packages, 'no' ); ?>><?php esc_html_e( 'No', 'wp-rado-casino-finder' ); ?></option>
                </select>
            </div>

            <div class="online-casino-meta-field" style="margin-bottom: 20px;">
                <label style="display: block; font-weight: 600; margin-bottom: 5px;">
                    <?php esc_html_e( 'VIP', 'wp-rado-casino-finder' ); ?>
                </label>
                <select name="casino_vip" style="width: 100%; max-width: 400px;">
                    <option value=""><?php esc_html_e( '-- Select --', 'wp-rado-casino-finder' ); ?></option>
                    <option value="yes" <?php selected( $vip, 'yes' ); ?>><?php esc_html_e( 'Yes', 'wp-rado-casino-finder' ); ?></option>
                    <option value="no" <?php selected( $vip, 'no' ); ?>><?php esc_html_e( 'No', 'wp-rado-casino-finder' ); ?></option>
                </select>
            </div>

            <div class="online-casino-meta-field" style="margin-bottom: 20px;">
                <label style="display: block; font-weight: 600; margin-bottom: 5px;">
                    <?php esc_html_e( 'Offer', 'wp-rado-casino-finder' ); ?>
                </label>
                <input type="text" name="casino_offer" value="<?php echo esc_attr( $offer ); ?>" style="width: 100%; max-width: 400px;">
            </div>

            <div class="online-casino-meta-field" style="margin-bottom: 20px;">
                <label style="display: block; font-weight: 600; margin-bottom: 5px;">
                    <?php esc_html_e( 'Bonus Code', 'wp-rado-casino-finder' ); ?>
                </label>
                <input type="text" name="casino_bonus_code" value="<?php echo esc_attr( $bonus_code ); ?>" style="width: 100%; max-width: 400px;">
            </div>

            <div class="online-casino-meta-field" style="margin-bottom: 20px;">
                <label style="display: block; font-weight: 600; margin-bottom: 5px;">
                    <?php esc_html_e( 'Affiliate Link', 'wp-rado-casino-finder' ); ?>
                </label>
                <input type="url" name="casino_affiliate_link" value="<?php echo esc_attr( $affiliate_link ); ?>" style="width: 100%; max-width: 400px;" placeholder="https://">
            </div>
        </div>
        <?php
    }

    public function render_dynamic_fields( \WP_Post $post ): void {
        $fields = $this->get_custom_fields();

        echo '<div class="online-casino-meta-fields">';

        foreach ( $fields as $field ) {
            $field_key = $field['key'] ?? '';
            $field_heading = $field['heading'] ?? '';
            $field_options = $field['options'] ?? [];
            
            if ( empty( $field_key ) ) {
                continue;
            }

            $value = get_post_meta( $post->ID, $field_key, true );

            echo '<div class="online-casino-meta-field" style="margin-bottom: 20px;">';
            echo '<label style="display: block; font-weight: 600; margin-bottom: 5px;">';
            echo esc_html( $field_heading );
            echo '</label>';
            
            echo '<select name="' . esc_attr( $field_key ) . '" style="width: 100%; max-width: 400px;">';
            echo '<option value="">' . esc_html__( '-- Select --', 'wp-rado-casino-finder' ) . '</option>';
            
            foreach ( $field_options as $option ) {
                $selected = selected( $value, $option, false );
                echo '<option value="' . esc_attr( $option ) . '" ' . $selected . '>';
                echo esc_html( $option );
                echo '</option>';
            }
            
            echo '</select>';
            echo '</div>';
        }

        echo '</div>';
    }

    public function save_meta_boxes( int $post_id, \WP_Post $post ): void {
        if ( ! isset( $_POST['casino_meta_box_nonce'] ) ) {
            return;
        }

        if ( ! wp_verify_nonce( $_POST['casino_meta_box_nonce'], 'casino_meta_box' ) ) {
            return;
        }

        if ( defined( 'DOING_AUTOSAVE' ) && DOING_AUTOSAVE ) {
            return;
        }

        if ( ! current_user_can( 'edit_post', $post_id ) ) {
            return;
        }

        $static_fields = [
            'casino_name',
            'casino_logo',
            'casino_packages',
            'casino_vip',
            'casino_offer',
            'casino_bonus_code',
            'casino_affiliate_link',
            'casino_number_of_slot_games'
        ];

        foreach ( $static_fields as $field ) {
            if ( isset( $_POST[ $field ] ) ) {
                if ( $field === 'casino_logo' ) {
                    $value = absint( $_POST[ $field ] );
                } elseif ( $field === 'casino_affiliate_link' ) {
                    $value = esc_url_raw( $_POST[ $field ] );
                } elseif ( $field === 'casino_number_of_slot_games' ) {
                    $value = absint( $_POST[ $field ] );
                } else {
                    $value = sanitize_text_field( $_POST[ $field ] );
                }
                update_post_meta( $post_id, $field, $value );
            } else {
                delete_post_meta( $post_id, $field );
            }
        }

        $fields = $this->get_custom_fields();

        foreach ( $fields as $field ) {
            $field_key = $field['key'] ?? '';
            
            if ( empty( $field_key ) ) {
                continue;
            }

            if ( isset( $_POST[ $field_key ] ) ) {
                $value = sanitize_text_field( $_POST[ $field_key ] );
                update_post_meta( $post_id, $field_key, $value );
            } else {
                delete_post_meta( $post_id, $field_key );
            }
        }
    }

    private function get_custom_fields(): array {
        return get_option( $this->option, [] );
    }
}
