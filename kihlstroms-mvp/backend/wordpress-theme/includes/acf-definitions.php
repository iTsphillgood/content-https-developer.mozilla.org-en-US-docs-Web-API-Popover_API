<?php
/**
 * Advanced Custom Fields Definitions
 *
 * Defines the field groups for Vehicles and Accessories.
 * Requires ACF Pro or ACF Free plugin installed.
 */

if( function_exists('acf_add_local_field_group') ):

    // --- Vehicle Technical Data (Fordon Specifikationer) ---
    acf_add_local_field_group(array(
        'key' => 'group_vehicle_specs',
        'title' => 'Fordon Specifikationer (Biluppgifter/Manuell)',
        'fields' => array(
            array(
                'key' => 'field_reg_number',
                'label' => 'Registreringsnummer',
                'name' => 'reg_number',
                'type' => 'text',
                'instructions' => 'Ange regnr för att hämta data automatiskt via Biluppgifter API.',
                'required' => 0,
                'wrapper' => array( 'width' => '50' ),
            ),
            array(
                'key' => 'field_price_ex_vat',
                'label' => 'Pris (Exkl. Moms)',
                'name' => 'price_ex_vat',
                'type' => 'number',
                'append' => 'SEK',
                'wrapper' => array( 'width' => '50' ),
            ),
            array(
                'key' => 'field_engine_power',
                'label' => 'Motorstyrka',
                'name' => 'engine_power',
                'type' => 'text',
                'instructions' => 'T.ex. 3.0L 180hk',
            ),
            array(
                'key' => 'field_transmission',
                'label' => 'Växellåda',
                'name' => 'transmission',
                'type' => 'select',
                'choices' => array(
                    'manual' => 'Manuell',
                    'automatic' => 'Automat (Hi-Matic)',
                ),
            ),
            array(
                'key' => 'field_fuel_type',
                'label' => 'Drivmedel',
                'name' => 'fuel_type',
                'type' => 'select',
                'choices' => array(
                    'diesel' => 'Diesel',
                    'cng' => 'Fordonsgas (CNG/Biogas)',
                    'electric' => 'El',
                    'hvo100' => 'HVO100',
                ),
            ),
            array(
                'key' => 'field_cargo_volume',
                'label' => 'Lastvolym (m3)',
                'name' => 'cargo_volume',
                'type' => 'number',
            ),
            array(
                'key' => 'field_payload',
                'label' => 'Lastvikt (kg)',
                'name' => 'payload',
                'type' => 'number',
            ),
             array(
                'key' => 'field_wheelbase',
                'label' => 'Hjulbas (mm)',
                'name' => 'wheelbase',
                'type' => 'number',
            ),
             array(
                'key' => 'field_towing_capacity',
                'label' => 'Dragvikt (kg)',
                'name' => 'towing_capacity',
                'type' => 'number',
            ),
            array(
                'key' => 'field_co2_emission',
                'label' => 'CO2 Utsläpp (g/km)',
                'name' => 'co2_emission',
                'type' => 'number',
            ),
            array(
                'key' => 'field_tax_per_year',
                'label' => 'Årsskatt (SEK)',
                'name' => 'tax_per_year',
                'type' => 'number',
                'instructions' => 'Viktigt för TCO-kalkyl.',
            ),
        ),
        'location' => array(
            array(
                array(
                    'param' => 'post_type',
                    'operator' => '==',
                    'value' => 'vehicle',
                ),
            ),
        ),
    ));

    // --- Accessory Details (Tillbehörsdata) ---
    acf_add_local_field_group(array(
        'key' => 'group_accessory_data',
        'title' => 'Tillbehörsdata',
        'fields' => array(
            array(
                'key' => 'field_acc_price',
                'label' => 'Pris (Exkl. Moms)',
                'name' => 'price',
                'type' => 'number',
            ),
            array(
                'key' => 'field_acc_category',
                'label' => 'Kategori',
                'name' => 'category',
                'type' => 'select',
                'choices' => array(
                    'flakkapa' => 'Flakkåpa',
                    'flaklock' => 'Flaklock',
                    'belysning' => 'Belysning (Frontbåge/Extraljus)',
                    'inredning' => 'Verkstadsinredning',
                    'skydd' => 'Underkörningsskydd',
                    'dragkrok' => 'Dragkrok',
                ),
            ),
            array(
                'key' => 'field_acc_compatible_models',
                'label' => 'Kompatibla Modeller',
                'name' => 'compatible_models',
                'type' => 'checkbox',
                'choices' => array(
                    'iveco_daily' => 'Iveco Daily',
                    'isuzu_dmax' => 'Isuzu D-Max',
                ),
            ),
        ),
        'location' => array(
            array(
                array(
                    'param' => 'post_type',
                    'operator' => '==',
                    'value' => 'accessory',
                ),
            ),
        ),
    ));

endif;
