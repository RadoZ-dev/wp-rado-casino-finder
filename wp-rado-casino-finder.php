<?php
/**
 * Plugin Name: WP Rado Casino Finder
 * Plugin URI: https://github.com/RadoZ-dev/wp-rado-casino-finder
 * Description: A WordPress plugin for finding and comparing online casinos with advanced filtering and comparison features.
 * Version: 1.0.0
 * Author: RadoZ
 * Author URI: https://github.com/RadoZ-dev
 * License: GPL v2 or later
 * License URI: https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain: wp-rado-casino-finder
 * Domain Path: /languages
 * Requires at least: 5.8
 * Requires PHP: 7.4
 */

defined( 'ABSPATH' ) || exit;

define( 'WP_RADO_CASINO_FINDER_VERSION', '1.0.0' );
define( 'WP_RADO_CASINO_FINDER_PLUGIN_DIR', plugin_dir_path( __FILE__ ) );
define( 'WP_RADO_CASINO_FINDER_PLUGIN_URL', plugin_dir_url( __FILE__ ) );
define( 'WP_RADO_CASINO_FINDER_PLUGIN_BASENAME', plugin_basename( __FILE__ ) );

if ( ! file_exists( __DIR__ . '/vendor/autoload.php' ) ) {
    return;
}
require __DIR__ . '/vendor/autoload.php';

use WpRadoCasinoFinder\PluginInit;
use WpRadoCasinoFinder\Core\Activator;

function wp_rado_casino_finder_init() {
    load_plugin_textdomain( 
        'wp-rado-casino-finder', 
        false, 
        dirname( WP_RADO_CASINO_FINDER_PLUGIN_BASENAME ) . '/languages' 
    );

    PluginInit::getInstance();
}
add_action( 'plugins_loaded', 'wp_rado_casino_finder_init' );

register_activation_hook( __FILE__, [ Activator::class, 'activate' ] );
