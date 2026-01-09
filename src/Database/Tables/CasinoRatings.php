<?php

namespace WpRadoCasinoFinder\Database\Tables;

defined( 'ABSPATH' ) || exit;

class CasinoRatings {
    
    private string $table_name;
    
    public function __construct() {
        global $wpdb;
        $this->table_name = $wpdb->prefix . 'casino_ratings';
    }
    
    public function table_exists(): bool {
        global $wpdb;
        $table = $wpdb->get_var( "SHOW TABLES LIKE '{$this->table_name}'" );
        return $table === $this->table_name;
    }
    
    public function create_table(): void {
        global $wpdb;
        
        $charset_collate = $wpdb->get_charset_collate();
        
        $sql = "CREATE TABLE {$this->table_name} (
            id BIGINT(20) UNSIGNED AUTO_INCREMENT PRIMARY KEY,
            post_id BIGINT(20) UNSIGNED NOT NULL,
            rating DECIMAL(2,1) NOT NULL,
            ip_address VARCHAR(45) NOT NULL,
            user_id BIGINT(20) UNSIGNED NULL,
            created_at DATETIME NOT NULL,
            UNIQUE KEY unique_rating (post_id, ip_address),
            KEY post_id_index (post_id),
            KEY ip_address_index (ip_address)
        ) $charset_collate;";
        
        require_once ABSPATH . 'wp-admin/includes/upgrade.php';
        dbDelta( $sql );
    }
    
    public function get_table_name(): string {
        return $this->table_name;
    }
}
