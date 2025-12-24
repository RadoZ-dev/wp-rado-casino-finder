<?php
namespace WpRadoCasinoFinder\Admin\MetaBoxes;

defined( 'ABSPATH' ) || exit;

class CustomMetaFields {

    private string $option = 'wp_rado_casino_finder_meta_fields';

    public function render(): void {
        if ( isset( $_POST[ 'custom_meta_fields_nonce' ] ) &&
            wp_verify_nonce( $_POST[ 'custom_meta_fields_nonce' ], 'save_fields' ) ) 
        {

            $fields = $_POST[ 'fields' ] ?? [];
            
            foreach ( $fields as &$field ) {
                if ( !empty( $field[ 'heading' ] ) ) {
                    $field[ 'key' ] = sanitize_key( $field[ 'heading' ] );
                }
            }
            
            update_option( $this->option, $fields );
        }

        $fields = get_option( $this->option, [] );
        ?>

        <div class="wrap">
            <h1><?php esc_html_e( 'Set Custom Meta Fields', 'wp-rado-casino-finder' ); ?></h1>

            <form method="post">
                <?php wp_nonce_field( 'save_fields', 'custom_meta_fields_nonce' ); ?>

                <div class="custom-meta-fields-repeater">
                    <?php foreach ( $fields as $i => $field ): ?>
                        <div class="custom-meta-fields-repeater__field-row" style="border: 1px solid #ddd; padding: 15px; margin-bottom: 15px; background: #f9f9f9;">
                            <div style="display: flex; gap: 10px; align-items: center; margin-bottom: 10px;">
                                <label style="min-width: 120px;"><strong><?php esc_html_e( 'Field Heading:', 'wp-rado-casino-finder' ); ?></strong></label>
                                <input type="text" name="fields[<?php echo $i; ?>][heading]" value="<?php echo esc_attr( $field[ 'heading' ] ?? '' ); ?>" style="flex: 1;" placeholder="Enter field heading">
                                <label style="min-width: 100px;"><strong><?php esc_html_e( 'Field Label:', 'wp-rado-casino-finder' ); ?></strong></label>
                                <input type="text" name="fields[<?php echo $i; ?>][label]" value="<?php echo esc_attr( $field[ 'label' ] ?? '' ); ?>" style="width: 20%;" placeholder="Enter field label">
                                <input type="hidden" name="fields[<?php echo $i; ?>][type]" value="dropdown">
                                <button type="button" class="button remove-field">× <?php esc_html_e( 'Remove Field', 'wp-rado-casino-finder' ); ?></button>
                            </div>
                            
                            <div style="margin-left: 20px; padding: 10px; background: #fff; border: 1px solid #e0e0e0;">
                                <strong><?php esc_html_e( 'Dropdown Options:', 'wp-rado-casino-finder' ); ?></strong>
                                <div class="custom-meta-fields-repeater__options-repeater" style="margin-top: 10px;">
                                    <?php 
                                    $options = $field[ 'options' ] ?? [];
                                    foreach ( $options as $j => $option ): 
                                    ?>
                                        <div class="custom-meta-fields-repeater__option-row" style="display: flex; gap: 5px; margin-bottom: 5px;">
                                            <input type="text" name="fields[<?php echo $i; ?>][options][<?php echo $j; ?>]" value="<?php echo esc_attr( $option ); ?>" placeholder="Option value" style="flex: 1;">
                                            <button type="button" class="button remove-option">×</button>
                                        </div>
                                    <?php endforeach; ?>
                                </div>
                                <button type="button" class="button add-option" style="margin-top: 5px;">+ <?php esc_html_e( 'Add Option', 'wp-rado-casino-finder' ); ?></button>
                            </div>
                        </div>
                    <?php endforeach; ?>
                </div>

                <p>
                    <button type="button" class="button" id="add-field">
                        <?php esc_html_e( 'Add Field', 'wp-rado-casino-finder' ); ?>
                    </button>
                </p>

                <?php submit_button(); ?>
            </form>
        </div>
        <?php
    }
}
