<?php

namespace WpRadoCasinoFinder;

defined( 'ABSPATH' ) || exit;

use WpRadoCasinoFinder\Admin\MetaBoxes\OnlineCasinoMetaBox;
use WpRadoCasinoFinder\Admin\AdminMenu;
use WpRadoCasinoFinder\Assets\AdminAssets;
use WpRadoCasinoFinder\Assets\PublicAssets;
use WpRadoCasinoFinder\Core\PostTypes\OnlineCasino as OnlineCasinoPostType;
use WpRadoCasinoFinder\Core\Traits\Singleton;
use WpRadoCasinoFinder\Database\Tables\CasinoRatings;
use WpRadoCasinoFinder\Public\Shortcodes\OnlineCasinoFinderQuiz;
use WpRadoCasinoFinder\Public\Shortcodes\CasinoRating;
use WpRadoCasinoFinder\Public\AJAX\OnlineCasinoQuizResult;
use WpRadoCasinoFinder\Public\AJAX\CasinoRatingHandler;

class PluginInit
{
    use Singleton;

    public function __construct()
    {
        $this->init();
    }

    public function init()
    {
        new OnlineCasinoPostType();
        new OnlineCasinoMetaBox();
        new AdminAssets();
        new PublicAssets();
        new OnlineCasinoFinderQuiz();
        new OnlineCasinoQuizResult();
        new CasinoRatings();
        new CasinoRating();
        new CasinoRatingHandler();

        if ( is_admin() ) {
            new AdminMenu();
        }
    }
}