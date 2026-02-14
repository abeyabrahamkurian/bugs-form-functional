Feature: Bugs Form - Functional and Validation Tests

  Background:
    Given I open the Bugs Form

  # LABEL VERIFICATION
  Scenario: Verify all field labels
    Then "First Name" label should be "First Name"
    Then "Last Name" label should be "Last Name"
    Then "Phone" label should be "Phone Number"
    Then "Email" label should be "Email"
    Then "Password" label should be "Password"
    Then "Country" label should be "Country"
    Then "Terms" label should be "I agree to the terms"

  # NEGATIVE VALIDATION
  Scenario: Submit empty form
    When I perform "click" on "Register"
    Then validation message for "Password" should be "The password should contain between [6,20] characters!."
    Then validation message for "Last Name" should be "Note: All the fields marked with * are mandatory"
    Then validation message for "Phone" should be "The phone number should contain at least 10 characters!."
    Then validation message for "Email" should be "Email is required"
    Then validation message for "Terms" should be "You must agree to the terms"

  Scenario: Invalid email and password
    When I perform "fill" on "Email" with "invalidemail.com"
    And I perform "fill" on "Password" with "123"
    And I perform "click" on "Register"
    Then validation message for "Email" should be "Please enter a valid email"
    Then validation message for "Password" should be "The password should contain between [6,20] characters!."

  # RESULT VALIDATION - ALL FIELDS TOGETHER
  Scenario: Submit full form and validate all results
    When I perform "fill" on "First Name" with "Abey"
    And I perform "fill" on "Last Name" with "Kurian"
    And I perform "fill" on "Email" with "abey@test.com"
    And I perform "fill" on "Password" with "12345678901234567890"
    And I perform "fill" on "Phone" with "1234567891"
    And I perform "select" on "Country" with "India"
    And I perform "check" on "Terms"
    And I perform "click" on "Register"
    
    # RESULT VALIDATIONS
    Then submitted data for "First Name" should be "Abey"
    Then submitted data for "Last Name" should be "Kurian"
    Then submitted data for "Email" should be "abey@test.com"
    Then submitted data for "Phone" should be "1234567891"
    Then submitted data for "Password" should be "12345678901234567890"
    Then submitted data for "Country" should be "India"
    Then submitted data for "Terms" should be "Checked"
