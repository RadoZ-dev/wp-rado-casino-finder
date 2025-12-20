<?php 

namespace WpRadoCasinoFinder\Core\Traits;

defined( 'ABSPATH') || exit;

trait Singleton
{
    private static $instance;

    public static function getInstance()
    {
        if ( ! ( self::$instance instanceof self ) ) 
        {
            self::$instance = new self;
        }
        return self::$instance;
    }
}