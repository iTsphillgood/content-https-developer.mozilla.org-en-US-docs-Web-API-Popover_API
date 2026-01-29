<?php
/**
 * Biluppgifter.se API Integration Service
 *
 * Handles fetching vehicle data from the external API and populating ACF fields.
 */

class Kihlstroms_Vehicle_Service {

    private $api_base_url = 'https://api.biluppgifter.se/api/v1/vehicle/regno/';
    private $api_token;

    public function __construct() {
        // ideally, get this from options page
        $this->api_token = defined('BILUPPGIFTER_API_TOKEN') ? BILUPPGIFTER_API_TOKEN : '';

        // Hook into save_post for 'vehicle' type
        add_action('acf/save_post', array($this, 'on_save_vehicle'), 20);
    }

    /**
     * Triggered when an ACF form is saved.
     */
    public function on_save_vehicle( $post_id ) {
        // Check if this is a vehicle post
        if ( get_post_type($post_id) !== 'vehicle' ) {
            return;
        }

        // Check if we have a Reg Number
        $reg_number = get_field('reg_number', $post_id);
        if ( empty($reg_number) ) {
            return;
        }

        // Avoid infinite loops if we update the post inside this function
        // (ACF usually handles this, but good practice)

        // Fetch data
        $vehicle_data = $this->fetch_data_from_api($reg_number);

        if ( $vehicle_data ) {
            $this->map_data_to_fields($post_id, $vehicle_data);
        }
    }

    /**
     * Fetch data from Biluppgifter.se
     */
    private function fetch_data_from_api( $reg_number ) {
        // Prepare URL
        $url = $this->api_base_url . urlencode($reg_number);

        // Args with Authentication
        $args = array(
            'headers' => array(
                'Authorization' => 'Bearer ' . $this->api_token,
                'Accept'        => 'application/json',
            ),
            'timeout' => 15,
        );

        // Make Request (WordPress HTTP API)
        $response = wp_remote_get( $url, $args );

        // Error Handling
        if ( is_wp_error( $response ) ) {
            error_log('Kihlströms API Error: ' . $response->get_error_message());
            return false;
        }

        $response_code = wp_remote_retrieve_response_code( $response );
        if ( $response_code !== 200 ) {
            error_log('Kihlströms API Error: HTTP ' . $response_code);
            return false;
        }

        $body = wp_remote_retrieve_body( $response );
        return json_decode( $body, true );
    }

    /**
     * Map API response to ACF Fields
     */
    private function map_data_to_fields( $post_id, $data ) {
        // Note: The mapping below assumes the structure of the API response based on the report
        // api_response['technical']['kerb_weight'] -> field_kerb_weight

        // Example mapping logic
        if ( isset($data['data']['attributes']['engine']['power_hp']) ) {
            update_field('engine_power', $data['data']['attributes']['engine']['power_hp'] . ' hk', $post_id);
        }

        if ( isset($data['data']['attributes']['technical']['gross_weight']) && isset($data['data']['attributes']['technical']['kerb_weight']) ) {
            $gross = $data['data']['attributes']['technical']['gross_weight']; // Totalvikt
            $kerb = $data['data']['attributes']['technical']['kerb_weight'];   // Tjänstevikt
            $payload = $gross - $kerb;
            update_field('payload', $payload, $post_id);
        }

        if ( isset($data['data']['attributes']['environment']['co2_mixed']) ) {
            update_field('co2_emission', $data['data']['attributes']['environment']['co2_mixed'], $post_id);
        }

        if ( isset($data['data']['attributes']['fuel']['type']) ) {
            // Map API fuel string to our select keys
            $api_fuel = strtolower($data['data']['attributes']['fuel']['type']);
            $mapped_fuel = 'diesel'; // default
            if ( strpos($api_fuel, 'gas') !== false ) $mapped_fuel = 'cng';
            if ( strpos($api_fuel, 'el') !== false ) $mapped_fuel = 'electric';

            update_field('fuel_type', $mapped_fuel, $post_id);
        }

        if ( isset($data['data']['basic']['model_year']) ) {
            // Could store year in a taxonomy or meta
            update_post_meta($post_id, 'vehicle_year', $data['data']['basic']['model_year']);
        }
    }
}

// Initialize
new Kihlstroms_Vehicle_Service();
