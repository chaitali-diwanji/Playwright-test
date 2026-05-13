Feature: Room Inventory

  Scenario: Verify available rooms and pricing
    Given url baseUrl
    And path 'api/room/'
    When method GET
    Then status 200

    # Verify response is an array
    And match response.rooms == '#[]'

    # Verify at least one room has roomPrice > 0
    And match response.rooms[*].roomPrice contains '#? _ > 0'