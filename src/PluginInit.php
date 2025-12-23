<?php

namespace WpRadoCasinoFinder;

defined( 'ABSPATH' ) || exit;

use WpRadoCasinoFinder\Admin\MetaBoxes\OnlineCasinoMetaBox;
use WpRadoCasinoFinder\Admin\AdminMenu;
use WpRadoCasinoFinder\Assets\AdminAssets;
use WpRadoCasinoFinder\Assets\PublicAssets;
use WpRadoCasinoFinder\Core\PostTypes\OnlineCasino;
use WpRadoCasinoFinder\Core\Traits\Singleton;
use WpRadoCasinoFinder\Public\Shortcodes\OnlineCasinoFinderQuiz;

class PluginInit
{
    use Singleton;

    public function __construct()
    {
        $this->init();
    }

    public function init()
    {
        new OnlineCasino();
        new OnlineCasinoMetaBox();
        new AdminAssets();
        new PublicAssets();
        new OnlineCasinoFinderQuiz();

        if ( is_admin() ) {
            new AdminMenu();
        }
    }
}