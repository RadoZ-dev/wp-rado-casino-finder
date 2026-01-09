<?php

namespace WpRadoCasinoFinder\Core;

use WpRadoCasinoFinder\Database\Tables\CasinoRatings;

defined( 'ABSPATH' ) || exit;

class Activator {
    
    public static function activate(): void {
        self::create_database_tables();
    }
    
    private static function create_database_tables(): void {
        $ratings_table = new CasinoRatings();
        
        if ( ! $ratings_table->table_exists() ) {
            $ratings_table->create_table();
        }
    }
}
