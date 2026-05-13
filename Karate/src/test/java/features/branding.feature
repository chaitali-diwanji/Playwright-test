Feature: Branding Verification

  Scenario: Verify B&B branding information
    Given url baseUrl
    And path 'api/branding/'
    When method GET
    Then status 200

    # Exact match for name
    And match response.name == 'Shady Meadows B&B'

    # Validate email using regex
    And match response.contact.email == '#regex ^[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+$'
    And match response.contact.email == '#string'

    # Validate dynamic fields
    And match response.description == '#string'
    And match response.contact.phone == '#string'