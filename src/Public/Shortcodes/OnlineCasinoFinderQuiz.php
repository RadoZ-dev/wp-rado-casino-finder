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
            <?php if ( ! empty( $attributes['title'] ) ) : ?>
                <h2 class="online-casino-finder-quiz__title"><?php echo esc_html( $attributes['title'] ); ?></h2>
            <?php endif; ?>
            
            <?php if ( ! empty( $attributes['description'] ) ) : ?>
                <p class="online-casino-finder-quiz__description"><?php echo esc_html( $attributes['description'] ); ?></p>
            <?php endif; ?>

            <div class="online-casino-finder-quiz__step-indicator">
                <?php 
                $step_number = 0;
                foreach ( $questions as $index => $question ) : 
                    $step_number++;
                    $label = $question['label'] ?? $question['heading'] ?? '';
                ?>
                    <div class="online-casino-finder-quiz__step-indicator-item <?php echo $step_number === 1 ? 'is-active' : ''; ?>" data-label="<?php echo esc_attr( $label ); ?>">
                        <p><?php echo esc_html( $label ); ?></p>
                        <div class="online-casino-finder-quiz__step-indicator-number">
                            <?php echo $step_number; ?>
                        </div>
                    </div>
                <?php endforeach; ?>

                <div class="online-casino-finder-quiz__step-indicator-item"  data-label="<?php echo esc_attr( __( 'Best', 'wp-rado-casino-finder' ) ); ?>">
                    <p><?php echo esc_html__( 'Best', 'wp-rado-casino-finder' ); ?></p>
                    <div class="online-casino-finder-quiz__step-indicator-number">
                        <?php echo $step_number + 1; ?>
                    </div>
                </div>
            </div>

            <div class="online-casino-finder-quiz__start-over-and-back-buttons">
                <button type="button" class="online-casino-finder-quiz__back-button"><span><?php echo esc_html__( 'Back', 'wp-rado-casino-finder' ); ?></span></button>
                <button type="button" class="online-casino-finder-quiz__start-over-button" disabled><?php echo esc_html__( 'Start Over', 'wp-rado-casino-finder' ); ?></button>
            </div>

            <form class="online-casino-finder-quiz__quiz-form">
                <?php 
                $question_index = -1;
                foreach ( $questions as $index => $question ) : 
                    $question_index++;
                ?>
                    <div class="online-casino-finder-quiz__quiz-step <?php echo $question_index === 0 ? 'is-active' : ''; ?>">
                        <h3 class="online-casino-finder-quiz__question">
                            <?php echo esc_html( $question['heading'] ); ?>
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
                                    <span><?php echo esc_html( $option ); ?></span>
                                </label>
                            <?php endforeach; ?>
                        </div>
                    </div>
                <?php endforeach; ?>
            </form>

            <div class="online-casino-finder-quiz__result">
                <a href="#" class="online-casino-finder-quiz__result-logo">
                    <img src="" alt="<?php echo esc_attr__( 'Visit Casino', 'wp-rado-casino-finder' ); ?>" class="online-casino-finder-quiz__result-casino-logo">
                </a>
                <div class="online-casino-finder-quiz__result-casino-details">
                    <div class="online-casino-finder-quiz__result-number-of-slot-games details-item">
                        <span><?php echo esc_html__( 'Slot Games', 'wp-rado-casino-finder' ); ?></span>
                        <span class="online-casino-finder-quiz__result-slot-games-count details-item-value"></span>
                    </div>
                    <div class="online-casino-finder-quiz__result-packages details-item">
                        <span><?php echo esc_html__( 'Packages', 'wp-rado-casino-finder' ); ?></span>
                        <span class="online-casino-finder-quiz__result-packages-yes-or-no details-item-value"></span>
                    </div>
                    <div class="online-casino-finder-quiz__result-vip details-item">
                        <span><?php echo esc_html__( 'VIP', 'wp-rado-casino-finder' ); ?></span>
                        <span class="online-casino-finder-quiz__result-vip-yes-or-no details-item-value"></span>
                    </div>
                </div>
                <a href="#" class="online-casino-finder-quiz__result-post-link">
                    <p><span class="online-casino-finder-quiz__casino-name"></span><?php echo esc_html__( ' review', 'wp-rado-casino-finder' ); ?></p>
                    <p class="online-casino-finder-quiz__result-offer"></p>
                </a>
                <div class="online-casino-finder-quiz__result-bottom">
                    <div class="online-casino-finder-quiz__result-bonus-code"></div>
                    <a href="#" class="online-casino-finder-quiz__result-affiliate-button" target="_blank" rel="noopener noreferrer">
                        <?php echo esc_html__( 'Play at ', 'wp-rado-casino-finder' ); ?><span class="online-casino-finder-quiz__casino-name"></span> 
                    </a>   
                </div>                
            </div>
        <?php
        return ob_get_clean();
    }
}