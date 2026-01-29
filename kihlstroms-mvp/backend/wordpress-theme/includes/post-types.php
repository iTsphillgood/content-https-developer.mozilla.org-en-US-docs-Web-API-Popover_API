<?php
/**
 * Custom Post Types Registration
 *
 * Registers 'vehicle' and 'accessory' post types.
 */

function kihlstroms_register_post_types() {

    // --- Vehicle (Lagerbilar) ---
    $labels_vehicle = array(
        'name'                  => _x( 'Fordon', 'Post Type General Name', 'kihlstroms' ),
        'singular_name'         => _x( 'Fordon', 'Post Type Singular Name', 'kihlstroms' ),
        'menu_name'             => __( 'Lagerbilar', 'kihlstroms' ),
        'name_admin_bar'        => __( 'Fordon', 'kihlstroms' ),
        'archives'              => __( 'Fordon Arkiv', 'kihlstroms' ),
        'attributes'            => __( 'Fordon Attribut', 'kihlstroms' ),
        'parent_item_colon'     => __( 'Förälder Fordon:', 'kihlstroms' ),
        'all_items'             => __( 'Alla Fordon', 'kihlstroms' ),
        'add_new_item'          => __( 'Lägg till nytt Fordon', 'kihlstroms' ),
        'add_new'               => __( 'Lägg till ny', 'kihlstroms' ),
        'new_item'              => __( 'Nytt Fordon', 'kihlstroms' ),
        'edit_item'             => __( 'Redigera Fordon', 'kihlstroms' ),
        'update_item'           => __( 'Uppdatera Fordon', 'kihlstroms' ),
        'view_item'             => __( 'Visa Fordon', 'kihlstroms' ),
        'view_items'            => __( 'Visa Fordon', 'kihlstroms' ),
        'search_items'          => __( 'Sök Fordon', 'kihlstroms' ),
        'not_found'             => __( 'Hittades inte', 'kihlstroms' ),
        'not_found_in_trash'    => __( 'Hittades inte i papperskorgen', 'kihlstroms' ),
        'featured_image'        => __( 'Fordonsbild', 'kihlstroms' ),
        'set_featured_image'    => __( 'Välj fordonsbild', 'kihlstroms' ),
        'remove_featured_image' => __( 'Ta bort fordonsbild', 'kihlstroms' ),
        'use_featured_image'    => __( 'Använd som fordonsbild', 'kihlstroms' ),
        'insert_into_item'      => __( 'Infoga i fordon', 'kihlstroms' ),
        'uploaded_to_this_item' => __( 'Uppladdat till detta fordon', 'kihlstroms' ),
        'items_list'            => __( 'Fordonslista', 'kihlstroms' ),
        'items_list_navigation' => __( 'Navigering fordonslista', 'kihlstroms' ),
        'filter_items_list'     => __( 'Filtrera fordonslista', 'kihlstroms' ),
    );
    $args_vehicle = array(
        'label'                 => __( 'Fordon', 'kihlstroms' ),
        'description'           => __( 'Lagerbilar och transportbilar', 'kihlstroms' ),
        'labels'                => $labels_vehicle,
        'supports'              => array( 'title', 'editor', 'thumbnail', 'revisions', 'custom-fields' ),
        'taxonomies'            => array( 'vehicle_category' ), // Assuming we might add a taxonomy later
        'hierarchical'          => false,
        'public'                => true,
        'show_ui'               => true,
        'show_in_menu'          => true,
        'menu_position'         => 5,
        'menu_icon'             => 'dashicons-car',
        'show_in_admin_bar'     => true,
        'show_in_nav_menus'     => true,
        'can_export'            => true,
        'has_archive'           => 'lagerbilar',
        'exclude_from_search'   => false,
        'publicly_queryable'    => true,
        'capability_type'       => 'post',
        'show_in_rest'          => true, // Important for Headless/Gutenberg
    );
    register_post_type( 'vehicle', $args_vehicle );

    // --- Accessory (Tillbehör) ---
    $labels_accessory = array(
        'name'                  => _x( 'Tillbehör', 'Post Type General Name', 'kihlstroms' ),
        'singular_name'         => _x( 'Tillbehör', 'Post Type Singular Name', 'kihlstroms' ),
        'menu_name'             => __( 'Tillbehör', 'kihlstroms' ),
        'name_admin_bar'        => __( 'Tillbehör', 'kihlstroms' ),
        'add_new_item'          => __( 'Lägg till nytt Tillbehör', 'kihlstroms' ),
        'new_item'              => __( 'Nytt Tillbehör', 'kihlstroms' ),
        'edit_item'             => __( 'Redigera Tillbehör', 'kihlstroms' ),
    );
    $args_accessory = array(
        'label'                 => __( 'Tillbehör', 'kihlstroms' ),
        'labels'                => $labels_accessory,
        'supports'              => array( 'title', 'editor', 'thumbnail' ),
        'hierarchical'          => false,
        'public'                => true,
        'show_ui'               => true,
        'show_in_menu'          => true,
        'menu_position'         => 6,
        'menu_icon'             => 'dashicons-hammer',
        'show_in_rest'          => true,
    );
    register_post_type( 'accessory', $args_accessory );

}
add_action( 'init', 'kihlstroms_register_post_types', 0 );
