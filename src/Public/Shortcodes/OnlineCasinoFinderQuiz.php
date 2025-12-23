<?php

namespace WpRadoCasinoFinder\Public\Shortcodes;

defined( 'ABSPATH' ) || exit;

class OnlineCasinoFinderQuiz {

    private string $custom_meta_fields_option_name = 'wp_rado_casino_finder_meta_fields';

    public function __construct() {
        add_shortcode( 'online_casino_finder_quiz', [ $this, 'render_online_casino_finder_quiz' ] );
    }

    public function render_online_casino_finder_quiz( $atts ): string {
        $attributes = shortcode_atts( array(
            'title'       => '',
            'description' => '',
        ), $atts );

        $questions       = get_option( $this->custom_meta_fields_option_name, [] );
        $questions_count = count( $questions );

        if ( $questions_count === 0 ) {
            return '';
        }
        
        ob_start();
        ?>
        <div class="online-casino-finder-quiz" data-questions-count="<?php echo esc_attr( $questions_count ); ?>">
            <h2><?php echo esc_html( $attributes['title'] ); ?></h2>
            <p><?php echo esc_html( $attributes['description'] ); ?></p>

            <form class="online-casino-finder-quiz__quiz-form">
                <?php foreach ( $questions as $index => $question ) : ?>
                    <div class="online-casino-finder-quiz__quiz-step <?php echo $index === 0 ? 'is-active' : ''; ?>">
                        <h3 class="online-casino-finder-quiz__question">
                            <?php echo esc_html( $question[ 'label' ] ); ?>
                        </h3>

                        <div class="online-casino-finder-quiz__answers">
                            <?php foreach ( $question['options'] as $option_index => $option ) : ?>
                                <label for="question-<?php echo esc_attr( $index ); ?>-option-<?php echo esc_attr( $option_index ); ?>">
                                    <input 
                                        type="radio" 
                                        id="question-<?php echo esc_attr( $index ); ?>-option-<?php echo esc_attr( $option_index ); ?>"
                                        name="question-<?php echo esc_attr( $index ); ?>" 
                                        value="<?php echo esc_attr( $option ); ?>"
                                        required
                                    >
                                    <?php echo esc_html( $option ); ?>
                                </label>
                            <?php endforeach; ?>
                        </div>
                    </div>
                <?php endforeach; ?>
            </form>
        </div>
        <?php
        return ob_get_clean();
    }
}