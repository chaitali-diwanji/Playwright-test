Feature: Booking Creation

  Scenario: Create a new booking for a valid room

    # Step 1: Get available rooms
    Given url baseUrl
    And path '/api/room/'
    When method GET
    Then status 200

    # Extract a valid room id
    * def roomId = response.rooms[0].roomid

    # Step 2: Create booking
    Given url baseUrl
    And path 'api/booking/'
    And header Content-Type = 'application/json'
    And request
      """
      {
        "roomid": #(roomId),
        "firstname": "Chaitali",
        "lastname": "Diwanji",
        "depositpaid": true,
        "bookingdates": {
          "checkin": "2026-04-01",
          "checkout": "2026-04-21"
        }
      }
      """
    When method POST
    Then status 201
    And match response != null

    # Validate response structure
    And match response.firstname == 'Chaitali'
    And match response.lastname == 'Diwanji'
    And match response.depositpaid == true
    And match response.bookingdates.checkin == '#string'
    And match response.bookingdates.checkout == '#string'